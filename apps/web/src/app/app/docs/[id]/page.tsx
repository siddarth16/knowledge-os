import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ActivityPanel } from "@/components/activity-panel"
import { ArrowLeft, Edit, Share, MoreHorizontal, Calendar, User } from "lucide-react"
import { mockDocuments } from "@/lib/mock-data"
import Link from "next/link"

interface DocPageProps {
  params: {
    id: string
  }
}

export default function DocPage({ params }: DocPageProps) {
  const doc = mockDocuments.find(d => d.id === params.id) || mockDocuments[0]

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1 space-y-6">
        <div className="flex items-center space-x-4">
          <Link href="/app/docs">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Documents
            </Button>
          </Link>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">{doc.title}</h1>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <User className="w-4 h-4" />
                <span>Alex Chen</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>Updated 2 days ago</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-8">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h2>Overview</h2>
              <p>
                This document contains the detailed product requirements for our Q1 2024 initiatives. 
                The goal is to establish a clear roadmap and ensure all stakeholders are aligned on 
                the priorities and scope.
              </p>
              
              <h2>Key Objectives</h2>
              <ul>
                <li>Improve user onboarding experience</li>
                <li>Implement advanced search functionality</li>
                <li>Enhance mobile responsiveness</li>
                <li>Integrate with third-party tools</li>
              </ul>
              
              <h2>Timeline</h2>
              <p>
                The project is scheduled to begin in Q1 2024 with a planned completion by the end of Q2. 
                Each milestone will be reviewed bi-weekly to ensure we stay on track.
              </p>
              
              <h2>Success Metrics</h2>
              <p>
                We will measure success through user engagement metrics, task completion rates, 
                and feedback scores. The target is to achieve a 20% improvement in user satisfaction.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <ActivityPanel />
    </div>
  )
}