"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, User } from "lucide-react"
import type { Task } from "@/lib/types"

interface TasksListProps {
  tasks: Task[]
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void
  onDeleteTask: (taskId: string) => void
}

const statusColors = {
  todo: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  doing: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  done: "bg-green-500/10 text-green-600 border-green-500/20",
}

export function TasksList({ tasks, onUpdateTask, onDeleteTask }: TasksListProps) {
  const handleToggleComplete = (task: Task) => {
    const newStatus = task.status === "done" ? "todo" : "done"
    onUpdateTask(task.id, { status: newStatus })
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="divide-y">
          {tasks.map((task) => (
            <div key={task.id} className="p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <Checkbox
                  checked={task.status === "done"}
                  onCheckedChange={() => handleToggleComplete(task)}
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={`font-medium ${task.status === "done" ? "line-through text-muted-foreground" : ""}`}>
                      {task.title}
                    </h4>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${statusColors[task.status]}`}
                    >
                      {task.status === "todo" ? "To Do" : task.status === "doing" ? "In Progress" : "Done"}
                    </Badge>
                  </div>
                  
                  {task.description && (
                    <p className="text-sm text-muted-foreground">
                      {task.description}
                    </p>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    Project {task.projectId}
                  </Badge>
                  
                  <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                    <User className="w-3 h-3" />
                  </div>
                  
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}