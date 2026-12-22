import { useEffect } from "react"
import { profile } from "../data/profile"

export default function ResumeModal({ open, onClose, onToast }) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Resume PDF"
    >
      <div className="absolute inset-0 bg-bg/85 backdrop-blur-sm" onClick={onClose} />
      <div className="palette-in relative w-full max-w-4xl h-[88vh] flex flex-col rounded-xl border border-border bg-surface shadow-2xl shadow-black/60 overflow-hidden">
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
              resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-md border border-border text-text-dim hover:text-signal hover:border-signal-dim font-mono text-[11px] transition"
            >
              Open ↗
            </a>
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

        {/* Embedded PDF viewer */}
        <div className="flex-1 bg-bg/60 min-h-0">
          <object
            data={resumeUrl}
            type="application/pdf"
            className="w-full h-full bg-bg"
          >
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="font-mono text-xs uppercase tracking-widest text-amber mb-2">
                Inline PDF unavailable
              </div>
              <p className="text-sm text-text-dim max-w-md leading-relaxed">
                Your browser couldn&apos;t display the PDF inside this window. You can open or download it directly below.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-md border border-signal-dim text-signal font-mono text-xs hover:bg-signal/10 transition"
                >
                  Open PDF ↗
                </a>
                <a
                  href={resumeUrl}
                  download="Mithilesh_SP_Resume.pdf"
                  className="px-4 py-2 rounded-md bg-signal text-bg font-mono text-xs font-semibold hover:brightness-110 transition"
                >
                  Download ↓
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  )
}
