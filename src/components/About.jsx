import { useState } from "react"
import Section from "./Section"
import WindowFrame from "./WindowFrame"
import { useUI } from "../hooks/useUI"
import { profile } from "../data/profile"

const ROWS = [
  ["Name", profile.name],
  ["Role", profile.role],
  ["Current Goal", "Software Engineering Internship"],
  ["Education", `${profile.education.degree}, ${profile.education.school} (${profile.education.period})`],
  ["CGPA", profile.education.cgpa],
  ["Interested In", "Backend · Distributed Systems · GenAI · Cybersecurity"],
  ["Currently Learning", profile.status.learning.join(" · ")],
]

const JSON_OBJ = {
  name: profile.name,
  role: profile.role,
  goal: "Software Engineering Internship",
  education: {
    degree: profile.education.degree,
    school: profile.education.school,
    period: profile.education.period,
    cgpa: profile.education.cgpa,
  },
  interests: ["Backend", "Distributed Systems", "GenAI", "Cybersecurity"],
  learning: profile.status.learning,
  availability: profile.status.availability,
}

export default function About() {
  const [view, setView] = useState("table")
  const { toast } = useUI()

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(JSON_OBJ, null, 2))
      toast("about.json copied to clipboard")
    } catch {
      toast("Copy unavailable in this browser")
    }
  }

  return (
    <Section id="about" index="01" label="About" title="Profile, not a paragraph.">
      <WindowFrame
        tab="about.json"
        right={
          <div className="flex items-center gap-1.5 font-mono text-[10.5px]">
            <div className="flex rounded border border-border-soft bg-bg/60 p-0.5">
              <button
                onClick={() => setView("table")}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  view === "table" ? "bg-elevated text-signal" : "text-text-faint hover:text-text-dim"
                }`}
              >
                table
              </button>
              <button
                onClick={() => setView("json")}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  view === "json" ? "bg-elevated text-signal" : "text-text-faint hover:text-text-dim"
                }`}
              >
                json
              </button>
            </div>
            <button
              onClick={copyJson}
              className="px-2 py-1 rounded border border-border-soft text-text-faint hover:text-signal hover:border-signal-dim transition-colors cursor-pointer"
              title="Copy JSON"
            >
              copy
            </button>
          </div>
        }
      >
        {view === "table" ? (
          <dl className="divide-y divide-border-soft">
            {ROWS.map(([k, v]) => (
              <div
                key={k}
                className="group/row relative grid sm:grid-cols-[220px_1fr] gap-1.5 sm:gap-4 px-5 py-3.5 transition-colors duration-200 hover:bg-elevated/55"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-0.5 bg-signal scale-y-0 group-hover/row:scale-y-100 transition-transform duration-200 origin-center"
                />
                <dt className="font-mono text-xs text-text-faint uppercase tracking-wide pt-0.5 group-hover/row:text-signal transition-colors">
                  {k}
                </dt>
                <dd className="text-text text-[14.5px] flex items-center justify-between gap-2">
                  <span>{v}</span>
                  <span className="hidden sm:inline font-mono text-[10px] text-text-faint opacity-0 -translate-x-1 group-hover/row:opacity-100 group-hover/row:translate-x-0 transition-all duration-200">
                    ←
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <pre className="p-5 font-mono text-[12.5px] leading-relaxed overflow-x-auto text-text-dim bg-bg/40">
            <code>
              {"{\n"}
              {Object.entries(JSON_OBJ).map(([k, v], idx, arr) => (
                <span key={k} className="block px-2 -mx-2 rounded hover:bg-elevated/50 transition-colors">
                  {"  "}
                  <span className="text-signal">&quot;{k}&quot;</span>
                  <span className="text-text-faint">: </span>
                  {typeof v === "string" ? (
                    <span className="text-amber">&quot;{v}&quot;</span>
                  ) : Array.isArray(v) ? (
                    <span className="text-violet">[{v.map((x) => `"${x}"`).join(", ")}]</span>
                  ) : (
                    <span className="text-text">{JSON.stringify(v)}</span>
                  )}
                  {idx < arr.length - 1 ? "," : ""}
                </span>
              ))}
              {"}"}
            </code>
          </pre>
        )}
      </WindowFrame>
    </Section>
  )
}
