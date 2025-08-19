export type Client = {
  id: string;
  name: string;
  status: 'Active' | 'Inactive';
  userCount: number;
  createdAt: string;
};

export type Student = {
  id: string;
  name: string;
  email: string;
  batch: string;
};

export type Tutor = {
  id: string;
  name: string;
  email: string;
  assignedBatches: number;
};

export type Exam = {
  id: string;
  title: string;
  batch: string;
  date: string;
  status: 'Upcoming' | 'Completed' | 'Ongoing';
};

export type Question = {
  id: string;
  text: string;
  type: 'MCQ' | 'Descriptive' | 'Coding';
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
};

export type Result = {
    id: string;
    examTitle: string;
    date: string;
    score: number;
    total: number;
};
