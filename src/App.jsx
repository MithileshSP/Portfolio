import { useEffect, useState } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import Nav from "./components/Nav"
import Footer from "./components/Footer"
import CommandPalette from "./components/CommandPalette"
import UIProvider from "./components/UIProvider"
import Home from "./pages/Home"
import ProjectDetail from "./pages/ProjectDetail"

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPaletteOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0)
    } else {
      const id = location.hash.slice(1)
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      }, 60)
    }
  }, [location.pathname, location.hash])

  return (
    <UIProvider>
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
        </Routes>
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </UIProvider>
  )
}
