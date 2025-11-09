import { Card } from "@/components/ui/card"

interface ProgressCardProps {
  title: string
  percentage: number
  description?: string
}

export default function ProgressCard({ title, percentage, description }: ProgressCardProps) {
  return (
    <Card className="glass border-border/50 p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
      </div>

      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-foreground">Progress</span>
        <span className="text-sm font-bold text-primary">{percentage}%</span>
      </div>

      <div className="w-full h-3 bg-card rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </Card>
  )
}
