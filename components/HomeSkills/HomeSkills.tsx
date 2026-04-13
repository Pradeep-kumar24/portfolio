'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
    animate,
    AnimatePresence,
    motion,
    MotionValue,
    useInView,
    useMotionValue,
    useScroll,
    useTransform,
} from 'framer-motion'
import Container from '../Container'

const skills = [
    {
        name: 'Next.js',
        src: '/logo/nextjs.webp',
        years: '3+ years',
        description:
            'Shipping production apps with App Router, server components, and smart caching. Confident with routing, data fetching, and performance tuning.',
    },
    {
        name: 'Tailwind CSS',
        src: '/logo/tailwind.png',
        years: '3+ years',
        description:
            'Crafting responsive, pixel-perfect UIs with utility-first workflows, custom themes, and design tokens.',
    },
    {
        name: 'Bootstrap',
        src: '/logo/bootstrap.png',
        years: '4+ years',
        description:
            'Rapidly building clean, responsive layouts and dashboards using the grid system and component library.',
    },
    {
        name: 'GSAP',
        src: '/logo/gsap2.jpg',
        years: '',
        description:
            'Creating smooth, high-performance animations and scroll-triggered timelines with professional polish.',
    },
    {
        name: 'Motion',
        src: '/logo/motion2.png',
        years: '',
        description:
            'Designing fluid React animations, gestures, and page transitions with Framer Motion.',
    },
    {
        name: 'TypeScript',
        src: '/logo/ts3.png',
        years: '6 months',
        description:
            'Writing type-safe, maintainable code with advanced generics, utility types, and strict configurations.',
    },
]

const SIZE = 520
const CENTER = SIZE / 2
const RADIUS = 200

const LINE_DUR = 0.9

// 3x2 rectangular grid positions
const COLS = 3
const ROWS = 2
const GRID_MARGIN_X = 40
const GRID_MARGIN_Y = 110
const gridCellW = (SIZE - GRID_MARGIN_X * 2) / (COLS - 1)
const gridCellH = (SIZE - GRID_MARGIN_Y * 2) / (ROWS - 1)

type Pos = { x: number; y: number }

type ConnectionLineProps = {
    circlePos: Pos
    rectPos: Pos
    gridProgress: MotionValue<number>
    inView: boolean
    delay: number
}

const ConnectionLine = ({
    circlePos,
    rectPos,
    gridProgress,
    inView,
    delay,
}: ConnectionLineProps) => {
    const x2 = useTransform(
        gridProgress,
        (v) => circlePos.x * (1 - v) + rectPos.x * v
    )
    const y2 = useTransform(
        gridProgress,
        (v) => circlePos.y * (1 - v) + rectPos.y * v
    )
    return (
        <motion.line
            x1={CENTER}
            y1={CENTER}
            x2={x2}
            y2={y2}
            stroke="rgba(255,255,255,0.45)"
            strokeWidth={1.3}
            strokeDasharray="6 8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
                inView
                    ? { pathLength: 1, opacity: 1 }
                    : { pathLength: 0, opacity: 0 }
            }
            transition={{
                pathLength: { duration: LINE_DUR, ease: [0.22, 1, 0.36, 1], delay },
                opacity: { duration: 0.2, delay },
            }}
        />
    )
}

type OrbitLogoProps = {
    skill: (typeof skills)[number]
    circlePos: Pos
    rectPos: Pos
    gridProgress: MotionValue<number>
    counterRotate: MotionValue<number>
    inView: boolean
    delay: number
    duration: number
    isHovered: boolean
    onHoverStart: () => void
    onHoverEnd: () => void
    typedText: string
}

const OrbitLogo = ({
    skill,
    circlePos,
    rectPos,
    gridProgress,
    counterRotate,
    inView,
    delay,
    duration,
    isHovered,
    onHoverStart,
    onHoverEnd,
    typedText,
}: OrbitLogoProps) => {
    const left = useTransform(
        gridProgress,
        (v) => `${((circlePos.x * (1 - v) + rectPos.x * v) / SIZE) * 100}%`
    )
    const top = useTransform(
        gridProgress,
        (v) => `${((circlePos.y * (1 - v) + rectPos.y * v) / SIZE) * 100}%`
    )
    // use the current interpolated y to decide popup placement (recomputed each render is fine for a boolean)
    const currentY = circlePos.y * (1 - gridProgress.get()) + rectPos.y * gridProgress.get()
    const popupOnTop = currentY > CENTER

    return (
        <motion.div
            style={{ left, top, rotate: counterRotate }}
            initial={{ opacity: 0, scale: 0.2, x: '-50%', y: '-50%' }}
            animate={
                inView
                    ? { opacity: 1, scale: 1, x: '-50%', y: '-50%' }
                    : { opacity: 0, scale: 0.2, x: '-50%', y: '-50%' }
            }
            transition={{
                duration,
                ease: [0.34, 1.56, 0.64, 1],
                delay,
            }}
            onHoverStart={onHoverStart}
            onHoverEnd={onHoverEnd}
            className={`group absolute flex h-24 w-24 items-center justify-center rounded-2xl bg-white/5 p-3 shadow-lg backdrop-blur hover:shadow-2xl md:h-28 md:w-26 lg:h-30 lg:w-30 ${isHovered ? 'z-50' : 'z-10'}`}
        >
            <div className="relative flex items-center justify-center">
                <Image
                    src={skill.src}
                    alt={skill.name}
                    width={80}
                    height={80}
                    className={`object-contain ${skill.name === 'Next.js' ? 'invert-[1]' : ''}`}
                />
            </div>
            {/* <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap mt-2 text-[1.2em] font-medium text-white/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {skill.name}
            </span> */}

            {/* detail popup with typewriter effect */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        key="popup"
                        initial={{ opacity: 0, y: popupOnTop ? -8 : 8, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: popupOnTop ? -8 : 8, scale: 0.9 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        style={
                            popupOnTop
                                ? { bottom: 'calc(100% + 18px)' }
                                : { top: 'calc(100% + 18px)' }
                        }
                        className="pointer-events-none absolute left-1/2 z-[100] w-64 -translate-x-1/2 rounded-xl border border-white/20 bg-black/80 p-4 shadow-2xl backdrop-blur-md"
                    >
                        <div className="mb-1 flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-white">
                                {skill.name}
                            </span>
                            {skill.years && (
                                <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/80">
                                    {skill.years}
                                </span>
                            )}
                        </div>
                        <p className="text-xs leading-relaxed text-white/75">
                            {typedText}
                            <span className="ml-0.5 inline-block h-3 w-[2px] animate-pulse bg-white/80 align-middle" />
                        </p>
                        {/* little arrow */}
                        <span
                            className={`absolute left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-white/20 bg-black/80 ${popupOnTop
                                ? 'top-full -mt-1 border-b border-r'
                                : 'bottom-full -mb-1 border-l border-t'
                                }`}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

const HomeSkills = () => {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, margin: '-120px' })
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
    const [typedText, setTypedText] = useState('')
    const [isGrid, setIsGrid] = useState(false)

    // gridProgress: 0 = circle orbit, 1 = rectangular grid
    const gridProgress = useMotionValue(0)
    useEffect(() => {
        const controls = animate(gridProgress, isGrid ? 1 : 0, {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
        })
        return () => controls.stop()
    }, [isGrid, gridProgress])

    useEffect(() => {
        if (hoveredIndex === null) {
            setTypedText('')
            return
        }
        const fullText = skills[hoveredIndex].description
        setTypedText('')
        let i = 0
        const interval = setInterval(() => {
            i++
            setTypedText(fullText.slice(0, i))
            if (i >= fullText.length) clearInterval(interval)
        }, 22)
        return () => clearInterval(interval)
    }, [hoveredIndex])

    // scroll progress through the section
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    })

    const orbitRotate = useTransform(scrollYProgress, [0, 1], [-60, 60])
    const logoCounterRotate = useTransform(scrollYProgress, [0, 1], [60, -60])
    const orbitScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.05, 0.9])
    const orbitOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.4, 1, 1, 0.5])

    // scroll-driven values are gradually neutralized as gridProgress -> 1 so the rectangle sits still & upright
    const effectiveRotate = useTransform(
        [orbitRotate, gridProgress] as [MotionValue<number>, MotionValue<number>],
        ([r, g]: number[]) => r * (1 - g)
    )
    const effectiveScale = useTransform(
        [orbitScale, gridProgress] as [MotionValue<number>, MotionValue<number>],
        ([s, g]: number[]) => s * (1 - g) + 1 * g
    )
    const effectiveOpacity = useTransform(
        [orbitOpacity, gridProgress] as [MotionValue<number>, MotionValue<number>],
        ([o, g]: number[]) => o * (1 - g) + 1 * g
    )
    const effectiveCounterRotate = useTransform(
        [logoCounterRotate, gridProgress] as [MotionValue<number>, MotionValue<number>],
        ([r, g]: number[]) => r * (1 - g)
    )

    // orbit ring + pulse dots are circle-specific, fade them in grid mode
    const circleOnlyOpacity = useTransform(gridProgress, [0, 0.6], [1, 0])
    // hub morphs: circle -> rounded rectangle, and stretches wider in grid mode
    const hubBorderRadius = useTransform(gridProgress, [0, 1], ['9999px', '20px'])
    const hubWidth = useTransform(gridProgress, [0, 1], ['8rem', '12rem'])
    const hubHeight = useTransform(gridProgress, [0, 1], ['8rem', '7rem'])
    // grid-specific perimeter wireframe, fades in after the logos have mostly arrived
    const gridOnlyOpacity = useTransform(gridProgress, [0.4, 1], [0, 1])

    const circlePositions: Pos[] = skills.map((_, i) => {
        const angle = ((-90 + (360 / skills.length) * i) * Math.PI) / 180
        return {
            x: CENTER + RADIUS * Math.cos(angle),
            y: CENTER + RADIUS * Math.sin(angle),
        }
    })

    const rectPositions: Pos[] = skills.map((_, i) => {
        const col = i % COLS
        const row = Math.floor(i / COLS)
        return {
            x: GRID_MARGIN_X + col * gridCellW,
            y: GRID_MARGIN_Y + row * gridCellH,
        }
    })

    // timing: hub -> lines -> logos -> pulses
    const HUB_DUR = 0.6
    const LINE_DUR = 0.9
    const LINE_STAGGER = 0.08
    const LOGO_DUR = 0.5
    const LOGO_STAGGER = 0.1
    const linesStart = HUB_DUR * 0.5
    const logosStart = linesStart + LINE_DUR * 0.6
    const pulsesStart = logosStart + LOGO_DUR + LOGO_STAGGER * skills.length

    // double-tap detection (works for touch + mouse)
    const lastTapRef = useRef(0)
    const toggleShape = () => {
        const now = Date.now()
        if (now - lastTapRef.current < 320) {
            setIsGrid((v) => !v)
            lastTapRef.current = 0
        } else {
            lastTapRef.current = now
        }
    }

    return (
        <section className="py-20 min-h-[calc(100vh-70px)] flex flex-col justify-center overflow-hidden">
            <Container>
                <motion.div
                    ref={ref}
                    style={{
                        rotate: effectiveRotate,
                        scale: effectiveScale,
                        opacity: effectiveOpacity,
                    }}
                    className="relative mx-auto h-[min(75vmin,680px)] w-[min(75vmin,680px)]"
                >
                    {/* wireframe connections — lines morph with the layout, stay visible in both modes */}
                    <svg
                        viewBox={`0 0 ${SIZE} ${SIZE}`}
                        className="absolute inset-0 h-full w-full"
                        fill="none"
                    >
                        <defs>
                            <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
                                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                            </radialGradient>
                        </defs>

                        {/* hub glow */}
                        <motion.circle
                            cx={CENTER}
                            cy={CENTER}
                            r={RADIUS}
                            fill="url(#hubGlow)"
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={
                                inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }
                            }
                            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
                            transition={{ duration: 1.2, ease: 'easeOut' }}
                        />

                        {/* orbit ring — circle-specific, fades out in grid mode, marching dashes */}
                        <motion.circle
                            cx={CENTER}
                            cy={CENTER}
                            r={RADIUS}
                            stroke="rgba(255,255,255,0.6)"
                            strokeWidth={1.5}
                            strokeDasharray="8 8"
                            fill="none"
                            style={{ opacity: circleOnlyOpacity }}
                        >
                            {inView && (
                                <animate
                                    attributeName="stroke-dashoffset"
                                    from="0"
                                    to="-16"
                                    dur="0.8s"
                                    repeatCount="indefinite"
                                />
                            )}
                        </motion.circle>

                        {/* connection lines — endpoints morph between circle and grid positions */}
                        {circlePositions.map((p, i) => (
                            <ConnectionLine
                                key={`line-${i}`}
                                circlePos={p}
                                rectPos={rectPositions[i]}
                                gridProgress={gridProgress}
                                inView={inView}
                                delay={linesStart + i * LINE_STAGGER}
                            />
                        ))}

                        {/* grid-only perimeter wireframe — connects adjacent logos into a square shape */}
                        <motion.g style={{ opacity: gridOnlyOpacity }}>
                            {[
                                [0, 1], [1, 2],          // top row
                                [3, 4], [4, 5],          // bottom row
                                [0, 3], [1, 4], [2, 5],  // verticals
                            ].map(([a, b]) => (
                                <line
                                    key={`grid-edge-${a}-${b}`}
                                    x1={rectPositions[a].x}
                                    y1={rectPositions[a].y}
                                    x2={rectPositions[b].x}
                                    y2={rectPositions[b].y}
                                    stroke="rgba(255,255,255,0.6)"
                                    strokeWidth={1.5}
                                    strokeDasharray="8 8"
                                >
                                    <animate
                                        attributeName="stroke-dashoffset"
                                        from="0"
                                        to="-16"
                                        dur="0.8s"
                                        repeatCount="indefinite"
                                    />
                                </line>
                            ))}
                        </motion.g>

                        {/* traveling pulse dots — circle-only flourish, fade in grid mode */}
                        <motion.g style={{ opacity: circleOnlyOpacity }}>
                            {inView &&
                                circlePositions.map((p, i) => (
                                    <circle key={`pulse-${i}`} r={3} fill="#ffffff" opacity={0}>
                                        <animate
                                            attributeName="cx"
                                            values={`${CENTER};${p.x}`}
                                            dur="2.2s"
                                            repeatCount="indefinite"
                                            begin={`${pulsesStart + i * 0.25}s`}
                                        />
                                        <animate
                                            attributeName="cy"
                                            values={`${CENTER};${p.y}`}
                                            dur="2.2s"
                                            repeatCount="indefinite"
                                            begin={`${pulsesStart + i * 0.25}s`}
                                        />
                                        <animate
                                            attributeName="opacity"
                                            values="0;1;1;0"
                                            dur="2.2s"
                                            repeatCount="indefinite"
                                            begin={`${pulsesStart + i * 0.25}s`}
                                        />
                                    </circle>
                                ))}
                        </motion.g>
                    </svg>

                    {/* center hub — double click / double tap to toggle shape */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.3 }}
                        animate={
                            inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }
                        }
                        transition={{
                            duration: HUB_DUR,
                            ease: [0.34, 1.56, 0.64, 1],
                        }}
                        style={{
                            rotate: effectiveCounterRotate,
                            width: hubWidth,
                            height: hubHeight,
                            borderRadius: hubBorderRadius,
                        }}
                        onDoubleClick={() => setIsGrid((v) => !v)}
                        onTouchEnd={toggleShape}
                        title="Double-tap to switch layout"
                        className="absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/40 bg-white/10 shadow-2xl backdrop-blur-md"
                    >
                        {inView && (
                            <motion.span
                                style={{ borderRadius: hubBorderRadius }}
                                className="absolute inset-0 animate-ping border border-white/20"
                            />
                        )}
                        <span className="fontfamily-dance text-[2em] font-semibold tracking-wide text-white select-none">
                            Skills
                        </span>
                    </motion.div>

                    {/* logos — smoothly tween between circle and rectangle positions */}
                    {skills.map((skill, i) => (
                        <OrbitLogo
                            key={skill.name}
                            skill={skill}
                            circlePos={circlePositions[i]}
                            rectPos={rectPositions[i]}
                            gridProgress={gridProgress}
                            counterRotate={effectiveCounterRotate}
                            inView={inView}
                            delay={logosStart + i * LOGO_STAGGER}
                            duration={LOGO_DUR}
                            isHovered={hoveredIndex === i}
                            onHoverStart={() => setHoveredIndex(i)}
                            onHoverEnd={() =>
                                setHoveredIndex((prev) => (prev === i ? null : prev))
                            }
                            typedText={typedText}
                        />
                    ))}
                </motion.div>
            </Container>
        </section>
    )
}

export default HomeSkills
