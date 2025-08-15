import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ActivityPanel } from "@/components/activity-panel"
import { Search, FileText, CheckSquare, Folder, Upload } from "lucide-react"

export default function SearchPage() {
  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Search</h1>
          <p className="text-muted-foreground">Find anything across your knowledge base</p>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search for documents, tasks, files, projects..."
                className="pl-10 text-base h-12"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <FileText className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <h3 className="font-medium">Documents</h3>
              <p className="text-sm text-muted-foreground">2 results</p>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <CheckSquare className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <h3 className="font-medium">Tasks</h3>
              <p className="text-sm text-muted-foreground">3 results</p>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <Folder className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h3 className="font-medium">Projects</h3>
              <p className="text-sm text-muted-foreground">3 results</p>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <Upload className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <h3 className="font-medium">Files</h3>
              <p className="text-sm text-muted-foreground">2 results</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="text-center py-8">
              <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Start searching</h3>
              <p className="text-muted-foreground">
                Enter a search term above to find documents, tasks, files, and projects
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <ActivityPanel />
    </div>
  )
}