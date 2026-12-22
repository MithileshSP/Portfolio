import Section from "./Section"
import WindowFrame from "./WindowFrame"
import TiltGlow from "./TiltGlow"
import Magnetic from "./Magnetic"
import { useUI } from "../hooks/useUI"
import { profile } from "../data/profile"

const ROWS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, copy: profile.email },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}`, copy: profile.phone },
  { label: "LinkedIn", value: "/in/mithileshsp", href: profile.links.linkedin },
  { label: "GitHub", value: "/MithileshSP", href: profile.links.github },
  { label: "LeetCode", value: "/u/Mithil1324", href: profile.links.leetcode },
]

export default function Contact() {
  const { toast, openResume } = useUI()

  const copyValue = async (e, value, label) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(value)
      toast(`${label} copied to clipboard`)
    } catch {
      toast(value)
    }
  }

  return (
    <Section id="contact" index="06" label="Contact" title="Let's talk.">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-6 items-stretch">
        <WindowFrame tab="contact.sh" className="h-full">
          <div className="p-6">
            <p className="text-text-dim text-[14.5px] max-w-md leading-relaxed">
              Open to Software Engineering internships across full-stack and GenAI. If you&apos;re
              hiring, or just want to talk architecture, reach out.
            </p>
            <div className="mt-5 space-y-1">
              {ROWS.map((r) => (
                <a
                  key={r.label}
                  href={r.href}
                  target={r.href.startsWith("http") ? "_blank" : undefined}
                  rel={r.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-md border border-transparent hover:border-border-soft hover:bg-elevated/80 transition-all group"
                >
                  <span className="font-mono text-xs text-text-faint uppercase tracking-wide group-hover:text-text-dim transition-colors shrink-0">
                    {r.label}
                  </span>
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[13px] text-text-dim group-hover:text-signal transition-colors truncate">
                      {r.value}
                    </span>
                    {r.copy ? (
                      <button
                        type="button"
                        onClick={(e) => copyValue(e, r.copy, r.label)}
                        title={`Copy ${r.label}`}
                        className="px-1.5 py-0.5 rounded border border-border-soft bg-bg/60 font-mono text-[10px] text-text-faint hover:text-signal hover:border-signal-dim transition-colors cursor-pointer shrink-0"
                      >
                        copy
                      </button>
                    ) : (
                      <span className="text-text-faint group-hover:text-signal transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0">
                        ↗
                      </span>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </WindowFrame>

        <TiltGlow intensity={3.5} className="h-full">
          <WindowFrame tab="resume.pdf" title="ready" className="h-full">
            <div className="p-6 flex flex-col h-full">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-xs text-signal uppercase tracking-wide mb-1.5">
                    Recruiter?
                  </div>
                  <p className="text-text-dim text-[13.5px] leading-relaxed">
                    Everything you need in one place — resume, project write-ups, skills, and
                    availability.
                  </p>
                </div>

                {/* Tactile miniature resume document preview that fans out on hover */}
                <button
                  type="button"
                  onClick={openResume}
                  title="Open Resume Quick Preview"
                  className="group/doc relative shrink-0 w-16 h-20 cursor-pointer focus:outline-none"
                >
                  <span className="absolute inset-0 rounded border border-border-soft bg-bg/90 transition-transform duration-300 group-hover/doc:-rotate-6 group-hover/doc:-translate-x-1" />
                  <span className="relative flex flex-col gap-1.5 p-2 w-full h-full rounded border border-signal-dim/70 bg-elevated transition-transform duration-300 group-hover/doc:rotate-2 group-hover/doc:-translate-y-1 shadow-lg">
                    <span className="w-6 h-1 rounded-full bg-signal" />
                    <span className="w-full h-0.5 rounded-full bg-text-faint/60" />
                    <span className="w-9 h-0.5 rounded-full bg-text-faint/40" />
                    <span className="mt-1 w-full h-0.5 rounded-full bg-border" />
                    <span className="w-8 h-0.5 rounded-full bg-border" />
                    <span className="mt-auto text-[7px] font-mono text-signal self-end">PDF</span>
                  </span>
                </button>
              </div>

              <div className="mt-auto pt-6 space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Magnetic strength={0.22} className="flex-1">
                    <button
                      type="button"
                      onClick={openResume}
                      className="btn-sheen w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-signal text-bg text-[13px] font-mono font-semibold hover:brightness-110 transition cursor-pointer"
                    >
                      <span>Preview Resume</span>
                      <span className="text-xs">↗</span>
                    </button>
                  </Magnetic>
                  <Magnetic strength={0.22} className="sm:flex-none">
                    <a
                      href={profile.links.resume}
                      download="Mithilesh_SP_Resume.pdf"
                      onClick={() => toast("Downloading resume.pdf")}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-border text-text-dim text-[13px] font-mono hover:border-signal-dim hover:text-signal transition"
                    >
                      <span>PDF</span>
                      <span>↓</span>
                    </a>
                  </Magnetic>
                </div>

                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-center font-mono text-[11px] text-text-faint hover:text-signal transition-colors"
                >
                  Open raw file in new tab ↗
                </a>
              </div>
            </div>
          </WindowFrame>
        </TiltGlow>
      </div>
    </Section>
  )
}
