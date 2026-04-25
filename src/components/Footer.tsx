import Link from 'next/link'
import { config } from '@/lib/config'

interface FooterProps {
  theme?: 'dark' | 'light'
}

export default function Footer({ theme = 'dark' }: FooterProps) {
  return (
    <footer className="bg-mocha-dark border-t border-cream/5 py-10 text-center">
      <p className="font-fredoka text-2xl text-honey mb-3">tethered.</p>
      <div className="flex justify-center gap-8 mb-4">
        {[
          { label: 'home', href: '/' },
          { label: 'our story', href: '/about' },
          { label: 'instagram', href: config.brand.instagram, external: true },
        ].map((link) => (
          <Link
            key={link.label}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            className="font-nunito font-bold text-xs tracking-widest uppercase text-sand/50 hover:text-honey transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
      <p className="font-nunito text-xs text-sand/40 tracking-wider">
        faith-rooted apparel · {config.brand.domain}
      </p>
      <p className="font-nunito text-[0.6rem] text-sand/20 tracking-wider mt-4">
        site by{' '}
        <a href={config.brand.builtByUrl} target="_blank" className="hover:text-sand/40 transition-colors">
          arc innovative
        </a>
      </p>
    </footer>
  )
}
