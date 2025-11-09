"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface SidebarProps {
  currentPage: string
  onPageChange: (page: string) => void
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const router = useRouter()

  const menuItems = [
    { id: "overview", label: "Overview",},
    { id: "skills", label: "Skills"},
    { id: "roadmaps", label: "Roadmaps"},
    { id: "generate-roadmap", label: "Generate Roadmap"},
    { id: "leaderboard", label: "Leaderboard"},
    { id: "courses", label: "Courses"},
    { id: "challenges", label: "Challenges"},
    { id: "community", label: "Community"},
    { id: "profile", label: "Profile"},
  ]

  const handleNavClick = (page: string) => {
    if (page === "admin") {
      router.push("/admin")
    } else {
      onPageChange(page)
    }
    setMobileOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed bottom-6 right-6 z-40">
        <Button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-full w-14 h-14 p-0 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
        >
          {mobileOpen ? "✕" : "☰"}
        </Button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30 transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`md:hidden fixed left-0 top-16 bottom-0 w-64 bg-sidebar border-r border-border/50 z-30 transform transition-transform duration-300 overflow-y-auto ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="p-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                currentPage === item.id
                  ? "bg-primary/20 text-primary border-l-2 border-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-card/50"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
          <hr className="border-border my-2" />
          <button
            onClick={() => handleNavClick("admin")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-muted-foreground hover:text-foreground hover:bg-card/50 transition-all"
          >
            <span>Admin Panel</span>
          </button>
        </nav>
      </aside>

      {/* Desktop Sidebar */}
      <aside className="w-64 border-r border-border/50 bg-sidebar min-h-screen sticky top-16 hidden md:block overflow-y-auto">
        <nav className="p-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                currentPage === item.id
                  ? "bg-primary/20 text-primary border-l-2 border-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-card/50"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
          <hr className="border-border my-4" />
          <button
            onClick={() => handleNavClick("admin")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-muted-foreground hover:text-foreground hover:bg-card/50 transition-all"
          >
            <span>Admin Panel</span>
          </button>
        </nav>
      </aside>
    </>
  )
}
