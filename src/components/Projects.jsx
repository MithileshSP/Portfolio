import { Link } from "react-router-dom"
import Section from "./Section"
import WindowFrame from "./WindowFrame"
import TiltGlow from "./TiltGlow"
import { projects } from "../data/projects"

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      title="Systems, not screenshots."
      subtitle="Each project opens into its own page: problem, architecture, decisions, and what shipped."
    >
      <div className="grid gap-6">
        {projects.map((p) => (
          <Link key={p.slug} to={`/project/${p.slug}`} className="group block">
            <TiltGlow intensity={3.2}>
              <WindowFrame
                tab={`${p.slug}.md`}
                right={
                  <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10.5px]">
                    <span
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        window.open(p.links.github, "_blank", "noopener,noreferrer")
                      }}
                      className="px-2 py-0.5 rounded border border-border-soft text-text-faint hover:text-text hover:border-signal-dim transition-colors cursor-pointer"
                    >
                      git ↗
                    </span>
                    <span
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        window.open(p.links.demo, "_blank", "noopener,noreferrer")
                      }}
                      className="px-2 py-0.5 rounded border border-signal-dim/50 text-signal/85 hover:text-signal hover:bg-signal/10 transition-colors cursor-pointer"
                    >
                      live ↗
                    </span>
                  </div>
                }
                className="transition-colors group-hover:border-signal-dim"
              >
                <div className="p-6 md:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wide text-amber">
                        {p.kind}
                      </div>
                      <h3 className="mt-1 text-xl font-bold text-text group-hover:text-signal transition-colors">
                        {p.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-signal-dim bg-signal/5 text-signal text-[11px] font-mono shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-signal pulse-dot" />
                      {p.status}
                    </span>
                  </div>

                  <p className="mt-3 text-text-dim text-[14.5px] max-w-2xl leading-relaxed">
                    {p.oneLiner}
                  </p>

                  {/* Mini inline architecture flow that lights up sequentially on card hover */}
                  <div className="mt-5 flex items-center gap-1.5 overflow-x-auto pb-1 font-mono text-[10.5px]">
                    {p.architecture.nodes.slice(0, 5).map((node, i, arr) => (
                      <div key={node.id} className="flex items-center gap-1.5 shrink-0">
                        <span
                          className="px-2 py-1 rounded border border-border-soft bg-bg/60 text-text-dim transition-all duration-300 group-hover:border-signal-dim/80 group-hover:text-text"
                          style={{ transitionDelay: `${i * 55}ms` }}
                        >
                          {node.label}
                        </span>
                        {i < arr.length - 1 && (
                          <span
                            className="text-text-faint transition-colors duration-300 group-hover:text-signal"
                            style={{ transitionDelay: `${i * 55 + 25}ms` }}
                          >
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                    {p.metrics.slice(0, 4).map((m) => (
                      <div
                        key={m.label}
                        className="font-mono rounded-md border border-border-soft bg-elevated/40 px-3 py-2 transition-colors group-hover:border-border"
                      >
                        <div className="text-base font-semibold text-text tabular-nums group-hover:text-signal transition-colors">
                          {m.value}
                        </div>
                        <div className="text-[10px] uppercase tracking-wide text-text-faint">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded border border-border-soft bg-bg/30 text-[11px] font-mono text-text-dim transition-colors group-hover:border-border group-hover:text-text"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-border-soft/70 flex items-center justify-between text-[13px] font-mono">
                    <span className="text-signal flex items-center gap-1.5">
                      <span>View architecture &amp; write-up</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1.5">
                        →
                      </span>
                    </span>
                    <span className="text-[11px] text-text-faint opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      open case study
                    </span>
                  </div>
                </div>
              </WindowFrame>
            </TiltGlow>
          </Link>
        ))}
      </div>
    </Section>
  )
}
