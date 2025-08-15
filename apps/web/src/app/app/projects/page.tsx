import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ActivityPanel } from "@/components/activity-panel"
import { Plus, Folder, Users, Calendar } from "lucide-react"
import { mockProjects } from "@/lib/mock-data"
import Link from "next/link"

export default function ProjectsPage() {
  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Projects</h1>
            <p className="text-muted-foreground">Manage your knowledge projects</p>
          </div>
          <Button className="rounded-xl">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProjects.map((project) => (
            <Link key={project.id} href={`/app/projects/${project.id}`}>
              <Card className="rounded-2xl hover:shadow-lg transition-all duration-200 cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-3 h-3 rounded-full ${project.color}`} />
                    <Badge variant="secondary" className="text-xs">
                      Active
                    </Badge>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">{project.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Folder className="w-4 h-4" />
                        <span>12 docs</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>3 members</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Updated 2d ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <ActivityPanel />
    </div>
  )
}