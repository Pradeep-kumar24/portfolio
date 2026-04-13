'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Container from '../Container'

const INTRO = "Hi, I'm a creative front-end developer with "
const HIGHLIGHT = '4 years'
const OUTRO =
    " of hands-on experience at Webandcrafts. I've crafted countless projects using Next.js, Tailwind CSS, Bootstrap, TypeScript, and Sass — bringing interfaces to life with animation libraries like Motion and GSAP."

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

export default function HomeAbout() {
    const sectionRef = useRef<HTMLElement>(null)
    const isInView = useInView(sectionRef, { once: true, amount: 0.35 })
    const isDesktop = useIsDesktop()

    const fullText = useMemo(() => INTRO + HIGHLIGHT + OUTRO, [])
    const [typed, setTyped] = useState('')
    const [done, setDone] = useState(false)

    // Desktop: typing effect. Mobile: show full text immediately (fadeup via motion)
    useEffect(() => {
        if (!isInView) return
        if (!isDesktop) {
            setTyped(fullText)
            setDone(true)
            return
        }
        let i = 0
        const id = window.setInterval(() => {
            i += 1
            setTyped(fullText.slice(0, i))
            if (i >= fullText.length) {
                window.clearInterval(id)
                setDone(true)
            }
        }, 38)
        return () => window.clearInterval(id)
    }, [isInView, fullText, isDesktop])

    // Split current typed text around the HIGHLIGHT token
    const highlightStart = INTRO.length
    const highlightEnd = highlightStart + HIGHLIGHT.length

    const before = typed.slice(0, Math.min(typed.length, highlightStart))
    const middle = typed.slice(
        Math.min(typed.length, highlightStart),
        Math.min(typed.length, highlightEnd)
    )
    const after = typed.slice(Math.min(typed.length, highlightEnd))
    const highlightVisible = typed.length >= highlightEnd

    return (
        <section
            id="HomeAbout"
            data-type-widget="HomeAbout"
            ref={sectionRef}
            className="relative overflow-hidden bg-zinc-50 py-10 text-zinc-900 dark:bg-black dark:text-zinc-100 lg:min-h-screen flex flex-col justify-center"
        >

            <Container>
                <div className="relative z-10 mx-auto max-w-5xl">
                    {/* Section tag */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="mb-8 flex items-center gap-3 font-[family-name:var(--font-courier-prime)] text-sm uppercase tracking-[0.35em] text-zinc-500 dark:text-zinc-400"
                    >
                        <span className="inline-block h-px w-10 bg-current" />
                        <span>// about_me</span>
                    </motion.div>

                    {/* Mobile: fadeUp animation for the whole paragraph */}
                    {!isDesktop ? (
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
                            className="font-[family-name:var(--font-courier-prime)] text-2xl leading-relaxed tracking-tight text-zinc-800 sm:text-3xl md:text-[2.1rem] md:leading-[1.45] dark:text-zinc-100"
                        >
                            <span>{INTRO}</span>
                            <span className="relative inline-block align-baseline">
                                <span className="relative inline-block bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text font-bold text-transparent">
                                    {HIGHLIGHT}
                                </span>
                            </span>
                            <span>{OUTRO}</span>
                        </motion.p>
                    ) : (
                        /* Desktop: typing effect */
                        <p className="font-[family-name:var(--font-courier-prime)] text-2xl leading-relaxed tracking-tight text-zinc-800 sm:text-3xl md:text-[2.1rem] md:leading-[1.45] dark:text-zinc-100">
                            <span>{before}</span>

                            {middle.length > 0 && (
                                <span className="relative inline-block align-baseline">
                                    <AnimatePresence>
                                        {highlightVisible && (
                                            <motion.span
                                                key="glow"
                                                aria-hidden
                                                initial={{
                                                    opacity: 0,
                                                    scale: 0.6,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    scale: 1,
                                                }}
                                                transition={{
                                                    duration: 0.5,
                                                    ease: [0.22, 1, 0.36, 1],
                                                }}
                                                className="absolute inset-x-[-0.35em] inset-y-[-0.1em] -z-10 rounded-lg blur-[2px] dark:from-amber-400/60 dark:via-orange-500/60 dark:to-rose-500/60"
                                            />
                                        )}
                                    </AnimatePresence>
                                    <motion.span
                                        animate={
                                            highlightVisible
                                                ? {
                                                    scale: [1, 1.12, 1],
                                                    rotate: [0, -1.5, 0],
                                                }
                                                : {}
                                        }
                                        transition={{
                                            duration: 0.8,
                                            ease: 'easeInOut',
                                        }}
                                        className="relative inline-block bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text font-bold text-transparent"
                                    >
                                        {middle}
                                    </motion.span>
                                </span>
                            )}

                            <span>{after}</span>
                        </p>
                    )}


                </div>
            </Container>
        </section>
    )
}
