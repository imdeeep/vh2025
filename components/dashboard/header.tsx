"use client"

import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Header() {
  const { user, logout } = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = () => {
    setIsLoggingOut(true)
    setTimeout(() => {
      logout()
    }, 300)
  }

  return (
    <header className="border-b border-border/50 glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl">⚡</div>
          <div>
            <h1 className="text-xl font-bold text-foreground">VoidBreaker</h1>
            <p className="text-xs text-muted-foreground">Skill Mastery Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            {user?.avatar && (
              <img
                src={user.avatar || "/placeholder.svg"}
                alt={user.username}
                className="w-10 h-10 rounded-full border border-primary/50 transition-transform hover:scale-110"
              />
            )}
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-foreground">{user?.username}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            disabled={isLoggingOut}
            variant="outline"
            size="sm"
            className="border-border hover:bg-card bg-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoggingOut ? "Logging out..." : "Logout"}
          </Button>
        </div>
      </div>
    </header>
  )
}
