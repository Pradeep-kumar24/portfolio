'use client'

import { motion } from 'framer-motion'
import Container from '../Container'

const waveName = 'Pradeep'

function ContactCard({
    href,
    icon,
    label,
    hoverText,
    hoverSubtext,
    target,
}: {
    href: string
    icon: React.ReactNode
    label: string
    hoverText: string
    hoverSubtext: string
    target?: string
}) {
    return (
        <a
            href={href}
            target={target}
            rel={target === '_blank' ? 'noopener noreferrer' : undefined}
            className="group flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-900 transition-colors duration-300 cursor-pointer"
        >
            {/* Icon */}
            <div className="rounded-lg bg-zinc-800 p-2 group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>

            {/* Text — crossfade layers */}
            <div className="relative overflow-hidden">
                {/* Default */}
                <span className="block text-sm text-zinc-400 group-hover:text-white transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-full">
                    {label}
                </span>

                {/* Hover */}
                <div className="absolute top-0 left-0 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="block text-sm font-semibold text-white">
                        {hoverText} <span className="inline-block group-hover:animate-bounce-x">&rarr;</span>
                    </span>
                    <span className="block text-xs text-zinc-500">{hoverSubtext}</span>
                </div>
            </div>
        </a>
    )
}

export default function Footer() {
    return (
        <footer id="Footer" data-type-widget="Footer" className="bg-black py-20 md:py-28">
            <Container>
                <div className="flex flex-col gap-12">
                    {/* Big Name */}
                    <h2 className="text-[4rem] md:text-[8rem] lg:text-[10rem] font-black leading-none tracking-tighter text-zinc-700 flex">
                        {waveName.split('').map((letter, i) => (
                            <motion.span
                                key={i}
                                className="inline-block"
                                animate={{ y: [0, -40, 0] }}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.08,
                                    repeat: Infinity,
                                    repeatDelay: 2,
                                    ease: "easeInOut"
                                }}
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </h2>

                    {/* Contact Details */}
                    <div className="flex flex-col gap-4 md:flex-row md:items-stretch md:gap-6">
                        {/* Email */}
                        <ContactCard
                            href="mailto:pradeepkumarpbofficial@gmail.com"
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-400">
                                    <rect width="20" height="16" x="2" y="4" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                            }
                            label="pradeepkumarpbofficial@gmail.com"
                            hoverText="Drop me a line"
                            hoverSubtext="I reply fast — let's build something cool"
                        />

                        {/* LinkedIn */}
                        <ContactCard
                            href="https://www.linkedin.com/in/pradeep-kumar-3272a13a2/"
                            target="_blank"
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-blue-400">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            }
                            label="LinkedIn"
                            hoverText="Let's connect"
                            hoverSubtext="Open to opportunities & collabs"
                        />
                    </div>

                    {/* Divider & Copyright */}
                    <div className="border-t border-zinc-800 pt-6">
                        <p className="text-xs tracking-wide text-zinc-600">
                            &copy; {new Date().getFullYear()} Pradeep. All rights reserved.
                        </p>
                    </div>
                </div>
            </Container>
        </footer>
    )
}
