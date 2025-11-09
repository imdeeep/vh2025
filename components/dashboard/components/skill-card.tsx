import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Skill } from "@/lib/data"

interface SkillCardProps {
  skill: Skill
}

export default function SkillCard({ skill }: SkillCardProps) {
  return (
    <Card className="glass border-border/50 p-6 hover:border-primary/50 transition-all">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="text-3xl mb-2">{skill.icon}</div>
          <h3 className="text-lg font-bold text-foreground">{skill.name}</h3>
          <p className="text-xs text-muted-foreground mt-1">{skill.description}</p>
        </div>
        <span className="px-2 py-1 bg-primary/20 text-primary rounded text-xs font-semibold">{skill.level}</span>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">Progress</span>
          <span className="text-xs font-semibold text-primary">{skill.progress}%</span>
        </div>
        <div className="w-full h-2 bg-card rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: `${skill.progress}%` }}></div>
        </div>
      </div>

      <div className="text-xs text-muted-foreground mb-4">
        {skill.completedLessons} of {skill.totalLessons} lessons
      </div>

      <Button className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 text-sm">
        Continue Lesson
      </Button>
    </Card>
  )
}
