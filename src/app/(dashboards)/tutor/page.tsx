'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  BookCopy,
  ListChecks,
  FileText,
  PlusCircle,
  Bot,
  ArrowRight,
} from 'lucide-react';
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { useState, useEffect } from 'react';
import type { Exam, Question } from '@/lib/types';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, getDoc, query, where } from 'firebase/firestore';


const chartConfig = {
  score: {
    label: 'Avg. Score',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export default function TutorDashboard() {
  const [upcomingExams, setUpcomingExams] = useState<Exam[]>([]);
  const [performanceData, setPerformanceData] = useState<any[]>([]);
  const [questionBank, setQuestionBank] = useState<Question[]>([]);
  
  // Hardcoding tutorId for demonstration. In a real app, this would come from auth context.
  const tutorId = 'tutor-01';

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch questions created by the current tutor
        const q = query(collection(db, 'questions'), where("createdBy", "==", tutorId));
        const questionsSnapshot = await getDocs(q);
        const questionsData = questionsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Question));
        setQuestionBank(questionsData);

        // Fetch all exams to filter them client-side
        // In a real-world scenario with many exams, you'd want to query more specifically
        const examsSnapshot = await getDocs(collection(db, 'exams'));
        const allExams = examsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Exam));
        // NOTE: Tutor to exam linking is not defined in the schema, so we show all non-completed exams
        setUpcomingExams(allExams.filter(e => e.status !== 'completed'));

        // Fetch performance data
        const performanceSnapshot = await getDoc(doc(db, 'analytics', 'studentPerformance'));
         if (performanceSnapshot.exists()) {
            setPerformanceData(performanceSnapshot.data().data);
        }

      } catch (error) {
        console.error("Error fetching tutor dashboard data:", error);
      }
    };
    fetchDashboardData();
  }, [tutorId]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Tutor Dashboard</h1>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/tutor/ai-tools">
              <Bot className="mr-2 h-4 w-4" /> AI Tools
            </Link>
          </Button>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create New Exam
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Batches</CardTitle>
            <BookCopy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {/* Batch info isn't directly on the tutor object in this schema */}
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Assigned Batches</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Questions</CardTitle>
            <ListChecks className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{questionBank.length}</div>
            <p className="text-xs text-muted-foreground">in your question bank</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Exams</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingExams.length}</div>
            <p className="text-xs text-muted-foreground">Upcoming this month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Batch Performance</CardTitle>
            <CardDescription>
              Average scores for your batches over time.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart
                data={performanceData}
                margin={{ top: 5, right: 20, left: -10, bottom: 0 }}
                accessibilityLayer
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="var(--color-score)"
                  strokeWidth={2}
                  dot={true}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Question Bank</CardTitle>
              <CardDescription>Manage your questions.</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/tutor/questions">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Question</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Tags</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {questionBank.length > 0 ? (
                  questionBank.slice(0, 3).map((q) => (
                    <TableRow key={q.id}>
                      <TableCell className="font-medium truncate max-w-xs">
                        {q.questionText}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{q.type.replace('_', ' ')}</Badge>
                      </TableCell>
                      <TableCell className="capitalize">
                        {q.tags.join(', ')}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center">
                      No questions in your bank.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
