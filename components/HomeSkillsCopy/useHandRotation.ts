'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

type HandRotationResult = {
    /** Current hand rotation angle in degrees (-180 to 180) */
    angle: number
    /** Delta angle since last frame — use this to rotate incrementally */
    deltaAngle: number
    /** Whether a hand is currently detected */
    isTracking: boolean
    /** Whether the webcam + detection is active */
    isActive: boolean
    /** Toggle webcam on/off */
    toggle: () => void
    /** Ref to attach to a <video> element for the webcam preview */
    videoRef: React.RefObject<HTMLVideoElement | null>
}

/**
 * Compute angle (degrees) of the vector from wrist (landmark 0) to middle-finger MCP (landmark 9).
 * This represents the overall palm orientation.
 */
function palmAngle(landmarks: { x: number; y: number }[]): number {
    const wrist = landmarks[0]
    const middleMcp = landmarks[9]
    const dx = middleMcp.x - wrist.x
    const dy = middleMcp.y - wrist.y
    return Math.atan2(dy, dx) * (180 / Math.PI)
}

export function useHandRotation(): HandRotationResult {
    const [isActive, setIsActive] = useState(false)
    const [isTracking, setIsTracking] = useState(false)
    const [angle, setAngle] = useState(0)
    const [deltaAngle, setDeltaAngle] = useState(0)
    const videoRef = useRef<HTMLVideoElement | null>(null)
    const streamRef = useRef<MediaStream | null>(null)
    const rafRef = useRef<number>(0)
    const prevAngleRef = useRef<number | null>(null)
    const handLandmarkerRef = useRef<any>(null)
    const lastTimestampRef = useRef<number>(-1)

    const stop = useCallback(() => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current)
        rafRef.current = 0
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((t) => t.stop())
            streamRef.current = null
        }
        if (videoRef.current) videoRef.current.srcObject = null
        prevAngleRef.current = null
        setIsTracking(false)
        setDeltaAngle(0)
    }, [])

    const start = useCallback(async () => {
        try {
            // Dynamically import MediaPipe (heavy wasm, only load when needed)
            const { HandLandmarker, FilesetResolver } = await import(
                '@mediapipe/tasks-vision'
            )

            if (!handLandmarkerRef.current) {
                const vision = await FilesetResolver.forVisionTasks(
                    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
                )
                handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath:
                            'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
                        delegate: 'GPU',
                    },
                    runningMode: 'VIDEO',
                    numHands: 1,
                })
            }

            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: 320, height: 240, facingMode: 'user' },
            })
            streamRef.current = stream
            if (videoRef.current) {
                videoRef.current.srcObject = stream
                await videoRef.current.play()
            }

            const detect = () => {
                if (!videoRef.current || !handLandmarkerRef.current || !streamRef.current) return

                const video = videoRef.current
                if (video.readyState < 2) {
                    rafRef.current = requestAnimationFrame(detect)
                    return
                }

                const now = performance.now()
                // MediaPipe requires strictly increasing timestamps
                if (now <= lastTimestampRef.current) {
                    rafRef.current = requestAnimationFrame(detect)
                    return
                }
                lastTimestampRef.current = now

                const results = handLandmarkerRef.current.detectForVideo(video, now)

                if (results.landmarks && results.landmarks.length > 0) {
                    const currentAngle = palmAngle(results.landmarks[0])
                    setIsTracking(true)

                    if (prevAngleRef.current !== null) {
                        let delta = currentAngle - prevAngleRef.current
                        // Normalize to -180..180 to handle wraparound
                        if (delta > 180) delta -= 360
                        if (delta < -180) delta += 360
                        // Small deadzone to reduce jitter
                        if (Math.abs(delta) > 1.5) {
                            setDeltaAngle(delta)
                            setAngle((prev) => prev + delta)
                        } else {
                            setDeltaAngle(0)
                        }
                    }
                    prevAngleRef.current = currentAngle
                } else {
                    setIsTracking(false)
                    prevAngleRef.current = null
                    setDeltaAngle(0)
                }

                rafRef.current = requestAnimationFrame(detect)
            }

            rafRef.current = requestAnimationFrame(detect)
        } catch (err) {
            console.error('Hand tracking failed:', err)
            stop()
            setIsActive(false)
        }
    }, [stop])

    const toggle = useCallback(() => {
        setIsActive((prev) => {
            if (prev) {
                stop()
                return false
            }
            return true
        })
    }, [stop])

    // Start/stop based on isActive
    useEffect(() => {
        if (isActive) {
            start()
        }
        return () => {
            stop()
        }
    }, [isActive, start, stop])

    return { angle, deltaAngle, isTracking, isActive, toggle, videoRef }
}
