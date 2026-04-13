'use client'

import React from 'react'
import { ReactLenis } from 'lenis/react'
import Header from './Header'

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
            <main id="CommonLayout" data-type-widget="CommonLayout" className='mt-[70px]'>
                <Header />
                {children}
            </main>
        </ReactLenis>
    )
}

export default CommonLayout