// Static wrapper kept for compatibility — no mouse-follow movement on hover.
export default function Magnetic({ children, className = "" }) {
  return <span className={`inline-block ${className}`}>{children}</span>
}
