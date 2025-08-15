import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ActivityPanel } from "@/components/activity-panel"
import { Badge } from "@/components/ui/badge"
import { Inbox, Clock, CheckCircle, AlertCircle } from "lucide-react"

export default function InboxPage() {
  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Inbox</h1>
          <p className="text-muted-foreground">Stay on top of what needs your attention</p>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Inbox className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-xs text-muted-foreground">Unread</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-orange-500" />
                <div>
                  <p className="text-2xl font-bold">5</p>
                  <p className="text-xs text-muted-foreground">Due Today</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <div>
                  <p className="text-2xl font-bold">23</p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <div>
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-xs text-muted-foreground">Overdue</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inbox items */}
        <Card>
          <CardHeader>
            <CardTitle>Items requiring attention</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: "Review Q1 Budget Proposal", type: "document", priority: "high", time: "2 hours ago" },
                { title: "Update Design System Colors", type: "task", priority: "medium", time: "4 hours ago" },
                { title: "User Research Findings", type: "document", priority: "low", time: "1 day ago" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        item.priority === "high"
                          ? "bg-red-500"
                          : item.priority === "medium"
                            ? "bg-orange-500"
                            : "bg-green-500"
                      }`}
                    />
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                  <Badge variant="secondary">{item.type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <ActivityPanel />
    </div>
  )
}