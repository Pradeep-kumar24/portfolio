'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Container from '../Container'

const WORKS = [
    { title: 'CAFS', description: 'Fine Dining & Catering', url: 'https://www.cafs.in/' },
    { title: 'Kent Homes', description: 'Real Estate & Interiors', url: 'https://kenthomes.in/' },
    { title: 'Future Summit', description: 'Conference & Events', url: 'https://futuresummit.in/' },
    { title: 'TripGain', description: 'Travel Platform', url: 'https://tripgain.com/' },
    { title: 'Invest OUae', description: 'Investment Portal', url: 'https://investouae.com/' },
    { title: 'Jain University Kochi', description: 'Education', url: 'https://jainuniversitykochi.in/' },
    { title: 'Swan', description: 'Corporate Website', url: 'https://www.swan.qa/' },
]

export default function HomeWorks() {
    const sectionRef = useRef<HTMLElement>(null)
    const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

    return (
        <section
            id="HomeWorks"
            data-type-widget="HomeWorks"
            ref={sectionRef}
            className="relative overflow-hidden bg-zinc-50 py-16 text-zinc-900 dark:bg-black dark:text-zinc-100 lg:py-24"
        >
            <Container>
                {/* Section tag */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="mb-12 flex items-center gap-3 font-[family-name:var(--font-courier-prime)] text-sm uppercase tracking-[0.35em] text-zinc-500 dark:text-zinc-400"
                >
                    <span className="inline-block h-px w-10 bg-current" />
                    <span>// my_works</span>
                </motion.div>

                {/* Featured card - full width */}
                <WorkCardLarge work={WORKS[0]} isInView={isInView} delay={0.1} />

                {/* Two cards side by side */}
                <div className="mt-6 grid grid-cols-1 gap-6 md:mt-8 md:grid-cols-2 md:gap-8">
                    <WorkCard work={WORKS[1]} isInView={isInView} delay={0.25} />
                    <WorkCard work={WORKS[2]} isInView={isInView} delay={0.35} />
                </div>

                {/* Remaining works - minimal list */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                    className="mt-12 border-t border-zinc-200 pt-10 dark:border-zinc-800"
                >
                    <p className="mb-6 font-[family-name:var(--font-courier-prime)] text-xs uppercase tracking-[0.3em] text-zinc-400">
                        // more_projects
                    </p>
                    <div className="flex flex-col gap-0">
                        {WORKS.slice(3).map((work, i) => (
                            <motion.a
                                key={work.url}
                                href={work.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{
                                    duration: 0.5,
                                    ease: [0.22, 1, 0.36, 1],
                                    delay: 0.6 + i * 0.08,
                                }}
                                className="group flex items-center justify-between border-b border-zinc-200 py-5 transition-colors duration-300 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900 md:py-6"
                            >
                                <div className="flex items-baseline gap-4">
                                    <span className="font-[family-name:var(--font-courier-prime)] text-xs text-zinc-400">
                                        0{i + 4}
                                    </span>
                                    <h4 className="font-bebas text-2xl uppercase tracking-wider transition-colors duration-300 group-hover:text-amber-500 md:text-3xl">
                                        {work.title}
                                    </h4>
                                    <span className="hidden font-[family-name:var(--font-courier-prime)] text-xs text-zinc-400 md:inline">
                                        {work.description}
                                    </span>
                                </div>
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="text-zinc-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-amber-500"
                                >
                                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </Container>
        </section>
    )
}

function WorkCardLarge({
    work,
    isInView,
    delay,
}: {
    work: (typeof WORKS)[number]
    isInView: boolean
    delay: number
}) {
    return (
        <motion.a
            href={work.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
            className="group relative block overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900"
        >
            <div className="relative flex aspect-[16/7] w-full items-center justify-center overflow-hidden p-8 md:p-12">
                {/* Subtle gradient bg */}
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-200/50 via-transparent to-zinc-300/30 opacity-0 transition-opacity duration-700 group-hover:opacity-100 dark:from-zinc-800/50 dark:to-zinc-700/30" />

                {/* Decorative large number */}
                <span className="absolute right-6 top-4 font-bebas text-[8rem] leading-none text-zinc-200 transition-colors duration-500 group-hover:text-zinc-300 dark:text-zinc-800 dark:group-hover:text-zinc-700 md:right-12 md:top-6 md:text-[12rem]">
                    01
                </span>

                <div className="relative z-10 flex flex-col items-center text-center transition-transform duration-500 group-hover:scale-110">
                    <p className="mb-3 font-[family-name:var(--font-courier-prime)] text-sm uppercase tracking-[0.3em] text-zinc-500 transition-colors duration-300 group-hover:text-amber-600 dark:text-zinc-400 dark:group-hover:text-amber-400">
                        {work.description}
                    </p>
                    <h3 className="font-sans text-5xl font-black tracking-tight transition-colors duration-300 group-hover:text-amber-500 md:text-7xl lg:text-8xl">
                        {work.title}
                    </h3>
                </div>

                {/* Arrow */}
                <div className="absolute right-8 bottom-8 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-300 transition-all duration-300 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-black dark:border-zinc-700 md:right-12 md:bottom-12">
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                </div>
            </div>
        </motion.a>
    )
}

function WorkCard({
    work,
    isInView,
    delay,
}: {
    work: (typeof WORKS)[number]
    isInView: boolean
    delay: number
}) {
    return (
        <motion.a
            href={work.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
            className="group relative block overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900"
        >
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden p-6 md:p-8">
                {/* Subtle gradient bg */}
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-200/50 via-transparent to-zinc-300/30 opacity-0 transition-opacity duration-700 group-hover:opacity-100 dark:from-zinc-800/50 dark:to-zinc-700/30" />

                <div className="relative z-10 flex flex-col items-center text-center transition-transform duration-500 group-hover:scale-110">
                    <p className="mb-2 font-[family-name:var(--font-courier-prime)] text-xs uppercase tracking-[0.3em] text-zinc-500 transition-colors duration-300 group-hover:text-amber-600 dark:text-zinc-400 dark:group-hover:text-amber-400">
                        {work.description}
                    </p>
                    <h3 className="font-sans text-4xl font-black tracking-tight transition-colors duration-300 group-hover:text-amber-500 md:text-5xl lg:text-6xl">
                        {work.title}
                    </h3>
                </div>

                {/* Arrow */}
                <div className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 transition-all duration-300 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-black dark:border-zinc-700 md:right-8 md:top-8">
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                </div>
            </div>
        </motion.a>
    )
}
