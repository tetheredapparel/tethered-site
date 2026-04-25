import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import TallyForm from '@/components/TallyForm'
import { config } from '@/lib/config'

export default function Home() {
  return (
    <main className="bg-mocha text-cream min-h-screen overflow-x-hidden font-nunito">

      {/* Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="blob-1 absolute w-[500px] h-[500px] rounded-full blur-[80px] bg-[radial-gradient(circle,rgba(252,200,138,0.12),transparent_70%)] -top-24 -left-24" />
        <div className="blob-2 absolute w-[400px] h-[400px] rounded-full blur-[80px] bg-[radial-gradient(circle,rgba(164,184,154,0.10),transparent_70%)] -bottom-20 -right-20" />
        <div className="blob-3 absolute w-[300px] h-[300px] rounded-full blur-[80px] bg-[radial-gradient(circle,rgba(168,200,224,0.08),transparent_70%)] top-1/2 right-[10%]" />
      </div>

      <Nav theme="dark" />

      {/* Hero */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-12">

        <p className="animate-fade-up-2 font-nunito font-bold text-[0.68rem] tracking-[0.35em] uppercase text-sage mb-8">
          ✦ faith-rooted apparel — {config.brand.launchSeason}
        </p>

        <h1 className="animate-fade-up-3 font-fredoka text-[clamp(5rem,20vw,11rem)] leading-none text-cream tracking-wide mb-2">
          tethered<span className="text-honey">.</span>
        </h1>

        <p className="animate-fade-up-4 font-nunito font-bold text-[0.78rem] tracking-[0.4em] uppercase text-fern mb-12">
          apparel
        </p>

        <div className="animate-fade-up-5 w-12 h-[3px] bg-honey rounded-full mb-10" />

        <h2 className="animate-fade-up-5 font-fredoka text-[clamp(1.6rem,5vw,2.8rem)] text-cream leading-snug max-w-xl mb-5">
          wear what you believe.<br />
          <span className="text-honey">something beautiful is coming.</span>
        </h2>

        <p className="animate-fade-up-6 font-nunito font-semibold text-base text-cream/60 max-w-md leading-relaxed mb-12">
          heavy hoodies. earthy tones. scripture on your back.<br />
          a portion of every purchase sends a girl to YoungLife camp.
        </p>

        {/* Tally Form */}
        <div className="animate-fade-up-6 w-full max-w-md mb-12">
          <TallyForm />
          <p className="font-nunito font-bold text-[0.7rem] tracking-wider uppercase text-cream/30 mt-3">
            first access + a note from the founder when we drop
          </p>
        </div>

        {/* Pills */}
        <div className="animate-fade-up-7 flex flex-wrap gap-2 justify-center mb-8">
          {config.pills.map((pill) => (
            <span
              key={pill}
              className="font-nunito font-bold text-[0.72rem] tracking-wider uppercase px-4 py-2 rounded-full border border-cream/10 text-cream/50"
            >
              {pill}
            </span>
          ))}
        </div>
      </section>

      {/* Mission Marquee */}
      <div className="relative z-10 bg-fern py-4 overflow-hidden">
        <p className="marquee inline-block whitespace-nowrap font-fredoka text-sm tracking-widest text-cream">
          wear what you believe &nbsp;·&nbsp; share what you know &nbsp;·&nbsp; give what you can &nbsp;·&nbsp; anchored. always. &nbsp;·&nbsp; a portion of every hoodie → YL camp scholarships &nbsp;·&nbsp; wear what you believe &nbsp;·&nbsp; share what you know &nbsp;·&nbsp; give what you can &nbsp;·&nbsp;
        </p>
      </div>

      {/* What is Tethered */}
      <section className="relative z-10 bg-cream text-mocha py-24 px-6 text-center">
        <p className="font-nunito font-bold text-[0.7rem] tracking-[0.35em] uppercase text-fern mb-4">// brand foundation</p>
        <h2 className="font-fredoka text-[clamp(2rem,6vw,3.5rem)] text-mocha mb-6 leading-snug">
          tethered to something greater.
        </h2>
        <p className="font-nunito text-base leading-relaxed text-mocha/80 max-w-xl mx-auto mb-4">
          Tethered Apparel is a faith-rooted clothing brand built to wear your beliefs on your back. Every hoodie, every design, every stitch is a conversation starter — a quiet declaration that you belong to something eternal.
        </p>
        <p className="font-nunito text-base text-mocha/70 mb-6">We're not chasing trends. We're anchored.</p>
        <a href="/about" className="font-fredoka text-base text-fern border-b-2 border-fern pb-[2px] hover:text-mocha hover:border-mocha transition-colors">
          read our full story →
        </a>
      </section>

      {/* Hoodie Designs */}
      <section className="relative z-10 bg-sand py-24 px-6">
        <p className="font-nunito font-bold text-[0.7rem] tracking-[0.35em] uppercase text-mocha text-center mb-2">// first drop</p>
        <h2 className="font-fredoka text-[clamp(1.8rem,5vw,2.8rem)] text-mocha-dark text-center mb-12">built heavy. built to last.</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {config.hoodies.map((hoodie) => (
            <div key={hoodie.name} className={`${hoodie.bg} rounded-2xl p-8 text-center hover:-translate-y-1 transition-transform`}>
              <p className={`font-fredoka text-xl ${hoodie.text} mb-2`}>{hoodie.name}</p>
              <p className={`font-nunito font-bold text-[0.75rem] tracking-widest uppercase ${hoodie.text} opacity-70 mb-2`}>{hoodie.sub}</p>
              <p className={`font-nunito text-xs ${hoodie.text} opacity-50`}>{hoodie.colorway}</p>
            </div>
          ))}
        </div>
        <p className="text-center font-nunito text-xs tracking-widest text-mocha/50 mt-8 uppercase">
          14oz premium fleece · heat press · unisex sizing
        </p>
      </section>

      {/* Give Back */}
      <section className="relative z-10 bg-mocha py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-fredoka text-[20rem] text-cream opacity-[0.03] select-none">⚓</span>
        </div>
        <p className="font-nunito font-bold text-[0.7rem] tracking-[0.35em] uppercase text-sage mb-4">// community purpose</p>
        <h2 className="font-fredoka text-[clamp(1.8rem,5vw,3rem)] text-honey mb-6 leading-snug">
          clothes that send girls to camp.
        </h2>
        <p className="font-nunito text-base text-sand/80 max-w-lg mx-auto mb-10 leading-relaxed">
          A portion of every hoodie sold goes directly toward YoungLife camp scholarships — making sure no girl misses her week because of a bank account. No middleman. No gimmick. Just people who care, wearing something that shows it.
        </p>
        <div className="flex justify-center gap-12 flex-wrap">
          {[
            { num: '⚓', label: 'anchored in faith' },
            { num: '100%', label: 'community focus' },
            { num: 'YL', label: 'younglife partner' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="block font-fredoka text-4xl text-honey mb-1">{stat.num}</span>
              <span className="font-nunito font-bold text-[0.7rem] tracking-widest uppercase text-sage">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer theme="dark" />
    </main>
  )
}
