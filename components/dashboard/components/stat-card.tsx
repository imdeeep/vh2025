import { Card } from "@/components/ui/card"

interface StatCardProps {
  label: string
  value: string | number
  icon: string
  trend: string
}

export default function StatCard({ label, value, icon, trend }: StatCardProps) {
  return (
    <Card className="glass border-border/50 p-6">
      <div className="flex items-start justify-between mb-2">
        <p className="text-muted-foreground text-sm font-medium">{label}</p>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-3xl font-bold text-foreground mb-2">{value}</p>
      <p className="text-xs text-muted-foreground">{trend}</p>
    </Card>
  )
}
