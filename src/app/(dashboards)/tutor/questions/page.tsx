import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { mockQuestionBank } from "@/lib/mock-data"
import { Bot, Edit, PlusCircle, Trash2 } from "lucide-react"

export default function QuestionBankPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold font-headline">Question Bank</h1>
            <p className="text-muted-foreground">Manage your exam questions here.</p>
        </div>
        <div className="flex gap-2">
            <Button asChild>
                <Link href="/tutor/ai-tools"><Bot className="mr-2 h-4 w-4" /> AI Question Tools</Link>
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>All Questions</CardTitle>
            <CardDescription>
                A repository of all questions you have created or imported.
            </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50%]">Question Text</TableHead>
                <TableHead>Topic</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockQuestionBank.map((q) => (
                <TableRow key={q.id}>
                  <TableCell className="font-medium">{q.text}</TableCell>
                  <TableCell>{q.topic}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{q.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        q.difficulty === 'Hard' ? 'destructive' : q.difficulty === 'Medium' ? 'secondary' : 'default'
                      }
                      className="capitalize"
                    >
                      {q.difficulty.toLowerCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
