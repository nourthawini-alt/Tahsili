export type SubjectId = 'math' | 'physics' | 'chemistry' | 'biology';

export type DiagramKind =
  | 'right-triangle'
  | 'parallel-lines-angle'
  | 'circle-inscribed-angle'
  | 'parabola-vertex'
  | 'series-resistors'
  | 'parallel-resistors'
  | 'wave-diagram'
  | 'inclined-plane'
  | 'reaction-energy'
  | 'bohr-atom'
  | 'galvanic-cell'
  | 'plant-cell'
  | 'dna-pairing'
  | 'energy-pyramid';

export interface DiagramSpec {
  kind: DiagramKind;
  caption: string;
  values?: Record<string, string>;
}

export interface Question {
  id: string;
  text: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  points?: number;
  diagram?: DiagramSpec;
}

export interface PracticeTest {
  id: number;
  title: string;
  questions: Question[];
}

export interface SubjectConfig {
  id: SubjectId;
  name: string;
  englishName: string;
  description: string;
  tests: PracticeTest[];
}

export interface TestAttempt {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  testId: number;
  testTitle: string;
  score: number;
  total: number;
  points?: number;
  maxPoints?: number;
  percentage: number;
  completedAt: string;
}

export interface VisitorRecord {
  id: string;
  name: string;
  firstLoginAt: string;
  lastLoginAt: string;
  loginCount: number;
  attempts: TestAttempt[];
}

export type AppScreen = 'login' | 'admin' | 'home' | 'tests' | 'quiz' | 'result';
