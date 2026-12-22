import { useCallback, useEffect, useRef, useState } from "react"
import ResumeModal from "./ResumeModal"
import { UIContext } from "../hooks/useUI"

export default function UIProvider({ children }) {
  const [resumeOpen, setResumeOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState(null)
  const timerRef = useRef(null)

  const toast = useCallback((message) => {
    setToastMsg(message)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setToastMsg(null), 2400)
  }, [])

  const openResume = useCallback(() => setResumeOpen(true), [])
  const closeResume = useCallback(() => setResumeOpen(false), [])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <UIContext.Provider value={{ toast, openResume, closeResume }}>
      <div className="min-h-screen flex flex-col">{children}</div>
      <ResumeModal open={resumeOpen} onClose={closeResume} onToast={toast} />
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="toast-in fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-md border border-signal-dim bg-elevated/95 backdrop-blur-md px-3.5 py-2 shadow-xl shadow-black/40 font-mono text-xs text-text"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-signal" />
          <span>{toastMsg}</span>
        </div>
      )}
    </UIContext.Provider>
  )
}
