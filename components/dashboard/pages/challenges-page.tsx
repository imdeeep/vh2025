"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CHALLENGES } from "@/lib/data"

export default function ChallengesPage() {
  const [filter, setFilter] = useState<string>("active")

  const filteredChallenges = CHALLENGES.filter((challenge) => challenge.status === filter)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-500/20 text-green-400"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400"
      case "hard":
        return "bg-red-500/20 text-red-400"
      default:
        return "bg-blue-500/20 text-blue-400"
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Coding Challenges</h1>
        <p className="text-muted-foreground">Test your skills and earn rewards</p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex gap-3 flex-wrap">
        {["active", "upcoming", "completed"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              filter === status
                ? "bg-primary text-primary-foreground glow"
                : "bg-card border border-border text-foreground hover:border-primary/50"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Challenges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChallenges.map((challenge) => (
          <Card
            key={challenge.id}
            className="glass border-border/50 p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/20"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">{challenge.icon}</div>
              <span className={`text-xs px-3 py-1 rounded-full font-bold ${getDifficultyColor(challenge.difficulty)}`}>
                {challenge.difficulty.toUpperCase()}
              </span>
            </div>

            <h3 className="text-xl font-bold text-foreground mb-2">{challenge.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{challenge.description}</p>

            <div className="space-y-2 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rewards</span>
                <span className="text-yellow-400 font-bold">+{challenge.rewards} XP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Participants</span>
                <span className="text-foreground">{challenge.participants.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time Limit</span>
                <span className="text-foreground">{challenge.timeLimit}</span>
              </div>
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Join Challenge</Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
