"use client";

import React from "react";
import Link from "next/link";

export default function Hero() {
	return (
		<section
			className="relative isolate w-full h-[100svh] min-h-[720px] overflow-hidden  hero-sky select-none"
			aria-label="Whisper Walls hero"
		>
			{/* Subtle grid overlay */}
			<div aria-hidden className="absolute inset-0 hero-grid" />

			{/* Top navigation */}
			<nav className="relative z-10 mx-auto mt-6 w-full max-w-6xl px-6 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="size-8 rounded-xl bg-rose-500 flex items-center justify-center shadow-sm">
						<div className="size-4 rounded-full bg-white/95" />
					</div>
					<span className="text-sm sm:text-base font-semibold text-rose-600">Whisper Walls</span>
				</div>
				<ul className="hidden md:flex items-center gap-8 text-sm text-gray-800/80">
					<li><a href="/explore" className="hover:text-gray-900 underline underline-offset-4">Explore</a></li>
					<li><a href="/discovery" className="hover:text-gray-900">💕 Discovery</a></li>
					<li><a href="/scanner" className="hover:text-gray-900">📱 Scan</a></li>
					<li><a href="/working" className="hover:text-gray-900">Working</a></li>
					<li><a href="/features" className="hover:text-gray-900">Features</a></li>
					<li><a href="/auth/login" className="hover:text-gray-900">Login</a></li>
				</ul>
				<div className="hidden sm:flex items-center gap-3">
					<Link href="/auth/login" className="px-3 py-2 rounded-lg bg-white text-gray-900 shadow-sm">Log In</Link>
					<Link href="/auth/signup" className="px-3 py-2 rounded-lg text-white brand-gradient shadow-sm">Sign Up</Link>
				</div>
			</nav>

			{/* Center content */}
			<div className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-20 sm:pt-24">
				<h1 className="text-center text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900">
					<span className="block">Blending Intimacy</span>
					<span className="block">with Physical Spaces</span>
				</h1>
				<p className="mt-5 text-center text-base sm:text-lg text-gray-700 max-w-2xl mx-auto">
					Leave anonymous notes tied to real-world places and discover serendipitous moments of connection.
				</p>
				<div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
					<Link
						href="/whispers"
						className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white brand-gradient shadow-md hover:opacity-95"
					>
						<span className="font-semibold lowercase">try now</span>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</Link>
					<Link
						href="/discovery"
						className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md hover:from-purple-600 hover:to-pink-600"
					>
						<span className="font-semibold">💕 Find Connections</span>
					</Link>
					<Link
						href="/scanner"
						className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-500 text-white shadow-md hover:bg-purple-600"
					>
						<span className="font-semibold">📱 Scan & Discover</span>
					</Link>
					<Link
						href="/features"
						className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-50 text-rose-700 shadow-sm hover:bg-rose-100"
					>
						<span className="font-semibold">Know more</span>
					</Link>
				</div>
			</div>

			{/* Floating feature chips */}
			<Chip style={{ top: "22%", left: "12%" }} label="messages" color="sky" />
			<Chip style={{ top: "42%", left: "22%" }} label="texts" color="violet" />
			<Chip style={{ top: "28%", right: "16%" }} label="cards" color="amber" />
			<Chip style={{ top: "48%", right: "12%" }} label="images" color="rose" />

			{/* Bottom clouds and silhouettes suggestion */}
			<div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[-6%] h-[46%]">
				<div className="absolute left-[-10%] bottom-0 w-[50%] h-[70%] hero-cloud" />
				<div className="absolute right-[-10%] bottom-0 w-[55%] h-[78%] hero-cloud" />
				{/* silhouette placeholders using gradients for depth */}
				<div className="absolute left-[12%] bottom-0 w-36 h-48 bg-gradient-to-t from-black/60 to-black/10 rounded-[40%_40%_0_0/70%_70%_0_0] blur-[1px] opacity-80" />
				<div className="absolute right-[10%] bottom-0 w-40 h-60 bg-gradient-to-t from-black/60 to-black/10 rounded-[40%_40%_0_0/75%_75%_0_0] blur-[1px] opacity-80" />
			</div>
		</section>
	);
}

type ChipProps = {
  label: string;
  color: "sky" | "violet" | "amber" | "rose";
  style?: React.CSSProperties;
};

function Chip({ label, color, style }: ChipProps) {
	const palette: Record<ChipProps["color"], { bg: string; text: string; icon: React.ReactNode }> = {
    sky: {
      bg: "bg-sky-50",
      text: "text-sky-700",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="M7 9h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    violet: {
      bg: "bg-violet-50",
      text: "text-violet-700",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    amber: {
      bg: "bg-amber-50",
      text: "text-amber-700",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="5" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M8 8h8M8 12h8M8 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    rose: {
      bg: "bg-rose-50",
      text: "text-rose-700",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
          <circle cx="9" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
          <path d="M13 10h6M13 14h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
  };

  const p = palette[color];

  return (
    <div
      aria-hidden
      style={style}
      className={`pointer-events-none absolute z-10 inline-flex items-center gap-2 px-3 py-2 rounded-xl shadow-sm ${p.bg} ${p.text}`}
    >
      <span className="opacity-90">{p.icon}</span>
      <span className="text-sm font-semibold lowercase">{label}</span>
    </div>
  );
}

