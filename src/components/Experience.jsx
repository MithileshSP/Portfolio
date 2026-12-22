import { useState } from "react"
import Section from "./Section"
import { experience } from "../data/profile"

const TAG_STYLE = {
  milestone: "text-violet border-violet/30 bg-violet/5",
  shipped: "text-signal border-signal-dim bg-signal/5",
  deploy: "text-amber border-amber/30 bg-amber/5",
  scale: "text-signal border-signal-dim bg-signal/10",
  focus: "text-amber border-amber/30 bg-amber/5",
}

export default function Experience() {
  const [hovered, setHovered] = useState(null)

  return (
    <Section id="experience" index="04" label="Experience" title="Timeline.">
      <div className="relative pl-7 md:pl-9">
        <div className="absolute left-[8px] md:left-[10px] top-2 bottom-2 w-px bg-border" />
        {/* Animated glowing spine highlight up to hovered node */}
        <div
          className="absolute left-[8px] md:left-[10px] top-2 w-px bg-gradient-to-b from-signal via-signal to-transparent transition-all duration-300"
          style={{
            height: hovered !== null ? `${((hovered + 0.5) / experience.length) * 100}%` : "0%",
            opacity: hovered !== null ? 1 : 0,
          }}
        />
        <div className="space-y-4">
          {experience.map((e, i) => {
            const isActive = hovered === i
            return (
              <div
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="relative group"
              >
                <span
                  className={`absolute -left-7 md:-left-9 top-5 w-4 h-4 rounded-full bg-bg border-2 transition-all duration-200 flex items-center justify-center ${
                    isActive
                      ? "border-signal scale-125 shadow-[0_0_12px_rgba(94,234,212,0.7)]"
                      : "border-signal/60"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-signal transition-transform duration-200 ${
                      isActive ? "scale-100" : "scale-0"
                    }`}
                  />
                </span>
                <div className="rounded-lg border border-border-soft bg-surface/65 p-4 md:p-5 transition-all duration-200 group-hover:border-signal-dim group-hover:bg-elevated/60 group-hover:translate-x-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-mono text-xs text-signal">{e.year}</div>
                    {e.tag && (
                      <span
                        className={`px-2 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-wide ${
                          TAG_STYLE[e.tag] || "text-text-faint border-border-soft"
                        }`}
                      >
                        {e.tag}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-text font-semibold group-hover:text-signal transition-colors">
                    {e.title}
                  </div>
                  <div className="mt-1 text-text-dim text-[14px] max-w-2xl leading-relaxed">
                    {e.detail}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
