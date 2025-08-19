"use client"
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { mockQuestionBank } from '@/lib/mock-data';
import { ChevronLeft, ChevronRight, FileUp, Clock } from 'lucide-react';

const examQuestions = mockQuestionBank;

function MCQ({ question, options }) {
  return (
    <RadioGroup>
      {options.map((option, index) => (
        <div key={index} className="flex items-center space-x-2">
          <RadioGroupItem value={option} id={`q-opt-${index}`} />
          <Label htmlFor={`q-opt-${index}`}>{option}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}

function Descriptive() {
  return (
    <div className="space-y-4">
      <Textarea placeholder="Type your answer here..." rows={10} />
      <div className="flex items-center gap-2">
        <FileUp className="h-4 w-4 text-muted-foreground" />
        <Input type="file" className="max-w-xs" />
      </div>
      <p className="text-xs text-muted-foreground">You can upload supporting files/images if needed.</p>
    </div>
  )
}

function Coding() {
  return (
    <Textarea
      placeholder={`function solve() {\n  // Write your code here\n}`}
      rows={15}
      className="bg-muted font-mono text-sm"
    />
  )
}

function ExamTimer() {
  const [timeLeft, setTimeLeft] = useState(90 * 60); // 90 minutes in seconds

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex items-center gap-2 font-medium text-lg">
      <Clock className="h-5 w-5" />
      <span>{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
    </div>
  )
}

export default function ExamPage({ params }: { params: { id: string }}) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const question = examQuestions[currentQuestionIndex];

  const renderQuestion = () => {
    switch (question.type) {
      case 'MCQ':
        return <MCQ question={question.text} options={['Option A', 'Option B', 'Option C', 'Option D']} />;
      case 'Descriptive':
        return <Descriptive />;
      case 'Coding':
        return <Coding />;
      default:
        return null;
    }
  }

  const handleNext = () => {
    setCurrentQuestionIndex(prev => Math.min(prev + 1, examQuestions.length - 1));
  }

  const handlePrev = () => {
    setCurrentQuestionIndex(prev => Math.max(prev - 1, 0));
  }

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.24))]">
       <div className="flex items-center justify-between mb-4">
        <div>
            <h1 className="text-2xl font-bold font-headline">Mid-Term: Data Structures</h1>
            <p className="text-muted-foreground">Exam ID: {params.id}</p>
        </div>
        <ExamTimer />
      </div>

      <div className="flex-1 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
            <Card className="h-full">
                <CardHeader>
                    <CardTitle>Questions</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                    {examQuestions.map((q, index) => (
                        <Button 
                            key={q.id}
                            variant={index === currentQuestionIndex ? 'secondary' : 'ghost'}
                            className="justify-start"
                            onClick={() => setCurrentQuestionIndex(index)}
                        >
                            Q{index + 1}: {q.type}
                        </Button>
                    ))}
                </CardContent>
            </Card>
        </div>

        <div className="md:col-span-2">
            <Card className="h-full">
                <CardHeader>
                    <CardTitle>Question {currentQuestionIndex + 1} of {examQuestions.length}</CardTitle>
                    <p className="text-lg text-foreground pt-2">{question.text}</p>
                </CardHeader>
                <CardContent>
                    {renderQuestion()}
                </CardContent>
            </Card>
        </div>
      </div>
      
      <div className="mt-6 flex justify-between items-center">
        <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
            <ChevronLeft className="h-4 w-4 mr-2" /> Previous
        </Button>
        <Button variant="destructive">Submit Exam</Button>
        <Button onClick={handleNext} disabled={currentQuestionIndex === examQuestions.length - 1}>
            Next <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
