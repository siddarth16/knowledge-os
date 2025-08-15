import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ActivityPanel } from "@/components/activity-panel"
import { Plus, FileText, Calendar, User } from "lucide-react"
import { mockDocuments } from "@/lib/mock-data"
import Link from "next/link"

export default function DocsPage() {
  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Documents</h1>
            <p className="text-muted-foreground">Create and manage your knowledge documents</p>
          </div>
          <Button className="rounded-xl">
            <Plus className="w-4 h-4 mr-2" />
            New Document
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockDocuments.map((doc) => (
            <Link key={doc.id} href={`/app/docs/${doc.id}`}>
              <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <FileText className="w-4 h-4 text-blue-500" />
                    <span className="text-xs text-muted-foreground">Document</span>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors text-lg">
                    {doc.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>You</span>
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