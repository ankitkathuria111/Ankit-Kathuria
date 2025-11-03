export enum Subject {
  FR = "Financial Reporting",
  AFM = "Advanced Financial Management",
  AUDIT = "Advanced Auditing, Assurance & Professional Ethics",
  REVISION = "Revision",
  MOCK_TEST = "Mock Test"
}

export const SubjectColors: Record<Subject, string> = {
    [Subject.FR]: 'bg-blue-500',
    [Subject.AFM]: 'bg-purple-500',
    [Subject.AUDIT]: 'bg-red-500',
    [Subject.REVISION]: 'bg-indigo-500',
    [Subject.MOCK_TEST]: 'bg-pink-500'
};


export interface StudyTask {
  subject: Subject;
  topic: string;
}

export interface StudyDay {
  day: number;
  tasks: StudyTask[];
  isRevisionDay?: boolean;
}

export interface MockTest {
  id: string;
  subject: Subject;
  date: string;
}

export enum ConfidenceLevel {
  Low = "Low",
  Medium = "Medium",
  High = "High",
}

export interface DailyAssessment {
    [day: number]: ConfidenceLevel;
}

export interface CompletedTasks {
    [key: string]: boolean;
}

export type ViewType = 'dashboard' | 'plan' | 'tests';