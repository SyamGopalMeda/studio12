"use client"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bot, Edit, Trash2 } from "lucide-react"
import { useState, useEffect } from "react"
import type { Question } from "@/lib/types"

// TODO: Replace with live data from Firestore
const mockQuestionBank: Question[] = []

export default function QuestionBankPage() {
  const [questionBank, setQuestionBank] = useState<Question[]>(mockQuestionBank);

  // TODO: Implement data fetching from Firestore in a useEffect hook
  // For example:
  // useEffect(() => {
  //   const fetchQuestions = async () => {
  //     // Fetch questions created by the current tutor
  //   };
  //   fetchQuestions();
  // }, []);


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
                <TableHead>Tags</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Scope</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {questionBank.length > 0 ? questionBank.map((q) => (
                <TableRow key={q.id}>
                  <TableCell className="font-medium">{q.questionText}</TableCell>
                  <TableCell>{q.tags.join(', ')}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{q.type.replace('_', ' ')}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className="capitalize"
                    >
                      {q.scope === 'global' ? 'Global' : 'Client'}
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
              )) : (
                 <TableRow>
                    <TableCell colSpan={5} className="text-center">No questions found.</TableCell>
                  </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
