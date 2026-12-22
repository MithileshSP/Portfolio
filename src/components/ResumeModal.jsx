import { useEffect, useState } from "react"
import { profile, skills, experience } from "../data/profile"
import { projects } from "../data/projects"

export default function ResumeModal({ open, onClose, onToast }) {
  const [tab, setTab] = useState("summary")
  const resumeUrl = profile.links.resume

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      onToast?.("Email copied to clipboard")
    } catch {
      onToast?.(profile.email)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
    >
      <div className="absolute inset-0 bg-bg/85 backdrop-blur-sm" onClick={onClose} />
      <div className="palette-in relative w-full max-w-4xl max-h-[88vh] flex flex-col rounded-xl border border-border bg-surface shadow-2xl shadow-black/60 overflow-hidden">
        {/* Window chrome header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-border-soft bg-elevated/80">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <button
                onClick={onClose}
                title="Close"
                className="w-2.5 h-2.5 rounded-full bg-[#FF6B6B]/80 hover:bg-[#FF6B6B] transition-colors cursor-pointer"
              />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F0A93E]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#5EEAD4]/70" />
            </div>
            <span className="font-mono text-xs text-text-dim flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-signal pulse-dot" />
              resume.pdf — preview
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-md border border-border bg-bg/60 p-0.5 font-mono text-[11px]">
              <button
                onClick={() => setTab("summary")}
                className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                  tab === "summary"
                    ? "bg-elevated text-signal border border-border-soft"
                    : "text-text-dim hover:text-text"
                }`}
              >
                Snapshot
              </button>
              <button
                onClick={() => setTab("pdf")}
                className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                  tab === "pdf"
                    ? "bg-elevated text-signal border border-border-soft"
                    : "text-text-dim hover:text-text"
                }`}
              >
                PDF View
              </button>
            </div>
            <a
              href={resumeUrl}
              download="Mithilesh_SP_Resume.pdf"
              onClick={() => onToast?.("Downloading resume.pdf")}
              className="px-3 py-1.5 rounded-md bg-signal text-bg font-mono text-[11px] font-semibold hover:brightness-110 transition btn-sheen"
            >
              Download ↓
            </a>
            <button
              onClick={onClose}
              className="px-2 py-1 rounded-md border border-border text-text-dim hover:text-text hover:border-signal-dim font-mono text-xs transition cursor-pointer"
              aria-label="Close resume preview"
            >
              esc
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {tab === "summary" ? (
            <div className="p-6 sm:p-8 space-y-7 max-w-3xl mx-auto">
              {/* Top header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-soft pb-5">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text">
                    {profile.name}
                  </h2>
                  <p className="mt-1 font-mono text-xs sm:text-sm text-signal">
                    {profile.role} · {profile.focus}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-[11px] text-text-dim">
                  <button
                    onClick={copyEmail}
                    className="px-2.5 py-1 rounded border border-border-soft bg-elevated/50 hover:border-signal-dim hover:text-signal transition cursor-pointer"
                  >
                    {profile.email}
                  </button>
                  <span className="px-2.5 py-1 rounded border border-border-soft bg-elevated/50">
                    {profile.phone}
                  </span>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-signal mb-2">
                  Summary
                </h3>
                <p className="text-sm text-text-dim leading-relaxed">{profile.summary}</p>
              </div>

              {/* Education */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-signal mb-2">
                  Education
                </h3>
                <div className="rounded-lg border border-border-soft bg-elevated/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-text text-sm">{profile.education.school}</div>
                    <div className="text-xs text-text-dim mt-0.5">{profile.education.degree}</div>
                  </div>
                  <div className="font-mono text-xs sm:text-right">
                    <div className="text-text">{profile.education.period}</div>
                    <div className="text-amber mt-0.5">CGPA: {profile.education.cgpa}</div>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-signal mb-3">
                  Key Projects
                </h3>
                <div className="space-y-3">
                  {projects.map((p) => (
                    <div
                      key={p.slug}
                      className="rounded-lg border border-border-soft bg-elevated/40 p-4 hover:border-signal-dim/70 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-semibold text-text text-sm">{p.name}</div>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-signal-dim text-signal">
                          {p.status}
                        </span>
                      </div>
                      <p className="text-xs text-text-dim mt-1.5 leading-relaxed">{p.oneLiner}</p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {p.stack.map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded bg-bg/70 border border-border-soft font-mono text-[10px] text-text-dim"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-signal mb-3">
                  Technical Skills
                </h3>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {Object.entries(skills).map(([group, list]) => (
                    <div
                      key={group}
                      className="rounded-md border border-border-soft bg-elevated/35 px-3.5 py-2.5"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wide text-text-faint">
                        {group}
                      </div>
                      <div className="text-xs text-text-dim mt-1">{list.join(" · ")}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline highlights */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-signal mb-3">
                  Timeline
                </h3>
                <div className="space-y-2">
                  {experience.map((e, i) => (
                    <div key={i} className="flex gap-3 text-xs">
                      <span className="font-mono text-signal shrink-0 w-24">{e.year}</span>
                      <div>
                        <span className="text-text font-medium">{e.title}</span>
                        <span className="text-text-dim"> — {e.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col h-[68vh] bg-bg/60">
              <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-border-soft font-mono text-[11px] text-text-faint">
                <span className="truncate">Source: {resumeUrl}</span>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-signal hover:underline shrink-0"
                >
                  Open in new tab ↗
                </a>
              </div>
              <object
                data={resumeUrl}
                type="application/pdf"
                className="w-full flex-1 bg-bg"
              >
                <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                  <div className="font-mono text-xs uppercase tracking-widest text-amber mb-2">
                    PDF not embedded
                  </div>
                  <p className="text-sm text-text-dim max-w-md leading-relaxed">
                    Your browser couldn&apos;t preview the PDF inline (or <code className="text-signal">public/resume.pdf</code> hasn&apos;t been uploaded yet).
                    Switch to <button onClick={() => setTab("summary")} className="text-signal underline cursor-pointer">Snapshot</button> to view the interactive resume, or open the file directly.
                  </p>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 px-4 py-2 rounded-md border border-signal-dim text-signal font-mono text-xs hover:bg-signal/10 transition"
                  >
                    Open resume.pdf ↗
                  </a>
                </div>
              </object>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
