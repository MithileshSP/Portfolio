import { useMemo, useState } from "react"
import Section from "./Section"
import WindowFrame from "./WindowFrame"
import { skills } from "../data/profile"
import { projects } from "../data/projects"

const ICONS = {
  Languages: "◆",
  Frontend: "▣",
  Backend: "▤",
  Database: "▦",
  "DevOps & Deployment": "▧",
  "AI / GenAI": "✦",
}

// Fuzzy match skill label to project stacks so hovering a skill reveals where it's shipped in prod.
function getProjectsForSkill(skill) {
  const norm = skill.toLowerCase().replace(/[^a-z0-9]/g, "")
  return projects.filter((p) =>
    p.stack.some((st) => {
      const sn = st.toLowerCase().replace(/[^a-z0-9]/g, "")
      return sn === norm || sn.includes(norm) || norm.includes(sn)
    })
  )
}

export default function Skills() {
  const groups = Object.keys(skills)
  const [open, setOpen] = useState(Object.fromEntries(groups.map((g) => [g, true])))
  const [hoveredSkill, setHoveredSkill] = useState(null)

  const allOpen = groups.every((g) => open[g])
  const toggleAll = () => {
    const next = !allOpen
    setOpen(Object.fromEntries(groups.map((g) => [g, next])))
  }

  const skillProjectMap = useMemo(() => {
    const map = {}
    groups.forEach((g) => {
      skills[g].forEach((s) => {
        map[s] = getProjectsForSkill(s)
      })
    })
    return map
  }, [groups])

  const activeProjects = hoveredSkill ? skillProjectMap[hoveredSkill] || [] : []

  return (
    <Section
      id="skills"
      index="02"
      label="Skills"
      title="Explorer view."
      subtitle="Hover any technology to see where it's used in shipped projects."
    >
      <WindowFrame
        tab="explorer"
        right={
          <button
            onClick={toggleAll}
            className="font-mono text-[10.5px] px-2 py-0.5 rounded border border-border-soft text-text-faint hover:text-signal hover:border-signal-dim transition-colors cursor-pointer"
          >
            {allOpen ? "collapse all" : "expand all"}
          </button>
        }
      >
        <div className="p-3 font-mono text-[13.5px]">
          {groups.map((g) => (
            <div key={g} className="mb-1">
              <button
                onClick={() => setOpen((o) => ({ ...o, [g]: !o[g] }))}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-md hover:bg-elevated/80 text-left text-text-dim transition-colors cursor-pointer group/dir"
              >
                <span
                  className={`text-text-faint transition-transform duration-200 ${
                    open[g] ? "rotate-90 text-signal" : ""
                  }`}
                >
                  ›
                </span>
                <span className="text-signal transition-transform duration-200 group-hover/dir:scale-110">
                  {ICONS[g] || "▪"}
                </span>
                <span className="font-semibold text-text group-hover/dir:text-signal transition-colors">
                  {g}
                </span>
                <span className="ml-auto px-1.5 py-0.5 rounded bg-bg/60 border border-border-soft text-[10px] text-text-faint tabular-nums">
                  {skills[g].length}
                </span>
              </button>
              <div className="accordion-body" data-open={open[g]}>
                <div className="accordion-inner">
                  <div className="ml-7 pl-3 border-l border-border-soft flex flex-wrap gap-1.5 py-2">
                    {skills[g].map((s) => {
                      const usedIn = skillProjectMap[s] || []
                      const isActive = hoveredSkill === s
                      return (
                        <span
                          key={s}
                          onMouseEnter={() => setHoveredSkill(s)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[12.5px] transition-all duration-150 cursor-default ${
                            isActive
                              ? "border-signal bg-signal/10 text-signal -translate-y-0.5 shadow-[0_6px_16px_-8px_rgba(94,234,212,0.6)]"
                              : usedIn.length > 0
                              ? "border-border bg-elevated/70 text-text hover:border-signal-dim"
                              : "border-border-soft bg-elevated/40 text-text-dim hover:border-border"
                          }`}
                        >
                          {usedIn.length > 0 && (
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isActive ? "bg-signal" : "bg-signal/50"
                              }`}
                            />
                          )}
                          <span>{s}</span>
                        </span>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive status bar reflecting hovered skill */}
        <div className="px-4 py-2 border-t border-border-soft bg-elevated/40 font-mono text-[11px] flex items-center justify-between gap-3 min-h-[34px]">
          {hoveredSkill ? (
            <div className="flex items-center gap-2 truncate">
              <span className="text-signal">{hoveredSkill}</span>
              <span className="text-text-faint">→</span>
              {activeProjects.length > 0 ? (
                <span className="text-text-dim truncate">
                  used in {activeProjects.map((p) => p.name).join(" · ")}
                </span>
              ) : (
                <span className="text-text-faint">core toolkit / coursework</span>
              )}
            </div>
          ) : (
            <span className="text-text-faint">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-signal/60 mr-2 align-middle" />
              Dot indicates production/deployed project usage
            </span>
          )}
          <span className="text-text-faint shrink-0 hidden sm:inline">
            {groups.length} groups · {Object.values(skills).flat().length} skills
          </span>
        </div>
      </WindowFrame>
    </Section>
  )
}
