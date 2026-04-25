'use client'
import { useState } from 'react'

export default function TallyForm() {
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [source, setSource] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const sources = ['Instagram', 'Friend', 'Younglife', 'Other']

  async function handleSubmit() {
    if (!firstName.trim() || !email.trim() || !email.includes('@')) {
      setError('please fill in your name and a valid email.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await fetch('https://tally.so/r/KYP0KM', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'First Name': firstName,
          'Email': email,
          "How'd you hear about us?": source,
        }),
        mode: 'no-cors',
      })
    } catch (_) {}
    setSubmitted(true)
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <p className="font-fredoka text-3xl text-honey mb-2">you're on the list. 🤍</p>
        <p className="font-nunito font-semibold text-cream/60 text-sm tracking-wide">see you this summer. — tethered.</p>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4 text-left">

      {/* Name + Email row */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <input
          type="text"
          placeholder="first name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="flex-1 bg-cream/10 border border-cream/15 focus:border-honey outline-none rounded-full px-6 py-4 font-nunito font-semibold text-sm text-cream placeholder-cream/35 transition-colors"
        />
        <input
          type="email"
          placeholder="email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          className="flex-1 bg-cream/10 border border-cream/15 focus:border-honey outline-none rounded-full px-6 py-4 font-nunito font-semibold text-sm text-cream placeholder-cream/35 transition-colors"
        />
      </div>

      {/* Source pills */}
      <div className="flex flex-wrap gap-2">
        {sources.map((s) => (
          <button
            key={s}
            onClick={() => setSource(s)}
            className={`font-nunito font-bold text-xs tracking-wider uppercase px-4 py-2 rounded-full border transition-all ${
              source === s
                ? 'bg-honey text-mocha border-honey'
                : 'bg-cream/10 border-cream/15 text-cream/50 hover:border-cream/30'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {error && <p className="font-nunito text-xs text-dusty-rose">{error}</p>}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-honey text-mocha font-fredoka text-lg py-4 rounded-full hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(252,200,138,0.3)] transition-all disabled:opacity-60"
      >
        {loading ? 'joining...' : "i'm in ✦"}
      </button>
    </div>
  )
}
