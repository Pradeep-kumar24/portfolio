'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const ResumeButton = () => {
    const [isHovered, setIsHovered] = useState(false)

    return (
        <Link
            href="/resume/Resume.pdf"
            download
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative group flex items-center gap-2 p-2 md:px-4 md:py-2 rounded-full border border-white/30 overflow-hidden cursor-pointer no-underline"
        >
            {/* Animated background fill */}
            <motion.div
                className="absolute inset-0 bg-white rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isHovered ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
            />

            {/* Shimmer effect on idle */}
            <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)',
                }}
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
            />

            {/* Download icon */}
            <motion.svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10"
                animate={{
                    color: isHovered ? '#000' : '#fff',
                    y: isHovered ? [0, 2, 0] : 0,
                }}
                transition={{
                    color: { duration: 0.3 },
                    y: { duration: 0.6, repeat: isHovered ? Infinity : 0, repeatDelay: 0.4 },
                }}
            >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
            </motion.svg>

            {/* Text */}
            <motion.span
                className="relative z-10 text-sm font-medium whitespace-nowrap hidden md:inline-block"
                animate={{ color: isHovered ? '#000' : '#fff' }}
                transition={{ duration: 0.3 }}
            >
                Resume
            </motion.span>

            {/* Particle burst on hover */}
            <AnimatePresence>
                {isHovered && (
                    <>
                        {[...Array(6)].map((_, i) => (
                            <motion.span
                                key={i}
                                className="absolute w-1 h-1 rounded-full bg-white"
                                style={{ left: '50%', top: '50%' }}
                                initial={{ scale: 0, opacity: 1 }}
                                animate={{
                                    x: Math.cos((i * 60 * Math.PI) / 180) * 30,
                                    y: Math.sin((i * 60 * Math.PI) / 180) * 20,
                                    scale: [0, 1.2, 0],
                                    opacity: [1, 1, 0],
                                }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.03 }}
                            />
                        ))}
                    </>
                )}
            </AnimatePresence>
        </Link>
    )
}

export default ResumeButton
