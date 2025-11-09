import type { Skill } from "@/lib/data"

interface SkillProgressItemProps {
  skill: Skill
}

export default function SkillProgressItem({ skill }: SkillProgressItemProps) {
  return (
    <div className="p-4 bg-card/50 rounded-lg hover:bg-card/70 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{skill.icon}</span>
          <div>
            <h3 className="font-semibold text-foreground">{skill.name}</h3>
            <p className="text-xs text-muted-foreground">{skill.description}</p>
          </div>
        </div>
        <span className="text-sm font-bold text-accent">{skill.progress}%</span>
      </div>
      <div className="w-full h-2 bg-background rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent transition-all"
          style={{ width: `${skill.progress}%` }}
        ></div>
      </div>
      <div className="text-xs text-muted-foreground mt-2">
        {skill.completedLessons} / {skill.totalLessons} lessons completed
      </div>
    </div>
  )
}
