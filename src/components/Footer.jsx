export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[11.5px] text-text-faint">
          Built with React + Tailwind. No template, no progress bars.
        </p>
        <div className="flex items-center gap-4">
          <p className="font-mono text-[11.5px] text-text-faint">
            © {new Date().getFullYear()} Mithilesh S P — status:{" "}
            <span className="text-signal">online</span>
          </p>
          <button
            onClick={scrollTop}
            className="font-mono text-[11px] px-2 py-1 rounded border border-border-soft text-text-faint hover:text-signal hover:border-signal-dim transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            ↑ top
          </button>
        </div>
      </div>
    </footer>
  )
}
