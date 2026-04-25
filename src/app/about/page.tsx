import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { config } from '@/lib/config'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Story — Tethered Apparel',
  description: 'The story behind Tethered Apparel — faith-rooted hoodies that give back to YoungLife camp scholarships.',
}

export default function About() {
  return (
    <main className="bg-cream text-mocha font-nunito overflow-x-hidden">

      <Nav theme="light" />

      {/* Hero */}
      <section className="bg-mocha text-cream pt-32 pb-24 px-6 text-center relative overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-cream rounded-t-[60px]" />
        <p className="animate-fade-up-2 font-nunito font-bold text-[0.68rem] tracking-[0.35em] uppercase text-sage mb-5">
          ✦ the story behind tethered
        </p>
        <h1 className="animate-fade-up-3 font-fredoka text-[clamp(3rem,10vw,6rem)] text-cream leading-none mb-6">
          our story.
        </h1>
        <p className="animate-fade-up-4 font-nunito font-semibold text-base text-cream/55 max-w-lg mx-auto leading-relaxed">
          a hoodie brand born from faith, community, and the belief that what you wear can say something that matters.
        </p>
      </section>

      {/* Origin */}
      <section className="max-w-2xl mx-auto py-24 px-6">
        <p className="font-nunito font-bold text-[0.62rem] tracking-[0.35em] uppercase text-fern mb-4">// where it started</p>
        <h2 className="font-fredoka text-[clamp(2rem,6vw,3rem)] text-mocha mb-6 leading-snug">
          worn by <span className="text-fern">belief.</span><br />built with purpose.
        </h2>
        <div className="w-12 h-[3px] bg-honey rounded-full mb-8" />
        <p className="font-nunito font-semibold text-base text-stone leading-[1.9] mb-5">
          Tethered started with a simple question: what if the clothes you wore could start a real conversation about faith — not in a cheesy way, not in a churchy way, but in a way that felt genuine, warm, and totally you?
        </p>
        <p className="font-nunito font-semibold text-base text-stone leading-[1.9] mb-5">
          We're a small brand started by a YoungLife leader who spends her weeks walking alongside high school girls — pouring into them, believing in them, and watching faith do the thing that only faith can do. Tethered is the natural next step.
        </p>
        <p className="font-nunito font-semibold text-base text-stone leading-[1.9]">
          Every hoodie is designed with intention. Heavy fleece. Earthy tones. Scripture and faith phrases in bold, bubbly lettering that you actually want on your back. Nothing trendy for the sake of trendy. Just something real, made to last.
        </p>
      </section>

      {/* Pull Quote */}
      <div className="bg-sand px-6 py-0">
        <div className="max-w-2xl mx-auto">
          <div className="bg-mocha rounded-3xl px-10 py-12 text-center relative overflow-hidden">
            <span className="absolute -top-5 left-5 font-fredoka text-[10rem] text-honey opacity-[0.08] leading-none select-none">"</span>
            <p className="font-fredoka text-[clamp(1.3rem,4vw,1.9rem)] text-cream leading-snug relative z-10">
              wear what you believe.<br />share what you know.<br />give what you can.
            </p>
            <cite className="not-italic block font-nunito font-bold text-[0.72rem] tracking-[0.2em] uppercase text-honey mt-5">
              — the tethered mantra
            </cite>
          </div>
        </div>
      </div>

      {/* Why Tethered */}
      <div className="bg-sand">
        <div className="max-w-2xl mx-auto py-24 px-6">
          <p className="font-nunito font-bold text-[0.62rem] tracking-[0.35em] uppercase text-fern mb-4">// why tethered</p>
          <h2 className="font-fredoka text-[clamp(2rem,6vw,3rem)] text-mocha mb-6 leading-snug">
            anchored.<br /><span className="text-fern">always.</span>
          </h2>
          <div className="w-12 h-[3px] bg-honey rounded-full mb-8" />
          <p className="font-nunito font-semibold text-base text-stone leading-[1.9] mb-5">
            Tethered means held. Connected. Not going anywhere. In a world that's constantly trying to pull you in every direction, Tethered is a quiet reminder of what you're actually anchored to.
          </p>
          <p className="font-nunito font-semibold text-base text-stone leading-[1.9]">
            It's a word that doesn't need explaining to the right person — and for everyone else, it starts a conversation worth having. That's exactly the kind of brand we wanted to build.
          </p>
        </div>
      </div>

      {/* Give Back */}
      <section className="bg-fern text-cream py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="font-nunito font-bold text-[0.62rem] tracking-[0.35em] uppercase text-cream/50 mb-4">// the mission behind the mission</p>
          <h2 className="font-fredoka text-[clamp(1.8rem,5vw,2.8rem)] text-cream mb-6 leading-snug">
            clothes that send girls to camp.
          </h2>
          <div className="w-12 h-[3px] bg-honey rounded-full mx-auto mb-8" />
          <p className="font-nunito font-semibold text-base text-cream/80 leading-[1.85] mb-5">
            A portion of every hoodie sold goes directly to a YoungLife camp scholarship fund — making sure no girl misses her week because of a bill. Camp changes lives. We've seen it happen. And now, every purchase is part of that story.
          </p>
          <p className="font-nunito font-semibold text-base text-cream/80 leading-[1.85] mb-10">
            We sell person to person — like Girl Scout cookies, but make it faith-apparel. Word of mouth, front porch drops, and real community. No middleman. Just people who care, wearing something that shows it.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { num: '$X', label: 'per hoodie to camp fund' },
              { num: 'all year', label: 'not just camp season' },
              { num: '100%', label: 'community-first always' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 border border-white/12 rounded-2xl py-7 px-4">
                <div className="font-fredoka text-3xl text-honey mb-2">{stat.num}</div>
                <div className="font-nunito font-bold text-[0.7rem] tracking-widest uppercase text-cream/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="max-w-2xl mx-auto py-24 px-6">
        <p className="font-nunito font-bold text-[0.62rem] tracking-[0.35em] uppercase text-fern mb-4">// the product</p>
        <h2 className="font-fredoka text-[clamp(2rem,6vw,3rem)] text-mocha mb-6 leading-snug">
          built to actually <span className="text-fern">last.</span>
        </h2>
        <div className="w-12 h-[3px] bg-honey rounded-full mb-8" />
        <p className="font-nunito font-semibold text-base text-stone leading-[1.9] mb-8">
          No thin, cheap hoodies here. Tethered is built on 14oz heavy fleece — the kind that feels like a hug and holds its shape wash after wash.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: '🧥', title: '14oz Heavy Fleece', desc: 'Premium weight that drapes beautifully and lasts for years.' },
            { icon: '✦', title: 'Heat Press Designs', desc: 'Bold, bubbly scripture graphics — durable through real wear.' },
            { icon: '🌿', title: 'Earthy Palette', desc: 'Mocha, fern, sage, cream, honey. Always warm, never loud.' },
            { icon: '🪡', title: 'Embroidery Coming Soon', desc: 'Phase two brings embroidered chest pieces and sleeve details.' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-2xl p-7 shadow-sm">
              <span className="text-3xl block mb-3">{item.icon}</span>
              <h3 className="font-fredoka text-xl text-mocha mb-2">{item.title}</h3>
              <p className="font-nunito font-semibold text-sm text-stone leading-[1.7]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-mocha text-cream py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-fredoka text-[18vw] text-cream opacity-[0.025] select-none whitespace-nowrap">tethered.</span>
        </div>
        <h2 className="font-fredoka text-[clamp(1.8rem,5vw,2.5rem)] text-cream mb-4 relative">
          ready to be first in line?
        </h2>
        <p className="font-nunito font-semibold text-base text-cream/55 max-w-md mx-auto mb-10 leading-relaxed relative">
          We drop {config.brand.launchSeason}. Join the waitlist and you'll be the first to know — plus a personal note from the founder when we launch.
        </p>
        <a
          href="/#waitlist"
          className="inline-block bg-honey text-mocha font-fredoka text-lg px-12 py-4 rounded-full hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(252,200,138,0.3)] transition-all relative"
        >
          join the waitlist ✦
        </a>
        <p className="font-nunito font-bold text-[0.7rem] tracking-widest uppercase text-cream/20 mt-5 relative">
          no spam. ever. just tethered.
        </p>
      </section>

      <Footer />
    </main>
  )
}
