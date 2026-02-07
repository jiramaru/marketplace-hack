import { Badge } from "@/components/ui/badge"

const statusColors: Record<string, string> = {
  pending: "bg-secondary text-secondary-foreground",
  processing: "bg-chart-1/15 text-chart-1",
  shipped: "bg-chart-2/15 text-chart-2",
  delivered: "bg-accent/15 text-accent",
  cancelled: "bg-destructive/15 text-destructive",
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge variant="secondary" className={statusColors[status] || ""}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}
