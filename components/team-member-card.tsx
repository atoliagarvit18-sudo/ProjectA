"use client"

import { MoreVertical } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface TeamMemberCardProps {
  name: string
  role: string
  status: "online" | "away" | "offline"
  avatar: string
  projects: number
  issues: number
}

export function TeamMemberCard({ name, role, status, avatar, projects, issues }: TeamMemberCardProps) {
  const statusConfig = {
    online: { color: "bg-green-500", label: "Online" },
    away: { color: "bg-yellow-500", label: "Away" },
    offline: { color: "bg-gray-500", label: "Offline" },
  }

  const statusColor = statusConfig[status]

  return (
    <Card className="p-4 hover:border-primary transition-colors group">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-sm font-semibold text-primary-foreground">{avatar}</span>
              </div>
              <div
                className={`absolute bottom-0 right-0 w-3 h-3 ${statusColor.color} rounded-full border-2 border-card`}
              />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{name}</h3>
              <p className="text-xs text-muted-foreground">{role}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="bg-muted/50 rounded p-2">
            <p className="text-xs text-muted-foreground">Projects</p>
            <p className="font-semibold text-foreground">{projects}</p>
          </div>
          <div className="bg-muted/50 rounded p-2">
            <p className="text-xs text-muted-foreground">Issues</p>
            <p className="font-semibold text-foreground">{issues}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
            Message
          </Button>
          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
            Assign
          </Button>
        </div>
      </div>
    </Card>
  )
}
