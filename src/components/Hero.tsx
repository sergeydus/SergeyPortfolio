'use client'

import { useState } from 'react'
import { caseStudy, profile, proofPoints } from '@/content/portfolio'
import HeroField from '@/components/HeroField'

export default function Hero() {
  const [isMotionPaused, setIsMotionPaused] = useState(false)
  const primaryLabel = caseStudy.status === 'ready' ? 'View mobile case study' : 'View mobile work'

  return (
    <section id="top" aria-labelledby="hero-heading" className="hero-shell relative isolate flex min-h-[min(100svh,56rem)] overflow-hidden bg-[#030712] text-white">
      <HeroField paused={isMotionPaused} />
      <div aria-hidden="true" className="hero-vignette absolute inset-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col px-5 pb-10 pt-24 sm:px-8 lg:px-12 lg:pb-12">
        <div className="flex justify-end">
          <button
            type="button"
            aria-pressed={isMotionPaused}
            onClick={() => setIsMotionPaused((isPaused) => !isPaused)}
            className="motion-control"
          >
            <span aria-hidden="true" className="motion-control-mark" />
            {isMotionPaused ? 'Play motion' : 'Pause motion'}
          </button>
        </div>

        <div className="flex flex-1 items-center py-12 sm:py-16">
          <div className="hero-reveal min-w-0 max-w-3xl">
            <h1 id="hero-heading" className="text-[clamp(2.5rem,7vw,4.75rem)] font-black leading-[1.02] tracking-[-0.035em] text-white">
              Sergey Dushevski
            </h1>
            <p className="mt-5 text-xl font-bold leading-snug text-white sm:text-3xl">{profile.title}</p>
            <p className="mt-2 text-lg font-semibold text-cyan-200 sm:text-xl">{profile.focus}</p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">{profile.summary}</p>
            <p className="mt-3 text-sm text-slate-400">{profile.location}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#case-study" className="electric-button">
                {primaryLabel}
              </a>
              <a href={`mailto:${profile.email}`} className="ghost-button">Email me</a>
              <a href="#experience" className="hero-text-link">Explore experience</a>
            </div>
          </div>
        </div>

        <nav aria-label="Selected evidence" className="hero-reveal grid border-y border-white/10 bg-slate-950/60 md:grid-cols-3">
          {proofPoints.map((point) => (
            <a key={point.id} href={point.href} className="group px-5 py-4 transition-colors hover:bg-white/[0.04] md:px-6 md:[&:not(:last-child)]:border-r md:[&:not(:last-child)]:border-white/10">
              <span className="block text-sm font-bold text-white">{point.label}</span>
              <span className="mt-1 block text-sm leading-6 text-slate-400 transition-colors group-hover:text-slate-200">{point.detail}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
