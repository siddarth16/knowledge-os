"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, FileText, CheckSquare, Upload, Folder, Settings, User } from "lucide-react"
import { mockDocuments, mockTasks, mockFiles, mockProjects } from "@/lib/mock-data"

interface CommandItem {
  id: string
  title: string
  description?: string
  type: "document" | "task" | "file" | "project" | "action"
  icon: React.ComponentType<{ className?: string }>
  href?: string
  action?: () => void
}

const mockCommands: CommandItem[] = [
  // Documents
  ...mockDocuments.map((doc) => ({
    id: `doc-${doc.id}`,
    title: doc.title,
    description: "Document",
    type: "document" as const,
    icon: FileText,
    href: `/app/docs/${doc.id}`,
  })),
  // Tasks
  ...mockTasks.map((task) => ({
    id: `task-${task.id}`,
    title: task.title,
    description: "Task",
    type: "task" as const,
    icon: CheckSquare,
    href: `/app/tasks`,
  })),
  // Files
  ...mockFiles.map((file) => ({
    id: `file-${file.id}`,
    title: file.name,
    description: "File",
    type: "file" as const,
    icon: Upload,
    href: `/app/files`,
  })),
  // Projects
  ...mockProjects.map((project) => ({
    id: `project-${project.id}`,
    title: project.name,
    description: "Project",
    type: "project" as const,
    icon: Folder,
    href: `/app/projects/${project.id}`,
  })),
  // Actions
  {
    id: "settings",
    title: "Settings",
    description: "Open application settings",
    type: "action",
    icon: Settings,
    href: "/app/settings",
  },
  {
    id: "profile",
    title: "Profile",
    description: "View your profile",
    type: "action",
    icon: User,
    href: "/app/settings",
  },
]

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const router = useRouter()

  const filteredCommands = mockCommands.filter(
    (command) =>
      command.title.toLowerCase().includes(query.toLowerCase()) ||
      command.description?.toLowerCase().includes(query.toLowerCase()),
  )

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length)
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length)
      } else if (e.key === "Enter") {
        e.preventDefault()
        const selectedCommand = filteredCommands[selectedIndex]
        if (selectedCommand) {
          if (selectedCommand.href) {
            router.push(selectedCommand.href)
          } else if (selectedCommand.action) {
            selectedCommand.action()
          }
          onClose()
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, selectedIndex, filteredCommands, onClose, router])

  const handleClose = () => {
    setQuery("")
    setSelectedIndex(0)
    onClose()
  }

  const typeColors = {
    document: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    task: "bg-green-500/10 text-green-600 dark:text-green-400",
    file: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    project: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    action: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl p-0 rounded-2xl">
        <div className="flex items-center border-b border-border px-4">
          <Search className="w-4 h-4 text-muted-foreground mr-3" />
          <Input
            placeholder="Search for documents, tasks, files..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
            autoFocus
          />
        </div>

        <div className="max-h-96 overflow-y-auto">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No results found</h3>
              <p className="text-muted-foreground">Try searching for something else</p>
            </div>
          ) : (
            <div className="p-2">
              {filteredCommands.map((command, index) => {
                const Icon = command.icon
                return (
                  <div
                    key={command.id}
                    className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-colors ${
                      index === selectedIndex ? "bg-muted" : "hover:bg-muted/50"
                    }`}
                    onClick={() => {
                      if (command.href) {
                        router.push(command.href)
                      } else if (command.action) {
                        command.action()
                      }
                      handleClose()
                    }}
                  >
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="font-medium">{command.title}</p>
                      {command.description && <p className="text-sm text-muted-foreground">{command.description}</p>}
                    </div>
                    <Badge variant="secondary" className={`text-xs capitalize ${typeColors[command.type]}`}>
                      {command.type}
                    </Badge>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="border-t border-border p-3 text-xs text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>Use ↑↓ to navigate, ↵ to select, esc to close</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}