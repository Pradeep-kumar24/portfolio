'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Image from 'next/image'
import {
    animate,
    AnimatePresence,
    motion,
    useInView,
    useMotionValue,
    useScroll,
    useTransform,
} from 'framer-motion'
import { useHandRotation } from './useHandRotation'

const skills = [
    {
        name: 'Next.js',
        src: '/logo/next4.png',
        years: '3+ years',
        description:
            'Shipping production apps with App Router, server components, and smart caching. Confident with routing, data fetching, and performance tuning.',
    },
    {
        name: 'Tailwind CSS',
        src: '/logo/tailwind_new.png',
        years: '3+ years',
        description:
            'Crafting responsive, pixel-perfect UIs with utility-first workflows, custom themes, and design tokens.',
    },
    {
        name: 'Bootstrap',
        src: '/logo/bootstrap_new.png',
        years: '4+ years',
        description:
            'Rapidly building clean, responsive layouts and dashboards using the grid system and component library.',
    },
    {
        name: 'GSAP',
        src: '/logo/gsap_new.png',
        years: '',
        description:
            'Creating smooth, high-performance animations and scroll-triggered timelines with professional polish.',
    },
    {
        name: 'Motion',
        src: '/logo/motion_new.png',
        years: '',
        description:
            'Designing fluid React animations, gestures, and page transitions with Framer Motion.',
    },
    {
        name: 'TypeScript',
        src: '/logo/ts_new.png',
        years: '6 months',
        description:
            'Writing type-safe, maintainable code with advanced generics, utility types, and strict configurations.',
    },
]

const SKILL_COUNT = skills.length
const ANGLE_PER_SKILL = 360 / SKILL_COUNT // 60°

const HEADER_HEIGHT = 70

/**
 * Desktop: active skill at RIGHT (3 o'clock) → rotation = 90 - i*60
 * Mobile:  active skill at BOTTOM (6 o'clock) → rotation = 180 + i*60 (clockwise on scroll down)
 */
function rotationForIndex(index: number, isDesktop: boolean): number {
    if (isDesktop) {
        return 90 - index * ANGLE_PER_SKILL
    }
    // Mobile: clockwise rotation when scrolling down
    return 180 + index * ANGLE_PER_SKILL
}

function useIsDesktop(breakpoint = 992) {
    const [isDesktop, setIsDesktop] = useState(false)
    useEffect(() => {
        const mql = window.matchMedia(`(min-width: ${breakpoint}px)`)
        setIsDesktop(mql.matches)
        const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
        mql.addEventListener('change', handler)
        return () => mql.removeEventListener('change', handler)
    }, [breakpoint])
    return isDesktop
}

/** Responsive circle size based on viewport width */
function useResponsiveSize() {
    const [size, setSize] = useState(420)
    useEffect(() => {
        const update = () => {
            const vw = window.innerWidth
            if (vw < 380) {
                setSize(260)
            } else if (vw < 480) {
                setSize(300)
            } else if (vw < 640) {
                setSize(340)
            } else if (vw < 992) {
                setSize(380)
            } else {
                setSize(420)
            }
        }
        update()
        window.addEventListener('resize', update)
        return () => window.removeEventListener('resize', update)
    }, [])
    return size
}

const HomeSkillsCopy = () => {
    const isDesktop = useIsDesktop()
    const SIZE = useResponsiveSize()
    const CENTER = SIZE / 2
    const RADIUS = SIZE * 0.38 // proportional radius

    const sectionRef = useRef<HTMLDivElement>(null)
    const stickyRef = useRef<HTMLDivElement>(null)
    const wheelRef = useRef<HTMLDivElement>(null)
    const inView = useInView(stickyRef, { once: true, margin: '-80px' })

    const [activeIndex, setActiveIndex] = useState(0)
    const [typedText, setTypedText] = useState('')

    const rotation = useMotionValue(rotationForIndex(0, isDesktop))
    const animControlsRef = useRef<ReturnType<typeof animate> | null>(null)

    // Hand tracking
    const { angle: handAngle, isTracking, isActive, toggle: toggleHand, videoRef } = useHandRotation()
    const handAccumulatorRef = useRef(0)
    const prevHandAngleRef = useRef<number | null>(null)

    // --- DRAG TO ROTATE (touch devices) ---
    const dragStartRef = useRef<{ x: number; y: number; startAngle: number } | null>(null)
    const dragAccumulatorRef = useRef(0)

    const getAngleFromCenter = useCallback((clientX: number, clientY: number) => {
        if (!wheelRef.current) return 0
        const rect = wheelRef.current.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        return Math.atan2(clientY - cy, clientX - cx) * (180 / Math.PI)
    }, [])

    const handlePointerDown = useCallback((e: React.PointerEvent) => {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
        const angle = getAngleFromCenter(e.clientX, e.clientY)
        dragStartRef.current = { x: e.clientX, y: e.clientY, startAngle: angle }
        dragAccumulatorRef.current = 0
    }, [getAngleFromCenter])

    const handlePointerMove = useCallback((e: React.PointerEvent) => {
        if (!dragStartRef.current) return
        const currentAngle = getAngleFromCenter(e.clientX, e.clientY)
        let delta = currentAngle - dragStartRef.current.startAngle
        if (delta > 180) delta -= 360
        if (delta < -180) delta += 360

        dragAccumulatorRef.current = delta

        const threshold = ANGLE_PER_SKILL * 0.4
        if (dragAccumulatorRef.current > threshold) {
            dragStartRef.current.startAngle = currentAngle
            dragAccumulatorRef.current = 0
            setActiveIndex((prev) => (prev - 1 + SKILL_COUNT) % SKILL_COUNT)
        } else if (dragAccumulatorRef.current < -threshold) {
            dragStartRef.current.startAngle = currentAngle
            dragAccumulatorRef.current = 0
            setActiveIndex((prev) => (prev + 1) % SKILL_COUNT)
        }
    }, [getAngleFromCenter])

    const handlePointerUp = useCallback((e: React.PointerEvent) => {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
        dragStartRef.current = null
        dragAccumulatorRef.current = 0
    }, [])

    // --- CLICK TO SELECT (desktop) ---
    const handleSkillClick = useCallback((index: number) => {
        // Calculate shortest rotation path to avoid long anti-clockwise spins
        const target = rotationForIndex(index, isDesktop)
        const current = rotation.get()
        let diff = target - current
        // Normalize to [-180, 180] for shortest path
        diff = ((diff + 180) % 360 + 360) % 360 - 180
        // Set rotation directly to the nearest equivalent angle
        const shortTarget = current + diff
        if (animControlsRef.current) animControlsRef.current.stop()
        animControlsRef.current = animate(rotation, shortTarget, {
            duration: 0.6,
            ease: 'linear',
        })
        setActiveIndex(index)
    }, [isDesktop, rotation])

    // Scroll → discrete index
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end end'],
    })

    const prevScrollIndexRef = useRef(0)
    useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (v) => {
            if (isActive && isTracking) return

            const rawIndex = v * (SKILL_COUNT - 1)
            const snappedIndex = Math.round(rawIndex)
            const clamped = Math.max(0, Math.min(SKILL_COUNT - 1, snappedIndex))

            if (clamped !== prevScrollIndexRef.current) {
                prevScrollIndexRef.current = clamped
                setActiveIndex(clamped)
            }
        })
        return unsubscribe
    }, [scrollYProgress, isActive, isTracking])

    // Hand control → discrete steps
    useEffect(() => {
        if (!isActive || !isTracking) {
            prevHandAngleRef.current = null
            handAccumulatorRef.current = 0
            return
        }
        if (prevHandAngleRef.current !== null) {
            let delta = handAngle - prevHandAngleRef.current
            if (delta > 180) delta -= 360
            if (delta < -180) delta += 360

            handAccumulatorRef.current += delta

            const threshold = ANGLE_PER_SKILL * 0.5
            if (handAccumulatorRef.current > threshold) {
                handAccumulatorRef.current = 0
                setActiveIndex((prev) => (prev - 1 + SKILL_COUNT) % SKILL_COUNT)
            } else if (handAccumulatorRef.current < -threshold) {
                handAccumulatorRef.current = 0
                setActiveIndex((prev) => (prev + 1) % SKILL_COUNT)
            }
        }
        prevHandAngleRef.current = handAngle
    }, [handAngle, isActive, isTracking])

    // Animate rotation on activeIndex or breakpoint change (shortest path)
    useEffect(() => {
        const target = rotationForIndex(activeIndex, isDesktop)
        const current = rotation.get()
        let diff = target - current
        // Normalize to [-180, 180] for shortest path
        diff = ((diff + 180) % 360 + 360) % 360 - 180
        const shortTarget = current + diff
        if (animControlsRef.current) animControlsRef.current.stop()
        animControlsRef.current = animate(rotation, shortTarget, {
            duration: 0.6,
            ease: 'linear',
        })
        return () => {
            if (animControlsRef.current) animControlsRef.current.stop()
        }
    }, [activeIndex, isDesktop, rotation])

    // Typewriter effect — desktop only
    useEffect(() => {
        if (!isDesktop) {
            setTypedText(skills[activeIndex].description)
            return
        }
        const fullText = skills[activeIndex].description
        setTypedText('')
        let i = 0
        const interval = setInterval(() => {
            i++
            setTypedText(fullText.slice(0, i))
            if (i >= fullText.length) clearInterval(interval)
        }, 18)
        return () => clearInterval(interval)
    }, [activeIndex, isDesktop])

    const counterRotate = useTransform(rotation, (r) => -r)

    // Mobile: counter-clockwise placement so clockwise rotation brings skills to bottom
    const basePositions = skills.map((_, i) => {
        const direction = isDesktop ? 1 : -1
        const angle = ((-90 + ANGLE_PER_SKILL * i * direction) * Math.PI) / 180
        return {
            x: CENTER + RADIUS * Math.cos(angle),
            y: CENTER + RADIUS * Math.sin(angle),
        }
    })

    // Intro timing
    const HUB_DUR = 0.6
    const LINE_DUR = 0.9
    const LINE_STAGGER = 0.08
    const LOGO_DUR = 0.5
    const LOGO_STAGGER = 0.1
    const linesStart = HUB_DUR * 0.5
    const logosStart = linesStart + LINE_DUR * 0.6
    const pulsesStart = logosStart + LOGO_DUR + LOGO_STAGGER * SKILL_COUNT

    const activeSkill = skills[activeIndex]

    // Logo size responsive — smaller on mobile (<992px)
    const logoSize = SIZE < 320 ? 'h-10 w-10' : SIZE < 380 ? 'h-12 w-12' : 'h-14 w-14'
    const logoSizeDesktop = 'lg:h-20 lg:w-20'
    const hubSize = SIZE < 320 ? 'h-16 w-16' : SIZE < 380 ? 'h-20 w-20' : 'h-22 w-22'

    // Track whether the section is in the viewport for hand control visibility
    const sectionInView = useInView(sectionRef, { amount: 0.1 })

    // Shared wheel JSX
    const wheelJSX = (
        <div
            ref={wheelRef}
            className="relative flex-shrink-0 touch-none"
            style={{ width: SIZE, height: SIZE }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
        >
            <motion.div
                style={{ rotate: rotation }}
                className="relative h-full w-full"
            >
                <svg
                    viewBox={`0 0 ${SIZE} ${SIZE}`}
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                >
                    <defs>
                        <radialGradient id="hubGlow2" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
                            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                        </radialGradient>
                    </defs>

                    <motion.circle
                        cx={CENTER} cy={CENTER} r={RADIUS}
                        fill="url(#hubGlow2)"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
                        style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                    />

                    <motion.circle
                        cx={CENTER} cy={CENTER} r={RADIUS}
                        stroke="rgba(255,255,255,0.5)" strokeWidth={1.5} strokeDasharray="8 8"
                        fill="none"
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {inView && (
                            <animate attributeName="stroke-dashoffset" from="0" to="-16" dur="0.8s" repeatCount="indefinite" />
                        )}
                    </motion.circle>

                    {basePositions.map((p, i) => (
                        <motion.line
                            key={`line-${i}`}
                            x1={CENTER} y1={CENTER} x2={p.x} y2={p.y}
                            stroke="rgba(255,255,255,0.35)" strokeWidth={1.3} strokeDasharray="6 8"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                            transition={{
                                pathLength: { duration: LINE_DUR, ease: [0.22, 1, 0.36, 1], delay: linesStart + i * LINE_STAGGER },
                                opacity: { duration: 0.2, delay: linesStart + i * LINE_STAGGER },
                            }}
                        />
                    ))}

                    {inView && basePositions.map((p, i) => (
                        <circle key={`pulse-${i}`} r={3} fill="#ffffff" opacity={0}>
                            <animate attributeName="cx" values={`${CENTER};${p.x}`} dur="2.2s" repeatCount="indefinite" begin={`${pulsesStart + i * 0.25}s`} />
                            <animate attributeName="cy" values={`${CENTER};${p.y}`} dur="2.2s" repeatCount="indefinite" begin={`${pulsesStart + i * 0.25}s`} />
                            <animate attributeName="opacity" values="0;1;1;0" dur="2.2s" repeatCount="indefinite" begin={`${pulsesStart + i * 0.25}s`} />
                        </circle>
                    ))}
                </svg>

                {/* Center hub */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.3 }}
                    animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
                    transition={{ duration: HUB_DUR, ease: [0.34, 1.56, 0.64, 1] }}
                    className={`absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/10 shadow-2xl backdrop-blur-md ${hubSize}`}
                >
                    <motion.span
                        style={{ rotate: counterRotate }}
                        className="fontfamily-dance text-[1.8em] font-semibold tracking-wide text-white select-none"
                    >
                        Skills
                    </motion.span>
                    {inView && (
                        <span className="absolute inset-0 animate-ping rounded-full border border-white/20" />
                    )}
                </motion.div>

                {/* Skill logos */}
                {skills.map((skill, i) => {
                    const pos = basePositions[i]
                    return (
                        <motion.div
                            key={skill.name}
                            style={{
                                left: `${(pos.x / SIZE) * 100}%`,
                                top: `${(pos.y / SIZE) * 100}%`,
                                rotate: counterRotate,
                            }}
                            initial={{ opacity: 0, scale: 0.2, x: '-50%', y: '-50%' }}
                            animate={inView ? { opacity: 1, scale: 1, x: '-50%', y: '-50%' } : { opacity: 0, scale: 0.2, x: '-50%', y: '-50%' }}
                            transition={{
                                duration: LOGO_DUR,
                                ease: [0.34, 1.56, 0.64, 1],
                                delay: logosStart + i * LOGO_STAGGER,
                            }}
                            onClick={() => handleSkillClick(i)}
                            className={`absolute flex bg-white cursor-pointer ${logoSize} ${logoSizeDesktop} items-center justify-center rounded-2xl p-2 shadow-lg backdrop-blur md:p-3 ${activeIndex === i
                                ? 'z-30 scale-110 border-2 border-white/50 bg-white/5 shadow-[0_0_30px_rgba(255,255,255,0.15)]'
                                : 'z-10 border border-white/10 bg-white/5 '
                                }`}
                        >
                            <Image
                                src={skill.src}
                                alt={skill.name}
                                width={70}
                                height={70}
                                className={`object-contain pointer-events-none ${skill.name === 'Next.js' ? 'invert-[1]' : ''}`}
                            />
                        </motion.div>
                    )
                })}
            </motion.div>

            {/* Arrow indicator — BOTTOM on mobile, RIGHT on desktop */}
            {isDesktop ? (
                <div className="absolute right-0 top-1/2 z-40 -translate-y-1/2 translate-x-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                        transition={{ delay: logosStart + SKILL_COUNT * LOGO_STAGGER + 0.2, duration: 0.4 }}
                        className="flex items-center gap-1"
                    >
                        <div className="h-0.5 w-8 bg-gradient-to-r from-white/60 to-white/0" />
                        <div className="h-3 w-3 rotate-45 border-r-2 border-t-2 border-white/60" />
                    </motion.div>
                </div>
            ) : (
                <div className="absolute bottom-0 left-1/2 z-40 -translate-x-1/2 translate-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                        transition={{ delay: logosStart + SKILL_COUNT * LOGO_STAGGER + 0.2, duration: 0.4 }}
                        className="flex flex-col items-center gap-1"
                    >
                        <div className="w-0.5 h-8 bg-gradient-to-b from-white/60 to-white/0" />
                        <div className="h-3 w-3 rotate-45 border-b-2 border-r-2 border-white/60" />
                    </motion.div>
                </div>
            )}
        </div>
    )

    // Content JSX — mobile uses fadeUp instead of typing
    const contentJSX = (
        <AnimatePresence mode="wait">
            <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: isDesktop ? 0 : 24, x: isDesktop ? 40 : 0, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: isDesktop ? 0 : -16, x: isDesktop ? -30 : 0, filter: 'blur(6px)' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={isDesktop ? 'w-full max-w-lg' : 'w-full text-center'}
            >
                <div className={`mb-4 flex items-center gap-4 ${isDesktop ? '' : 'justify-center'}`}>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-2 shadow-lg backdrop-blur lg:h-16 lg:w-16 lg:p-3">
                        <Image
                            src={activeSkill.src}
                            alt={activeSkill.name}
                            width={48}
                            height={48}
                            className={`object-contain ${activeSkill.name === 'Next.js' ? 'invert-[1]' : ''}`}
                        />
                    </div>
                    <div className={isDesktop ? '' : 'text-left'}>
                        <h3 className="text-xl font-bold text-white lg:text-3xl">
                            {activeSkill.name}
                        </h3>
                        {activeSkill.years && (
                            <span className="mt-0.5 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[11px] font-medium text-white/70">
                                {activeSkill.years}
                            </span>
                        )}
                    </div>
                </div>

                <p className={`text-sm leading-relaxed text-white/65 lg:text-lg ${isDesktop ? '' : 'mx-auto max-w-md'}`}>
                    {typedText}
                    {/* Only show cursor on desktop (typing effect) */}
                    {isDesktop && (
                        <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-white/60 align-middle" />
                    )}
                </p>
            </motion.div>
        </AnimatePresence>
    )

    return (
        <section
            id="HomeSkills"
            data-type-widget="HomeSkills"
            ref={sectionRef}
            className="relative"
            style={{ height: `${100 + SKILL_COUNT * 80}vh` }}
        >
            <div
                ref={stickyRef}
                className="sticky overflow-hidden px-4"
                style={{
                    top: HEADER_HEIGHT,
                    height: `calc(100vh - ${HEADER_HEIGHT}px)`,
                }}
            >
                {isDesktop ? (
                    /* ===== DESKTOP: Wheel LEFT — Content RIGHT, vertically centered ===== */
                    <div className="mx-auto flex w-full max-w-7xl items-center gap-16 px-8 xl:gap-24 h-full">
                        {wheelJSX}
                        <div className="flex min-h-[280px] flex-1 items-center">
                            {contentJSX}
                        </div>
                    </div>
                ) : (
                    /* ===== MOBILE: Wheel + Content, vertically centered ===== */
                    <div className="flex h-full flex-col items-center justify-center">
                        {wheelJSX}

                        <div className="h-8" />

                        <div className="flex w-full max-w-xl items-center justify-center px-4">
                            {contentJSX}
                        </div>
                    </div>
                )}

                {/* Hand tracking controls — only visible when section is in viewport */}
                {sectionInView && (
                    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
                        {isActive && (
                            <div className="relative overflow-hidden rounded-xl border border-white/20 shadow-2xl">
                                <video
                                    ref={videoRef}
                                    muted
                                    playsInline
                                    className="h-[120px] w-[160px] -scale-x-100 object-cover"
                                />
                                <div className="absolute left-2 top-2 flex items-center gap-1.5">
                                    <span className={`h-2 w-2 rounded-full ${isTracking ? 'bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.6)]' : 'bg-red-400 animate-pulse'}`} />
                                    <span className="text-[10px] font-medium text-white/80">
                                        {isTracking ? 'Tracking' : 'No hand'}
                                    </span>
                                </div>
                            </div>
                        )}

                        <button
                            onClick={toggleHand}
                            className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium shadow-lg backdrop-blur-md transition-all ${isActive
                                ? 'border-green-400/40 bg-green-500/20 text-green-300 hover:bg-green-500/30'
                                : 'border-white/20 bg-white/10 text-white/80 hover:bg-white/20'
                                }`}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v0" />
                                <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
                                <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
                                <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                            </svg>
                            {isActive ? 'Stop Hand Control' : 'Hand Control'}
                        </button>
                    </div>
                )}
            </div>
        </section>
    )
}

export default HomeSkillsCopy
