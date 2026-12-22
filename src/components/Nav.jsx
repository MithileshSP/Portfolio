import { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useUI } from "../hooks/useUI"

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "lab", label: "Lab" },
  { id: "contact", label: "Contact" },
]

export default function Nav({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { openResume } = useUI()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      const docH = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Scroll-spy active section highlight on Home
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveId("")
      return
    }
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (!els.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [location.pathname])

  const goHome = (e) => {
    setMenuOpen(false)
    if (location.pathname !== "/") return
    e.preventDefault()
    setActiveId("")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const goSection = (id) => {
    setMenuOpen(false)
    if (location.pathname !== "/") {
      navigate(`/#${id}`)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "bg-bg/85 backdrop-blur-md border-border shadow-[0_8px_24px_-18px_rgba(0,0,0,0.85)]"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={goHome}
          className="font-mono text-sm text-text font-semibold tracking-tight flex items-center gap-2 group shrink-0"
        >
          <span className="text-signal transition-transform duration-200 group-hover:-translate-x-0.5">
            ~/
          </span>
          <span className="group-hover:text-signal transition-colors">mithilesh</span>
          <span className="w-1.5 h-1.5 rounded-full bg-signal pulse-dot" />
        </Link>

        <div className="hidden md:flex items-center gap-0.5 rounded-lg border border-border-soft/80 bg-surface/60 p-1">
          {LINKS.map((l) => {
            const isActive = activeId === l.id
            return (
              <button
                key={l.id}
                onClick={() => goSection(l.id)}
                className={`relative px-3 py-1 text-[12.5px] font-mono rounded-md transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-signal bg-elevated shadow-inner"
                    : "text-text-dim hover:text-text hover:bg-elevated/60"
                }`}
              >
                {l.label}
                {isActive && (
                  <span className="absolute left-1/2 -bottom-px -translate-x-1/2 w-4 h-px bg-signal rounded-full" />
                )}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={openResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-signal-dim/70 bg-signal/5 text-signal text-[12px] font-mono hover:bg-signal/15 hover:border-signal transition-colors cursor-pointer"
          >
            <span>Resume</span>
            <span className="text-[10px] opacity-80">↗</span>
          </button>

          <button
            onClick={onOpenPalette}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-md border border-border bg-surface text-text-dim text-[12px] font-mono hover:border-signal-dim hover:text-text transition-colors cursor-pointer"
            aria-label="Open command palette"
          >
            <span className="hidden sm:inline">Search</span>
            <kbd className="px-1.5 py-0.5 rounded border border-border-soft bg-elevated text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden px-2.5 py-1.5 rounded-md border border-border bg-surface text-text-dim hover:text-signal hover:border-signal-dim font-mono text-xs transition-colors cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "≡"}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-border-soft bg-surface/95 backdrop-blur-md px-5 py-3 space-y-1 palette-in">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => goSection(l.id)}
              className={`w-full text-left px-3 py-2 rounded-md font-mono text-sm transition-colors cursor-pointer ${
                activeId === l.id
                  ? "bg-elevated text-signal"
                  : "text-text-dim hover:bg-elevated/60 hover:text-text"
              }`}
            >
              <span className="text-text-faint mr-2">$</span>
              {l.label.toLowerCase()}
            </button>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false)
              openResume()
            }}
            className="w-full text-left px-3 py-2 rounded-md font-mono text-sm text-signal bg-signal/5 border border-signal-dim/50 mt-2 cursor-pointer"
          >
            ↗ Open resume preview
          </button>
        </div>
      )}

      {/* Scroll progress indicator */}
      <div className="h-[1.5px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-signal-dim via-signal to-violet transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  )
}
