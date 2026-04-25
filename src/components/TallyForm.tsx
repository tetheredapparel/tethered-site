'use client'
import { useEffect } from 'react'
import { config } from '@/lib/config'

export default function TallyForm() {
  useEffect(() => {
    const scriptId = 'tally-embed-script'
    if (document.getElementById(scriptId)) {
      if (typeof (window as any).Tally !== 'undefined') {
        (window as any).Tally.loadEmbeds()
      }
      return
    }
    const script = document.createElement('script')
    script.id = scriptId
    script.src = 'https://tally.so/widgets/embed.js'
    script.onload = () => {
      if (typeof (window as any).Tally !== 'undefined') {
        (window as any).Tally.loadEmbeds()
      }
    }
    document.body.appendChild(script)
  }, [])

  return (
    <iframe
      data-tally-src={config.tally.embedSrc}
      loading="lazy"
      width="100%"
      height="300"
      frameBorder={0}
      title="Tethered Apparel Waitlist"
      className="border-none"
    />
  )
}
