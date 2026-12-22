import { useParams, Link, Navigate } from "react-router-dom"
import { getProject, projects } from "../data/projects"
import WindowFrame from "../components/WindowFrame"
import ArchitectureDiagram from "../components/ArchitectureDiagram"

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) return <Navigate to="/" replace />

  const others = projects.filter((p) => p.slug !== slug)

  return (
    <div className="max-w-4xl mx-auto px-5 py-12 md:py-16 fade-up">
      <Link
        to="/#projects"
        className="font-mono text-xs text-text-dim hover:text-signal transition-colors inline-flex items-center gap-1.5 group"
      >
        <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
        <span>All projects</span>
      </Link>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wide text-amber">
            {project.kind}
          </div>
          <h1 className="mt-1 text-2xl md:text-4xl font-extrabold tracking-tight text-text">
            {project.name}
          </h1>
          <p className="mt-3 text-text-dim max-w-xl leading-relaxed">{project.oneLiner}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-signal-dim bg-signal/5 text-signal text-xs font-mono shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-signal pulse-dot" />
          {project.status}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
        {project.metrics.map((m) => (
          <div
            key={m.label}
            className="font-mono rounded-md border border-border-soft bg-elevated/50 px-3.5 py-2.5 transition-all hover:border-signal-dim hover:-translate-y-0.5 cursor-default"
          >
            <div className="text-base font-semibold text-text tabular-nums">{m.value}</div>
            <div className="text-[10px] uppercase tracking-wide text-text-faint">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={project.links.github}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-md border border-border text-text-dim text-[13px] font-mono hover:border-signal-dim hover:text-text transition inline-flex items-center gap-1.5 group"
        >
          <span>GitHub</span>
          <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
        <a
          href={project.links.demo}
          target="_blank"
          rel="noreferrer"
          className="btn-sheen px-4 py-2 rounded-md bg-signal text-bg text-[13px] font-mono font-semibold hover:brightness-110 transition inline-flex items-center gap-1.5"
        >
          <span>Live Demo</span>
          <span>↗</span>
        </a>
      </div>

      <section className="mt-12">
        <h2 className="font-mono text-xs uppercase tracking-widest text-signal mb-3">Problem</h2>
        <p className="text-text-dim leading-relaxed">{project.problem}</p>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-signal mb-3">
          Architecture
        </h2>
        <WindowFrame tab="architecture.svg" title="interactive">
          <div className="p-6">
            <ArchitectureDiagram {...project.architecture} />
          </div>
        </WindowFrame>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-signal mb-3">
          Approach &amp; Design Decisions
        </h2>
        <ul className="space-y-2.5">
          {project.approach.map((a, i) => (
            <li
              key={i}
              className="flex gap-3 p-3 rounded-md border border-transparent hover:border-border-soft hover:bg-surface/60 text-text-dim leading-relaxed transition-colors group"
            >
              <span className="font-mono text-signal/80 group-hover:text-signal shrink-0 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="group-hover:text-text transition-colors">{a}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-signal mb-3">
          Challenges
        </h2>
        <ul className="space-y-2.5">
          {project.challenges.map((c, i) => (
            <li
              key={i}
              className="flex gap-3 p-3 rounded-md border border-border-soft/70 bg-surface/40 hover:border-amber/40 text-text-dim leading-relaxed transition-colors"
            >
              <span className="text-amber shrink-0">▲</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-signal mb-3">
          What I Learned
        </h2>
        <blockquote className="pl-4 border-l-2 border-signal/70 text-text-dim leading-relaxed">
          {project.learned}
        </blockquote>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-signal mb-3">
          Tech Stack
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="px-2.5 py-1 rounded-md border border-border bg-elevated/60 text-text-dim text-[12.5px] font-mono hover:border-signal-dim hover:text-signal transition-colors cursor-default"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {others.length > 0 && (
        <section className="mt-16 border-t border-border-soft pt-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-text-faint mb-4">
            Next project
          </h2>
          {others.map((p) => (
            <Link
              key={p.slug}
              to={`/project/${p.slug}`}
              className="group block rounded-lg border border-border-soft bg-surface/60 p-5 hover:border-signal-dim hover:bg-elevated/60 transition-all"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-wide text-amber">
                {p.kind}
              </div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="text-text font-semibold group-hover:text-signal transition-colors">
                  {p.name}
                </span>
                <span className="font-mono text-signal transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  )
}
