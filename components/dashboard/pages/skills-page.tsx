"use client"

import { SKILLS } from "@/lib/data"
import SkillCard from "../components/skill-card"

export default function SkillsPage() {
  const groupedSkills = {
    beginner: SKILLS.filter((s) => s.level === "beginner"),
    intermediate: SKILLS.filter((s) => s.level === "intermediate"),
    advanced: SKILLS.filter((s) => s.level === "advanced"),
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Skills</h1>
        <p className="text-muted-foreground">Master development skills at your own pace</p>
      </div>

      {/* Beginner */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
          <span className="text-2xl">👶</span> Beginner
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groupedSkills.beginner.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>

      {/* Intermediate */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
          <span className="text-2xl">🎯</span> Intermediate
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groupedSkills.intermediate.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>

      {/* Advanced */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
          <span className="text-2xl">🚀</span> Advanced
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groupedSkills.advanced.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  )
}
