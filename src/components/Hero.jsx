import { useEffect, useState } from "react"
import WindowFrame from "./WindowFrame"
import TiltGlow from "./TiltGlow"
import Magnetic from "./Magnetic"
import { useUI } from "../hooks/useUI"
import { profile } from "../data/profile"

const PHRASES = [
  "Building software used by thousands.",
  "Solo-shipped a system serving 7,000+ users.",
  "Full-stack. Backend-leaning. GenAI-curious.",
]

function useTypewriter(phrases, speed = 42, pause = 1600) {
  const [text, setText] = useState("")
  const [i, setI] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[i % phrases.length]
    let timeout
    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 1.6)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setI((v) => v + 1)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, i, phrases, speed, pause])

  const skip = () => {
    setDeleting(false)
    setText("")
    setI((v) => v + 1)
  }

  return [text, skip]
}

// Animates numeric stats like "7,000+", "500+", "99.9%" on mount while leaving text stats intact.
function AnimatedStatValue({ value }) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const match = value.match(/^([\d,]+(?:\.\d+)?)(.*)$/)
    if (!match) return
    const rawNum = parseFloat(match[1].replace(/,/g, ""))
    const suffix = match[2] || ""
    const hasComma = match[1].includes(",")
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0
    if (Number.isNaN(rawNum)) return

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value)
      return
    }

    const duration = 950
    const start = performance.now()
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const cur = rawNum * eased
      const formatted = hasComma
        ? Math.round(cur).toLocaleString("en-US")
        : cur.toFixed(decimals)
      setDisplay(`${formatted}${suffix}`)
      if (t < 1) raf = requestAnimationFrame(tick)
      else setDisplay(value)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value])

  return <span className="tabular-nums">{display}</span>
}

export default function Hero() {
  const [typed, skipPhrase] = useTypewriter(PHRASES)
  const { openResume } = useUI()

  return (
    <section className="max-w-6xl mx-auto px-5 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-6 items-stretch">
        <TiltGlow intensity={2.6} className="h-full">
          <WindowFrame tab="hero.jsx" title="ready" className="fade-up h-full" style={{ animationDelay: "0.05s" }}>
            <div className="p-7 md:p-9 flex flex-col justify-between h-full">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-signal-dim/60 bg-signal/5 font-mono text-[11px] text-signal mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal pulse-dot" />
                  {profile.status.availability}
                </div>
                <h1 className="text-4xl md:text-[2.85rem] leading-[1.06] font-extrabold tracking-tight text-text">
                  {profile.name}
                </h1>
                <p className="mt-2.5 font-mono text-sm md:text-base text-signal">
                  {profile.role} <span className="text-text-faint">/</span> {profile.focus}
                </p>
                <p className="mt-5 max-w-lg text-text-dim text-[15px] leading-relaxed">
                  {profile.summary}
                </p>

                <button
                  onClick={skipPhrase}
                  title="Click to cycle message"
                  className="mt-7 h-8 px-3 rounded-md border border-border-soft bg-bg/50 hover:border-signal-dim/70 transition-colors inline-flex items-center font-mono text-[12.5px] text-text-dim cursor-pointer max-w-full"
                >
                  <span className="text-signal mr-2">$</span>
                  <span className="truncate">echo &quot;{typed}&quot;</span>
                  <span className="cursor-blink text-signal ml-0.5">▌</span>
                </button>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 items-center">
                <Magnetic>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                    }}
                    className="btn-sheen px-4 py-2.5 rounded-md bg-signal text-bg text-[13px] font-mono font-semibold hover:brightness-110 transition inline-flex items-center gap-1.5"
                  >
                    <span>Explore Projects</span>
                    <span>→</span>
                  </a>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <button
                    onClick={openResume}
                    className="px-4 py-2.5 rounded-md border border-signal-dim/70 bg-signal/5 text-signal text-[13px] font-mono hover:bg-signal/15 hover:border-signal transition inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Resume</span>
                    <span className="text-xs">↗</span>
                  </button>
                </Magnetic>
                <Magnetic strength={0.22}>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                    }}
                    className="px-4 py-2.5 rounded-md border border-border text-text-dim text-[13px] font-mono hover:border-signal-dim hover:text-text transition inline-block"
                  >
                    Get in touch
                  </a>
                </Magnetic>
              </div>
            </div>
          </WindowFrame>
        </TiltGlow>

        <TiltGlow intensity={2.6} className="h-full">
          <WindowFrame
            tab="status"
            title="system.status"
            className="fade-up h-full"
            style={{ animationDelay: "0.18s" }}
          >
            <div className="p-5 grid grid-cols-2 gap-3 h-full content-start">
              {profile.stats.map((s, idx) => (
                <div
                  key={s.label}
                  className="group/stat rounded-md border border-border-soft bg-elevated/45 px-3.5 py-3 transition-all duration-200 hover:border-signal-dim hover:bg-elevated/90 hover:-translate-y-0.5 cursor-default"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-[10px] font-mono uppercase tracking-wide text-text-faint group-hover/stat:text-text-dim transition-colors">
                      {s.label}
                    </div>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-transform duration-200 group-hover/stat:scale-125 ${
                        idx === 0 || idx === 3
                          ? "bg-signal/70"
                          : idx === 1
                          ? "bg-amber/70"
                          : "bg-violet/60"
                      }`}
                    />
                  </div>
                  <div className="mt-1.5 font-mono text-lg font-semibold text-text group-hover/stat:text-signal transition-colors">
                    <AnimatedStatValue value={s.value} />
                  </div>
                </div>
              ))}
              <div className="col-span-2 rounded-md border border-border-soft bg-elevated/45 px-3.5 py-3.5 transition-colors hover:border-amber/40">
                <div className="text-[10px] font-mono uppercase tracking-wide text-text-faint mb-2">
                  Currently learning
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profile.status.learning.map((l) => (
                    <span
                      key={l}
                      className="px-2.5 py-0.5 rounded-full border border-amber/30 bg-amber/10 text-amber text-[11px] font-mono transition-all duration-200 hover:bg-amber/20 hover:border-amber/60 hover:-translate-y-0.5 cursor-default"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </div>
              <div className="col-span-2 rounded-md border border-dashed border-border bg-bg/40 px-3.5 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-text-faint">
                <span>Press <kbd className="px-1 py-0.5 rounded border border-border-soft bg-elevated text-text-dim text-[10px]">⌘K</kbd> anywhere</span>
                <span className="text-signal/80 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-signal" />
                  live
                </span>
              </div>
            </div>
          </WindowFrame>
        </TiltGlow>
      </div>
    </section>
  )
}
