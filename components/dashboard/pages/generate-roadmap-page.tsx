"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface GeneratedRoadmap {
  thinking: string
  name: string
  description: string
  skills: Array<{
    id: string
    name: string
    description: string
    level: "beginner" | "intermediate" | "advanced"
    icon: string
    lessons: string[]
  }>
  estimatedHours: number
  difficulty: string
}

const generateDummyRoadmap = (goal: string, skillLevel: string): GeneratedRoadmap => {
  const thinking = `Analyzing the learning goal: "${goal}"
Current skill level: ${skillLevel}

Breaking down the goal into components:
1. Identifying required foundational skills
2. Determining intermediate learning milestones
3. Planning advanced/specialized topics
4. Estimating time requirements based on complexity
5. Ordering skills by dependencies

Creating structured learning path with estimated durations:
- Beginner fundamentals: 20-30 hours
- Intermediate concepts: 30-40 hours
- Advanced practices: 20-30 hours
Total estimated time: 70-100 hours

Validating skill progression and ensuring no gaps in knowledge...
Roadmap generated successfully.`

  const dummyRoadmaps: Record<string, GeneratedRoadmap> = {
    default: {
      thinking,
      name: "Personalized Learning Roadmap",
      description: `A customized path designed for your goal: "${goal}"`,
      skills: [
        {
          id: "1",
          name: "Fundamentals",
          description: "Core concepts and foundations",
          level: "beginner",
          icon: "📚",
          lessons: ["Basics", "Setup", "First Steps"],
        },
        {
          id: "2",
          name: "Core Concepts",
          description: "Deep dive into main principles",
          level: "intermediate",
          icon: "🧠",
          lessons: ["Advanced Patterns", "Best Practices", "Optimization"],
        },
        {
          id: "3",
          name: "Mastery",
          description: "Expert-level techniques",
          level: "advanced",
          icon: "⭐",
          lessons: ["Edge Cases", "Performance", "Production Ready"],
        },
      ],
      estimatedHours: 85,
      difficulty: skillLevel === "beginner" ? "intermediate" : skillLevel === "intermediate" ? "advanced" : "expert",
    },
  }

  return dummyRoadmaps.default
}

export default function GenerateRoadmapPage() {
  const [goal, setGoal] = useState("")
  const [skillLevel, setSkillLevel] = useState("beginner")
  const [loading, setLoading] = useState(false)
  const [roadmap, setRoadmap] = useState<GeneratedRoadmap | null>(null)
  const [error, setError] = useState("")
  const [showThinking, setShowThinking] = useState(false)

  const handleGenerate = async () => {
    if (!goal.trim()) {
      setError("Please enter a learning goal")
      return
    }

    setLoading(true)
    setError("")
    setRoadmap(null)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    try {
      const generatedRoadmap = generateDummyRoadmap(goal, skillLevel)
      setRoadmap(generatedRoadmap)
    } catch (err) {
      setError("Failed to generate roadmap")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">AI Roadmap Generator</h1>
        <p className="text-muted-foreground">Describe your learning goal and get a personalized roadmap</p>
      </div>

      {/* Input Section */}
      <Card className="glass border-border/50 p-8 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">What do you want to learn?</label>
            <Input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., Build full-stack web applications with React and Node.js"
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Current skill level</label>
            <select
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value)}
              className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glow"
          >
            {loading ? "Generating Roadmap..." : "Generate AI Roadmap"}
          </Button>
        </div>
      </Card>

      {error && (
        <Card className="glass border-red-500/50 bg-red-500/10 p-4 mb-6">
          <p className="text-red-400">{error}</p>
        </Card>
      )}

      {/* Thinking Display */}
      {roadmap && (
        <Card className="glass border-border/50 p-6 mb-6">
          <button
            onClick={() => setShowThinking(!showThinking)}
            className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors mb-4"
          >
            <span>{showThinking ? "▼" : "▶"}</span>
            AI Reasoning
          </button>
          {showThinking && (
            <div className="bg-card/50 p-4 rounded-lg border border-border/30 text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">
              {roadmap.thinking}
            </div>
          )}
        </Card>
      )}

      {/* Generated Roadmap */}
      {roadmap && (
        <div className="space-y-6">
          <Card className="glass border-border/50 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">{roadmap.name}</h2>
                <p className="text-muted-foreground">{roadmap.description}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Difficulty</p>
                <p className="text-lg font-bold text-primary capitalize">{roadmap.difficulty}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-card/30 rounded-lg mb-6">
              <div>
                <p className="text-xs text-muted-foreground">Estimated Time</p>
                <p className="text-lg font-bold text-foreground">{roadmap.estimatedHours} hours</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Number of Skills</p>
                <p className="text-lg font-bold text-foreground">{roadmap.skills.length} skills</p>
              </div>
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glow">
              Start Learning
            </Button>
          </Card>

          {/* Skills List */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Learning Path</h3>
            <div className="space-y-3">
              {roadmap.skills.map((skill, index) => (
                <Card key={skill.id} className="glass border-border/50 p-4 hover:border-primary/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-card rounded-lg text-2xl">
                      {skill.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-muted-foreground">Step {index + 1}</span>
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-semibold ${
                            skill.level === "beginner"
                              ? "bg-green-500/20 text-green-400"
                              : skill.level === "intermediate"
                                ? "bg-blue-500/20 text-blue-400"
                                : "bg-purple-500/20 text-purple-400"
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-foreground mb-1">{skill.name}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{skill.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {skill.lessons.map((lesson, i) => (
                          <span key={i} className="text-xs bg-card/50 text-muted-foreground px-2 py-1 rounded">
                            {lesson}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
