"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ActivityPanel } from "@/components/activity-panel"
import { KanbanBoard } from "@/components/kanban-board"
import { TasksList } from "@/components/tasks-list"
import { AddTaskModal } from "@/components/add-task-modal"
import { Plus, LayoutGrid, List, Filter } from "lucide-react"
import { mockTasks } from "@/lib/mock-data"
import type { Task } from "@/lib/types"

export function TasksInterface() {
  const [viewMode, setViewMode] = useState<"board" | "list">("board")
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const handleAddTask = (newTask: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setTasks([...tasks, task])
  }

  const handleUpdateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks(tasks.map((task) => (task.id === taskId ? { ...task, ...updates, updatedAt: new Date() } : task)))
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter((task) => task.id !== taskId))
  }

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Tasks</h1>
            <p className="text-muted-foreground">Manage your project tasks and workflow</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center bg-muted rounded-xl p-1">
              <Button
                variant={viewMode === "board" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("board")}
                className="rounded-lg"
              >
                <LayoutGrid className="w-4 h-4 mr-2" />
                Board
              </Button>
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-lg"
              >
                <List className="w-4 h-4 mr-2" />
                List
              </Button>
            </div>
            <Button variant="outline" className="rounded-xl bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button onClick={() => setIsAddModalOpen(true)} className="rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>
        </div>

        {/* Task stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">To Do</p>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                  {tasks.filter((t) => t.status === "todo").length}
                </p>
              </div>
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <List className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">In Progress</p>
                <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">
                  {tasks.filter((t) => t.status === "doing").length}
                </p>
              </div>
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <LayoutGrid className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
          <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600 dark:text-green-400">Completed</p>
                <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                  {tasks.filter((t) => t.status === "done").length}
                </p>
              </div>
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <Plus className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Task view */}
        {viewMode === "board" ? (
          <KanbanBoard tasks={tasks} onUpdateTask={handleUpdateTask} onDeleteTask={handleDeleteTask} />
        ) : (
          <TasksList tasks={tasks} onUpdateTask={handleUpdateTask} onDeleteTask={handleDeleteTask} />
        )}
      </div>

      <ActivityPanel />

      <AddTaskModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAddTask={handleAddTask} />
    </div>
  )
}