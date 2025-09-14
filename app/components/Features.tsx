import React from 'react'

// Simple card shells for reuse
function StepCard({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="relative rounded-[18px] bg-[#F1686F]/90 backdrop-blur-[1px] px-5 py-6 shadow-[0_10px_0_0_#EFC4C8] ring-1 ring-white/40">
      <div className="flex items-start gap-3 text-white">
        <div className="shrink-0 mt-1 size-8 rounded-lg bg-white/20 grid place-items-center">
          {icon}
        </div>
        <div>
          <h4 className="font-semibold">{title}</h4>
          <p className="mt-1 text-sm opacity-95 leading-6">{body}</p>
        </div>
      </div>
      <div className="absolute -bottom-3 left-4 h-3 w-[86%] rounded-b-[18px] bg-white/90" />
    </div>
  )
}

function FeatureCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="relative rounded-[18px] bg-white/88 backdrop-blur-[1px] ring-1 ring-white/60 px-6 py-6 shadow-[0_10px_0_0_#fff]">
      <h5 className="font-semibold text-[#111827]">{title}</h5>
      <p className="mt-2 text-sm text-[#374151] leading-6">{body}</p>
      <div className="absolute -bottom-3 left-4 h-3 w-[86%] rounded-b-[18px] bg-white" />
    </div>
  )
}

const Features = () => {
  return (
    <section className="relative isolate overflow-hidden features-sky">
      {/* subtle grid */}
      <div aria-hidden className="absolute inset-0 features-grid" />

      {/* top clouds */}
      <div aria-hidden className="pointer-events-none absolute -top-8 right-[4%] w-[260px] h-[140px] hero-cloud" />
      <div aria-hidden className="pointer-events-none absolute -top-12 left-[6%] w-[180px] h-[100px] hero-cloud" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 sm:py-20">
        {/* How it works */}
        <h2 className="text-center text-white text-[34px] sm:text-[40px] md:text-[44px] font-extrabold tracking-tight drop-shadow-[0_1px_0_rgba(0,0,0,0.25)]">How it works</h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <StepCard
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="12" height="16" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M8 8h8M8 12h6M8 16h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>}
            title="Step 1: Drop a note"
            body="Leave public or private notes at a specific location, sharing your thoughts with the world or a select few."
          />
          <StepCard
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 21c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 2.153 1.08 4.088 2.802 5.414-.02.587-.175 1.463-.735 2.236 0 0 1.56-.201 2.855-.982A9.37 9.37 0 0 0 12 21Z" stroke="currentColor" strokeWidth="2"/></svg>}
            title="Step 2: Discover"
            body="Find hidden messages and stories from others only when you're physically nearby the location of the notes"
          />
          <StepCard
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 7v10a2 2 0 0 1-2 2H8l-4 3V7a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2Z" stroke="currentColor" strokeWidth="2"/><path d="M9 11h7M9 15h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>}
            title="Step 3: Connect"
            body="Engage in anonymous chats with note‑leavers, with the option to reveal your identity when you're ready"
          />
        </div>

        {/* Features */}
        <h3 className="mt-16 sm:mt-20 text-center text-white text-[32px] sm:text-[36px] font-extrabold tracking-tight drop-shadow-[0_1px_0_rgba(0,0,0,0.25)]">Features</h3>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard title="Anonymous Expression" body="Share your thoughts, feelings, and stories without revealing your identity, fostering raw and honest communication" />
          <FeatureCard title="Location–Tied Notes" body="Our GPS technology anchors your messages to real‑world places, creating a unique digital layer over your physical environment" />
          <FeatureCard title="Serendipitous Discovery" body="Experience the magic of stumbling upon a hidden note while exploring a physical space, adding a touch of wonder to your day" />
          <FeatureCard title="Dual mode" body="Choose between public notes, discover by anyone nearby, and private notes, accessible only with a shared code for personal messages" />
          <FeatureCard title="Shared Emotional History" body="Every place becomes living memory wall, collecting the thoughts and emotions of those who have passed through" />
          <FeatureCard title="Ephemeral & Lasting" body="Decide if your note is a fleeting whisper that disappears after a while, or a lasting echo for others to find for years to come" />
        </div>
      </div>

      {/* floating squares accents */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Square x="12%" y="42%" size={14} />
        <Square x="22%" y="66%" size={10} />
        <Square x="78%" y="52%" size={12} />
        <Square x="86%" y="70%" size={16} />
        <Square x="6%" y="78%" size={20} />
      </div>
    </section>
  )
}

function Square({ x, y, size }: { x: string; y: string; size: number }) {
  return (
    <span
      style={{ left: x, top: y, width: size, height: size }}
      className="absolute rounded-sm bg-white/30"
    />
  )
}

export default Features
