"use client"

import { useState } from "react"
import { ROADMAPS } from "@/lib/data"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface RoadmapsPageProps {
  onNavigate?: (page: string) => void
}

export default function RoadmapsPage({ onNavigate }: RoadmapsPageProps) {
  const [showGenerator, setShowGenerator] = useState(false)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Learning Roadmaps</h1>
            <p className="text-muted-foreground">Follow structured paths to master your career goals</p>
          </div>
          <Button
            onClick={() => setShowGenerator(!showGenerator)}
            className="bg-accent hover:bg-accent/90 text-accent-foreground glow"
          >
            ✨ Generate with AI
          </Button>
        </div>
      </div>

      {showGenerator && (
        <Card className="glass border-primary/50 border-2 p-6 mb-8 bg-primary/5">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">Let AI create a personalized learning path for you</p>
            <Button
              onClick={() => onNavigate?.("generate-roadmap")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground glow"
            >
              Open AI Roadmap Generator
            </Button>
          </div>
        </Card>
      )}

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-4">Predefined Roadmaps</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ROADMAPS.map((roadmap) => (
          <Card key={roadmap.id} className="glass border-border/50 p-6 hover:border-primary/50 transition-all">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-foreground mb-2">{roadmap.name}</h3>
              <p className="text-muted-foreground">{roadmap.description}</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-foreground">Progress</span>
                <span className="text-sm font-semibold text-primary">{roadmap.completionPercentage}%</span>
              </div>
              <div className="w-full h-2 bg-card rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                  style={{ width: `${roadmap.completionPercentage}%` }}
                ></div>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-foreground mb-3">Included Skills</h4>
              <div className="space-y-2">
                {roadmap.skills.map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between p-3 bg-card/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{skill.icon}</span>
                      <span className="font-medium text-foreground">{skill.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground">{skill.progress}%</span>
                  </div>
                ))}
              </div>
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glow">
              Continue Learning
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
