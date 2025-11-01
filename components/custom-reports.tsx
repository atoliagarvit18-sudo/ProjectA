"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Plus, Clock, Users, TrendingUp } from "lucide-react"

interface Report {
  id: string
  name: string
  type: string
  lastGenerated: string
  frequency: string
  recipients: number
}

const reports: Report[] = [
  {
    id: "1",
    name: "Weekly Sprint Summary",
    type: "Performance",
    lastGenerated: "2 days ago",
    frequency: "Weekly",
    recipients: 12,
  },
  {
    id: "2",
    name: "Team Capacity Report",
    type: "Resource",
    lastGenerated: "4 days ago",
    frequency: "Bi-weekly",
    recipients: 8,
  },
  {
    id: "3",
    name: "Quality Metrics Dashboard",
    type: "Quality",
    lastGenerated: "1 day ago",
    frequency: "Daily",
    recipients: 6,
  },
  {
    id: "4",
    name: "Monthly Business Review",
    type: "Executive",
    lastGenerated: "10 days ago",
    frequency: "Monthly",
    recipients: 4,
  },
  {
    id: "5",
    name: "Customer Impact Analysis",
    type: "Customer",
    lastGenerated: "5 days ago",
    frequency: "Monthly",
    recipients: 3,
  },
]

const reportTemplates = [
  { name: "Executive Summary", icon: TrendingUp, description: "High-level overview for leadership" },
  { name: "Team Performance", icon: Users, description: "Individual and team metrics" },
  { name: "Project Timeline", icon: Clock, description: "Schedule and milestone tracking" },
  { name: "Quality Report", icon: FileText, description: "Defects and quality metrics" },
]

export function CustomReports() {
  return (
    <div className="space-y-4">
      {/* Create Report Section */}
      <Card className="p-4 bg-gradient-to-br from-primary/10 to-accent/5 border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-foreground">Create Custom Report</h3>
            <p className="text-sm text-muted-foreground mt-1">Generate insights tailored to your needs</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            New Report
          </Button>
        </div>
      </Card>

      {/* Report Templates */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Popular Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {reportTemplates.map((template) => {
            const Icon = template.icon
            return (
              <Card key={template.name} className="p-4 hover:border-primary cursor-pointer transition-colors group">
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
                  <h4 className="font-medium text-foreground text-sm">{template.name}</h4>
                </div>
                <p className="text-xs text-muted-foreground">{template.description}</p>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Existing Reports */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Scheduled Reports</h3>
        <div className="space-y-2">
          {reports.map((report) => (
            <Card key={report.id} className="p-4 hover:border-primary transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{report.name}</h4>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">{report.type}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {report.frequency}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Users className="w-3 h-3" /> {report.recipients} recipients
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Last generated: {report.lastGenerated}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Export Options */}
      <Card className="p-4">
        <h3 className="font-semibold text-foreground mb-3">Export & Sharing</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <Button variant="outline" className="justify-start bg-transparent">
            <FileText className="w-4 h-4 mr-2" />
            Export as PDF
          </Button>
          <Button variant="outline" className="justify-start bg-transparent">
            <FileText className="w-4 h-4 mr-2" />
            Export as CSV
          </Button>
          <Button variant="outline" className="justify-start bg-transparent">
            Export Email Schedule
          </Button>
          <Button variant="outline" className="justify-start bg-transparent">
            Share Link
          </Button>
        </div>
      </Card>
    </div>
  )
}
