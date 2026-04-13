'use client'

import React, { useRef, useState, useCallback, useMemo } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'

interface ImageRevealProps {
    topImage: string
    revealImage: string
    sliceCount?: number
}

const SLICE_COUNT = 8

const ImageReveal = ({ topImage, revealImage, sliceCount = SLICE_COUNT }: ImageRevealProps) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const [isHovered, setIsHovered] = useState(false)
    const [isRevealed, setIsRevealed] = useState(false)

    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const springX = useSpring(mouseX, { damping: 25, stiffness: 250 })
    const springY = useSpring(mouseY, { damping: 25, stiffness: 250 })

    const slices = useMemo(() => Array.from({ length: sliceCount }, (_, i) => i), [sliceCount])
    const sliceHeight = 100 / sliceCount

    const handleMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (!containerRef.current) return
            const rect = containerRef.current.getBoundingClientRect()
            mouseX.set(e.clientX - rect.left)
            mouseY.set(e.clientY - rect.top)
        },
        [mouseX, mouseY]
    )

    const handleClick = useCallback(() => {
        setIsRevealed((prev) => !prev)
    }, [])

    return (
        <figure
            ref={containerRef}
            className="pb-[56%] relative overflow-hidden cursor-pointer"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleClick}
        >
            {/* Layer 1: Reveal image (face) — always mounted, visible beneath the slices */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={revealImage}
                    alt="reveal image"
                    fill
                    className="object-contain"
                    priority
                />
            </div>

            {/* Layer 2: Top image split into horizontal slices — each slides out */}
            {slices.map((i) => {
                const top = i * sliceHeight
                const direction = i % 2 === 0 ? 1 : -1 // alternate left/right
                // Stagger: middle slices move first, edges last (or reverse)
                const distFromCenter = Math.abs(i - (sliceCount - 1) / 2)
                const maxDist = (sliceCount - 1) / 2
                const staggerDelay = (1 - distFromCenter / maxDist) * 0.15

                return (
                    <motion.div
                        key={i}
                        className="absolute left-0 w-full z-10"
                        style={{
                            top: `${top}%`,
                            height: `${sliceHeight + 0.5}%`, // tiny overlap to prevent gap
                            clipPath: `inset(0 0 0 0)`,
                        }}
                        initial={false}
                        animate={{
                            x: isRevealed ? `${direction * 110}%` : '0%',
                            rotateZ: isRevealed ? direction * 5 : 0,
                            opacity: isRevealed ? 0 : 1,
                        }}
                        transition={{
                            duration: isRevealed ? 0.7 : 0.5,
                            delay: staggerDelay,
                            ease: isRevealed
                                ? [0.55, 0, 0.1, 1]   // dramatic ease-out
                                : [0.16, 1, 0.3, 1],   // snappy ease-in for return
                        }}
                    >
                        {/* Full image inside each slice — positioned so it aligns */}
                        <div
                            className="absolute left-0 w-full"
                            style={{
                                top: `-${(top / sliceHeight) * 100}%`,
                                height: `${sliceCount * 100}%`,
                            }}
                        >
                            <Image
                                src={topImage}
                                alt="top image"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </motion.div>
                )
            })}

            {/* Tooltip */}
            <AnimatePresence mode="wait">
                {isHovered && (
                    <motion.div
                        key={isRevealed ? 'revealed' : 'hidden'}
                        className="pointer-events-none absolute top-0 left-0 z-40"
                        style={{ x: springX, y: springY }}
                    >
                        <motion.div
                            className="relative -translate-x-1/2"
                            style={{ marginTop: -55 }}
                            initial={{ opacity: 0, scale: 0.5, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.5, y: 10 }}
                            transition={{ type: 'spring', damping: 15, stiffness: 400 }}
                        >
                            <div
                                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold shadow-lg ${
                                    isRevealed
                                        ? 'bg-gray-900 text-white'
                                        : 'bg-white text-gray-900'
                                }`}
                            >
                                {isRevealed ? 'Put it back! 😎' : 'Wanna see my face? 👀'}
                            </div>
                            <div
                                className={`absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 ${
                                    isRevealed ? 'bg-gray-900' : 'bg-white'
                                }`}
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </figure>
    )
}

export default ImageReveal
