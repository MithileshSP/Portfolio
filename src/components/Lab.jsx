import { useState } from "react"
import Section from "./Section"
import { lab } from "../data/profile"

const TAG_COLORS = {
  Concurrency: "text-signal border-signal-dim bg-signal/5",
  DevOps: "text-amber border-amber/30 bg-amber/5",
  Java: "text-violet border-violet/30 bg-violet/5",
  Infra: "text-amber border-amber/30 bg-amber/5",
  GenAI: "text-violet border-violet/30 bg-violet/5",
  Security: "text-danger border-danger/30 bg-danger/5",
}

const TOP_BAR = {
  Concurrency: "bg-signal",
  DevOps: "bg-amber",
  Java: "bg-violet",
  Infra: "bg-amber",
  GenAI: "bg-violet",
  Security: "bg-danger",
}

export default function Lab() {
  const tags = ["All", ...Array.from(new Set(lab.map((item) => item.tag)))]
  const [selected, setSelected] = useState("All")

  const filtered = selected === "All" ? lab : lab.filter((item) => item.tag === selected)

  return (
    <Section
      id="lab"
      index="05"
      label="Lab"
      title="Currently experimenting with."
      subtitle="What's on the workbench this month — updated as it changes, not a static list of buzzwords."
    >
      {/* Interactive filter pills */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        {tags.map((t) => {
          const active = selected === t
          return (
            <button
              key={t}
              onClick={() => setSelected(t)}
              className={`px-3 py-1 rounded-full font-mono text-[11px] border transition-all duration-150 cursor-pointer ${
                active
                  ? "border-signal bg-signal/15 text-signal"
                  : "border-border-soft bg-surface/60 text-text-dim hover:border-border hover:text-text"
              }`}
            >
              {t}
            </button>
          )
        })}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <div
            key={item.title}
            className="group relative rounded-lg border border-border bg-surface/75 p-4 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-signal-dim/80 hover:bg-elevated/50 hover:shadow-[0_14px_30px_-16px_rgba(0,0,0,0.8)]"
          >
            {/* Expanding accent bar along top edge on hover */}
            <span
              aria-hidden="true"
              className={`absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${
                TOP_BAR[item.tag] || "bg-signal"
              }`}
            />
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-mono uppercase tracking-wide ${
                  TAG_COLORS[item.tag] || "text-text-dim border-border"
                }`}
              >
                {item.tag}
              </span>
              {item.status && (
                <span className="font-mono text-[10px] text-text-faint flex items-center gap-1">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      item.status === "Active" ? "bg-signal pulse-dot" : "bg-text-faint"
                    }`}
                  />
                  {item.status}
                </span>
              )}
            </div>
            <h3 className="mt-3 text-[14.5px] font-semibold text-text group-hover:text-signal transition-colors">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[13px] text-text-dim leading-relaxed">{item.note}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
