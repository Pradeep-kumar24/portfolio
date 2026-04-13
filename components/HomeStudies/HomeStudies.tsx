'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useInView, MotionValue } from 'framer-motion'
import Container from '../Container'

type Study = {
    id: string
    degree: string
    years: string
    place: string
    tag: string
    level: string
}

const STUDIES: Study[] = [
    {
        id: 'school',
        degree: 'Higher Secondary',
        years: '2014 — 2016',
        place: 'Government Amaravathy Higher Secondary School, Kumily',
        tag: '// chapter_01',
        level: 'HSE',
    },
    {
        id: 'college',
        degree: 'BSc Computer Science',
        years: '2016 — 2019',
        place: 'Arafa College for Arts and Science',
        tag: '// chapter_02',
        level: 'UG',
    },

]

function useIsMobile(breakpoint = 992) {
    const [isMobile, setIsMobile] = useState(false)
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < breakpoint)
        check()
        window.addEventListener('resize', check)
        return () => window.removeEventListener('resize', check)
    }, [breakpoint])
    return isMobile
}

const CardContent = ({ study }: { study: Study }) => (
    <div className="relative z-10 flex h-full flex-col justify-between p-8 md:p-14 lg:p-20 shadow-[0_0_1px_1px_#fff] rounded-[16px]">
        <div>
            <div className="mb-4 flex items-center gap-4 font-[family-name:var(--font-courier-prime)] text-xs font-medium tracking-wider text-amber-500 md:mb-6 md:text-sm">
                <span>{study.tag}</span>
                <span className="rounded-full border border-amber-500/40 px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-amber-600">
                    {study.level}
                </span>
            </div>
            <h3 className="mb-10 max-w-3xl text-[3em] font-black tracking-tighter text-white md:text-5xl lg:text-7xl">
                {study.degree}
            </h3>
            <p className="text-lg font-medium tracking-tight text-zinc-400 md:text-xl">
                {study.years}
            </p>
        </div>
        <div className="mt-4">
            <p className="max-w-2xl text-xl font-bold leading-snug tracking-tight text-zinc-200 md:text-2xl lg:text-3xl">
                {study.place}
            </p>
        </div>
    </div>
)

const StackCard = ({
    study,
    index,
    totalCards,
    progress,
}: {
    study: Study
    index: number
    totalCards: number
    progress: MotionValue<number>
}) => {
    const slice = 1 / totalCards
    const enterStart = index * slice
    const enterEnd = (index + 1) * slice
    const isLast = index === totalCards - 1

    const y = useTransform(
        progress,
        index === 0 ? [0, 1] : [enterStart, enterEnd],
        index === 0 ? ['0%', '0%'] : ['100%', '0%']
    )

    const nextStart = isLast ? 0 : enterEnd
    const nextEnd = isLast ? 1 : Math.min(1, enterEnd + slice)
    const scale = useTransform(
        progress,
        [nextStart, nextEnd],
        isLast ? [1, 1] : [1, 0.92]
    )

    return (
        <motion.div
            style={{
                y,
                scale,
                transformOrigin: 'top center',
                backgroundColor: '#000',
                zIndex: index + 1,
                top: `calc(10vh + ${index * 40}px)`,
            }}
            className="absolute inset-x-0 mx-auto flex lg:min-h-[70vh] max-h-[700px] w-full max-w-6xl flex-col justify-between overflow-hidden rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgb(0,0,0,0.5)] p-[10px]"
        >
            <CardContent study={study} />
        </motion.div>
    )
}

export default function HomeStudies() {
    const sectionRef = useRef<HTMLElement>(null)
    const isInView = useInView(sectionRef, { once: true, amount: 0.1 })
    const isMobile = useIsMobile()

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end end'],
    })

    return (
        <section
            id="HomeStudies"
            data-type-widget="HomeStudies"
            ref={sectionRef}
            className="relative bg-black text-white"
            style={isMobile ? undefined : { height: `${STUDIES.length * 100}vh` }}
        >
            {isMobile ? (
                /* Mobile: simple stacked layout, no pin, no scroll animation */
                <div className="bg-black py-10">
                    <Container>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="mb-8 flex items-center gap-3 font-[family-name:var(--font-courier-prime)] text-sm uppercase tracking-[0.35em] text-zinc-500"
                        >
                            <span className="inline-block h-px w-10 bg-current" />
                            <span>// education</span>
                        </motion.div>

                        <div className="flex flex-col gap-6">
                            {STUDIES.map((study, index) => (
                                <motion.div
                                    key={study.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="w-full rounded-[2.5rem] bg-black p-[10px] shadow-[0_20px_60px_-15px_rgb(0,0,0,0.5)]"
                                >
                                    <CardContent study={study} />
                                </motion.div>
                            ))}
                        </div>
                    </Container>
                </div>
            ) : (
                /* Desktop: sticky pinned stage with scroll-driven stacking */
                <div className="sticky top-0 flex h-screen items-start overflow-hidden bg-black pt-10">
                    <Container>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="mb-8 flex items-center gap-3 font-[family-name:var(--font-courier-prime)] text-sm uppercase tracking-[0.35em] text-zinc-500"
                        >
                            <span className="inline-block h-px w-10 bg-current" />
                            <span>// education</span>
                        </motion.div>

                        <div className="relative h-[80vh] w-full">
                            {STUDIES.map((study, index) => (
                                <StackCard
                                    key={study.id}
                                    study={study}
                                    index={index}
                                    totalCards={STUDIES.length}
                                    progress={scrollYProgress}
                                />
                            ))}
                        </div>
                    </Container>
                </div>
            )}
        </section>
    )
}
