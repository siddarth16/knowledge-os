export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface Project {
  id: string
  name: string
  description?: string
  color: string
  createdAt: Date
  updatedAt: Date
}

export interface Document {
  id: string
  title: string
  content: string
  projectId: string
  ownerId: string
  createdAt: Date
  updatedAt: Date
}

export interface Task {
  id: string
  title: string
  description?: string
  status: "todo" | "doing" | "done"
  projectId: string
  assigneeId?: string
  createdAt: Date
  updatedAt: Date
}

export interface FileItem {
  id: string
  name: string
  type: string
  size: number
  projectId: string
  uploadedBy: string
  createdAt: Date
}

export interface ActivityItem {
  id: string
  type: "document" | "task" | "file" | "project"
  action: string
  userId: string
  userName: string
  targetId: string
  targetName: string
  createdAt: Date
}