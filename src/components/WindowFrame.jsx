export default function WindowFrame({ title, tab, children, className = "", right = null, style }) {
  return (
    <div
      style={style}
      className={`group/win rounded-lg border border-border bg-surface/85 backdrop-blur-sm shadow-[0_0_0_1px_rgba(0,0,0,0.25),0_12px_36px_-18px_rgba(0,0,0,0.7)] overflow-hidden transition-colors duration-300 hover:border-border/90 ${className}`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-border-soft bg-elevated/60">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4B5468] transition-colors duration-300 group-hover/win:bg-[#FF6B6B]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#4B5468] transition-colors duration-300 delay-75 group-hover/win:bg-[#F0A93E]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#4B5468] transition-colors duration-300 delay-150 group-hover/win:bg-[#5EEAD4]/85" />
          </div>
          {tab && (
            <div className="ml-2 flex items-center gap-2 text-[11px] font-mono text-text-dim truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-signal pulse-dot shrink-0" />
              <span className="truncate">{tab}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {title && <div className="text-[11px] font-mono text-text-faint">{title}</div>}
          {right}
        </div>
      </div>
      <div>{children}</div>
    </div>
  )
}
