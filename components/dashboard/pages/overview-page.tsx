"use client"

import { useAuth } from "@/lib/auth-context"
import { USER_PROGRESS, LEADERBOARD, SKILLS } from "@/lib/data"
import { Card } from "@/components/ui/card"
import StatCard from "../components/stat-card"
import SkillProgressItem from "../components/skill-progress-item"

export default function OverviewPage() {
  const { user } = useAuth()

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back, {user?.username}</h1>
        <p className="text-muted-foreground">Track your learning progress and master new skills</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total XP" value={USER_PROGRESS.totalXP.toLocaleString()} icon="⚡" trend="+450 this week" />
        <StatCard label="Current Level" value={USER_PROGRESS.level} icon="🎖️" trend="Level 8 in progress" />
        <StatCard label="Streak" value={`${USER_PROGRESS.streak} days`} icon="🔥" trend="Keep it up!" />
        <StatCard
          label="Skills Mastered"
          value={USER_PROGRESS.skillsMastered}
          icon="🏅"
          trend={`${USER_PROGRESS.lessonsCompleted} lessons done`}
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Skills */}
        <div className="lg:col-span-2">
          <Card className="glass border-border/50 p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Current Skills</h2>
            <div className="space-y-4">
              {SKILLS.map((skill) => (
                <SkillProgressItem key={skill.id} skill={skill} />
              ))}
            </div>
          </Card>
        </div>

        {/* Top Performers */}
        <div>
          <Card className="glass border-border/50 p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Top Performers</h2>
            <div className="space-y-3">
              {LEADERBOARD.slice(0, 5).map((performer) => (
                <div key={performer.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-primary">#{performer.rank}</span>
                    <img
                      src={performer.avatar || "/placeholder.svg"}
                      alt={performer.username}
                      className="w-8 h-8 rounded-full border border-primary/50"
                    />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{performer.username}</p>
                      <p className="text-xs text-muted-foreground">Lvl {performer.level}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-accent">{performer.xp}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
