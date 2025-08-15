import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ActivityPanel } from "@/components/activity-panel"
import { Upload, File, Calendar, User } from "lucide-react"
import { mockFiles } from "@/lib/mock-data"

export default function FilesPage() {
  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Files</h1>
            <p className="text-muted-foreground">Upload and manage your project files</p>
          </div>
          <Button className="rounded-xl">
            <Upload className="w-4 h-4 mr-2" />
            Upload Files
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockFiles.map((file) => (
            <Card key={file.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-2 mb-2">
                  <File className="w-4 h-4 text-purple-500" />
                  <span className="text-xs text-muted-foreground">{file.type.toUpperCase()}</span>
                </div>
                <CardTitle className="group-hover:text-primary transition-colors text-base">
                  {file.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <span>{(file.size / 1024 / 1024).toFixed(1)} MB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>You</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>2d ago</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <ActivityPanel />
    </div>
  )
}