"use client"

import { useAuth } from "@/lib/auth-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { USER_PROGRESS, SKILLS } from "@/lib/data"

export default function ProfilePage() {
  const { user } = useAuth()

  const userSkills = SKILLS.filter((skill) => skill.progress > 0).sort((a, b) => b.progress - a.progress)

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Profile Header */}
      <Card className="glass border-border/50 p-8 mb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center">
              <span className="text-4xl font-bold text-primary-foreground">{user?.email?.[0]?.toUpperCase()}</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{user?.email?.split("@")[0]}</h1>
              <p className="text-muted-foreground">Member since Nov 2024</p>
            </div>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Edit Profile</Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border/50">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Level</p>
            <p className="text-3xl font-bold text-primary">{USER_PROGRESS.level}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total XP</p>
            <p className="text-3xl font-bold text-foreground">{USER_PROGRESS.totalXP.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Streak</p>
            <p className="text-3xl font-bold text-yellow-400">{USER_PROGRESS.streak} days</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Skills</p>
            <p className="text-3xl font-bold text-foreground">{USER_PROGRESS.skillsMastered}</p>
          </div>
        </div>
      </Card>

      {/* Achievements */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Achievements</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "🏆", title: "First Steps", desc: "Complete first lesson" },
            { icon: "🔥", title: "Streak Master", desc: "7 day streak" },
            { icon: "⭐", title: "Skill Expert", desc: "Master a skill" },
            { icon: "🚀", title: "Fast Learner", desc: "Complete 10 lessons" },
          ].map((achievement, i) => (
            <Card key={i} className="glass border-border/50 p-4 text-center hover:border-primary/50 transition-all">
              <div className="text-4xl mb-2">{achievement.icon}</div>
              <p className="font-bold text-foreground text-sm">{achievement.title}</p>
              <p className="text-xs text-muted-foreground">{achievement.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Active Skills */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Learning Progress</h2>
        <div className="space-y-3">
          {userSkills.map((skill) => (
            <Card key={skill.id} className="glass border-border/50 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <div>
                    <p className="font-bold text-foreground">{skill.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {skill.completedLessons}/{skill.totalLessons} lessons
                    </p>
                  </div>
                </div>
                <span className="font-bold text-primary">{skill.progress}%</span>
              </div>
              <div className="w-full bg-card/50 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary to-secondary rounded-full h-2 transition-all"
                  style={{ width: `${skill.progress}%` }}
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
