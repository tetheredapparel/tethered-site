'use client'
import Link from 'next/link'
import { config } from '@/lib/config'

interface NavProps {
  theme?: 'dark' | 'light'
}

export default function Nav({ theme = 'dark' }: NavProps) {
  const isDark = theme === 'dark'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 backdrop-blur-md border-b ${
      isDark
        ? 'bg-mocha-dark/85 border-honey/10'
        : 'bg-cream/90 border-mocha/10'
    }`}>
      <Link href="/" className={`font-fredoka text-2xl leading-none ${isDark ? 'text-honey' : 'text-mocha'}`}>
        tethered
        <span className={isDark ? 'text-cream' : 'text-fern'}>.</span>
        <span className={`block font-nunito font-bold tracking-[0.25em] uppercase text-[0.5rem] mt-[-4px] ${isDark ? 'text-cream/60' : 'text-fern'}`}>
          apparel
        </span>
      </Link>
      <Link
        href="/about"
        className={`font-nunito font-bold text-sm tracking-widest uppercase transition-colors ${
          isDark ? 'text-sand/60 hover:text-honey' : 'text-mocha hover:text-fern'
        }`}
      >
        our story
      </Link>
    </nav>
  )
}
