// Static wrapper kept for compatibility — no mouse-follow tilt or spotlight glow.
export default function TiltGlow({ children, className = "" }) {
  return <div className={className}>{children}</div>
}
