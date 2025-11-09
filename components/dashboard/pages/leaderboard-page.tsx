"use client"

import { LEADERBOARD } from "@/lib/data"
import { Card } from "@/components/ui/card"

export default function LeaderboardPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Global Leaderboard</h1>
        <p className="text-muted-foreground">Compete with other learners and climb the ranks</p>
      </div>

      <Card className="glass border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50 bg-card/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">Rank</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">Player</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">Level</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-muted-foreground">XP</th>
              </tr>
            </thead>
            <tbody>
              {LEADERBOARD.map((user, idx) => (
                <tr
                  key={user.id}
                  className={`border-b border-border/30 hover:bg-card/50 transition-colors ${
                    idx === 0 || idx === 1 ? "bg-primary/5" : idx === 2 ? "bg-secondary/5" : ""
                  }`}
                >
                  <td className="px-6 py-4">
                    <span className="text-lg font-bold">
                      {user.rank === 1 && "🥇"}
                      {user.rank === 2 && "🥈"}
                      {user.rank === 3 && "🥉"}
                      {user.rank > 3 && user.rank}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar || "/placeholder.svg"}
                        alt={user.username}
                        className="w-10 h-10 rounded-full border border-primary/50"
                      />
                      <span className="font-semibold text-foreground">{user.username}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-semibold">
                      Lvl {user.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-accent">{user.xp.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
