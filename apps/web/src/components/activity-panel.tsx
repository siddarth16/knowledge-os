"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, CheckSquare, Upload, Folder } from "lucide-react"
import { mockActivity } from "@/lib/mock-data"
import type { ActivityItem } from "@/lib/types"

const activityIcons = {
  document: FileText,
  task: CheckSquare,
  file: Upload,
  project: Folder,
}

const activityColors = {
  document: "bg-blue-500",
  task: "bg-green-500",
  file: "bg-purple-500",
  project: "bg-orange-500",
}

function formatDistanceToNow(date: Date) {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  if (diffInSeconds < 60) return "just now"
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
  return `${Math.floor(diffInSeconds / 86400)} days ago`
}

function ActivityItemComponent({ activity }: { activity: ActivityItem }) {
  const Icon = activityIcons[activity.type]
  const colorClass = activityColors[activity.type]

  return (
    <div className="flex items-start space-x-3 p-3 hover:bg-muted/50 rounded-lg transition-colors">
      <div className={`w-8 h-8 rounded-full ${colorClass} flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <span className="font-medium">{activity.userName}</span>{" "}
          <span className="text-muted-foreground">{activity.action}</span>{" "}
          <span className="font-medium">{activity.targetName}</span>
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {formatDistanceToNow(activity.createdAt)}
        </p>
      </div>
    </div>
  )
}

export function ActivityPanel() {
  return (
    <Card className="w-80 h-fit">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-96 overflow-y-auto">
          {mockActivity.map((activity) => (
            <ActivityItemComponent key={activity.id} activity={activity} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}