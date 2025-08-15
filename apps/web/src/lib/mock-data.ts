import type { User, Project, Document, Task, FileItem, ActivityItem } from "./types"

export const mockUser: User = {
  id: "1",
  name: "Alex Chen",
  email: "alex@example.com",
  avatar: "/professional-avatar.png",
}

export const mockProjects: Project[] = [
  {
    id: "1",
    name: "Product Strategy",
    description: "Q1 2024 product roadmap and strategy",
    color: "bg-blue-500",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-02-10"),
  },
  {
    id: "2",
    name: "Design System",
    description: "Component library and design tokens",
    color: "bg-purple-500",
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-02-08"),
  },
  {
    id: "3",
    name: "Research",
    description: "User research and market analysis",
    color: "bg-green-500",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-12"),
  },
]

export const mockDocuments: Document[] = [
  {
    id: "1",
    title: "Product Requirements Document",
    content: "Detailed PRD for the new feature...",
    projectId: "1",
    ownerId: "1",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-10"),
  },
  {
    id: "2",
    title: "Design System Guidelines",
    content: "Comprehensive guide to our design system...",
    projectId: "2",
    ownerId: "1",
    createdAt: new Date("2024-01-25"),
    updatedAt: new Date("2024-02-08"),
  },
]

export const mockTasks: Task[] = [
  {
    id: "1",
    title: "Review user feedback",
    description: "Analyze Q1 user feedback and create action items",
    status: "todo",
    projectId: "1",
    assigneeId: "1",
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-02-10"),
  },
  {
    id: "2",
    title: "Update button components",
    description: "Implement new button variants in design system",
    status: "doing",
    projectId: "2",
    assigneeId: "1",
    createdAt: new Date("2024-02-08"),
    updatedAt: new Date("2024-02-09"),
  },
  {
    id: "3",
    title: "Conduct user interviews",
    description: "Schedule and conduct 5 user interviews",
    status: "done",
    projectId: "3",
    assigneeId: "1",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-07"),
  },
]

export const mockFiles: FileItem[] = [
  {
    id: "1",
    name: "wireframes-v2.fig",
    type: "figma",
    size: 2048000,
    projectId: "2",
    uploadedBy: "1",
    createdAt: new Date("2024-02-08"),
  },
  {
    id: "2",
    name: "user-research-report.pdf",
    type: "pdf",
    size: 1024000,
    projectId: "3",
    uploadedBy: "1",
    createdAt: new Date("2024-02-05"),
  },
]

export const mockActivity: ActivityItem[] = [
  {
    id: "1",
    type: "document",
    action: "updated",
    userId: "1",
    userName: "Alex Chen",
    targetId: "1",
    targetName: "Product Requirements Document",
    createdAt: new Date("2024-02-10T14:30:00"),
  },
  {
    id: "2",
    type: "task",
    action: "completed",
    userId: "1",
    userName: "Alex Chen",
    targetId: "3",
    targetName: "Conduct user interviews",
    createdAt: new Date("2024-02-07T16:45:00"),
  },
  {
    id: "3",
    type: "file",
    action: "uploaded",
    userId: "1",
    userName: "Alex Chen",
    targetId: "1",
    targetName: "wireframes-v2.fig",
    createdAt: new Date("2024-02-08T10:15:00"),
  },
]