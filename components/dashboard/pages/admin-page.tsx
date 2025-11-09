"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function AdminPage() {
  const router = useRouter()
  const [stats, setStats] = useState({
    totalUsers: 1250,
    activeUsers: 840,
    totalSkills: 24,
    averageCompletion: 68,
  })

  const [newSkill, setNewSkill] = useState({ name: "", level: "beginner" })

  const handleAddSkill = () => {
    if (newSkill.name) {
      setStats((prev) => ({
        ...prev,
        totalSkills: prev.totalSkills + 1,
      }))
      setNewSkill({ name: "", level: "beginner" })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6 max-w-6xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage platform content and monitor analytics</p>
          </div>
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="border-border text-foreground hover:bg-card"
          >
            ← Back
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="glass border-border/50 p-6">
            <p className="text-muted-foreground text-sm mb-2">Total Users</p>
            <p className="text-3xl font-bold text-foreground">{stats.totalUsers}</p>
            <p className="text-xs text-green-400 mt-2">+125 this month</p>
          </Card>
          <Card className="glass border-border/50 p-6">
            <p className="text-muted-foreground text-sm mb-2">Active Users</p>
            <p className="text-3xl font-bold text-foreground">{stats.activeUsers}</p>
            <p className="text-xs text-blue-400 mt-2">67% engagement</p>
          </Card>
          <Card className="glass border-border/50 p-6">
            <p className="text-muted-foreground text-sm mb-2">Total Skills</p>
            <p className="text-3xl font-bold text-foreground">{stats.totalSkills}</p>
            <p className="text-xs text-purple-400 mt-2">3 added this week</p>
          </Card>
          <Card className="glass border-border/50 p-6">
            <p className="text-muted-foreground text-sm mb-2">Avg Completion</p>
            <p className="text-3xl font-bold text-foreground">{stats.averageCompletion}%</p>
            <p className="text-xs text-orange-400 mt-2">+5% improvement</p>
          </Card>
        </div>

        {/* Add Skill Section */}
        <Card className="glass border-border/50 p-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">Add New Skill</h2>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Skill name"
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <select
              value={newSkill.level}
              onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
              className="px-4 py-2 bg-input border border-border rounded-lg text-foreground text-sm"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <Button onClick={handleAddSkill} className="bg-primary hover:bg-primary/90 text-primary-foreground glow">
              Add Skill
            </Button>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="glass border-border/50 p-6 mt-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">Recent Platform Activity</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-card/50 rounded-lg">
              <div>
                <p className="font-semibold text-foreground">New user registration</p>
                <p className="text-xs text-muted-foreground">5 minutes ago</p>
              </div>
              <span className="text-green-400">+1</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-card/50 rounded-lg">
              <div>
                <p className="font-semibold text-foreground">Lesson completion milestone</p>
                <p className="text-xs text-muted-foreground">12 minutes ago</p>
              </div>
              <span className="text-blue-400">✓</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-card/50 rounded-lg">
              <div>
                <p className="font-semibold text-foreground">New roadmap created</p>
                <p className="text-xs text-muted-foreground">28 minutes ago</p>
              </div>
              <span className="text-purple-400">+1</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
