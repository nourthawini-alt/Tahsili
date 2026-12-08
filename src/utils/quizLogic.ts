import { Question, SubjectId, TestAttempt, VisitorRecord } from '../types/quiz';

export const DEFAULT_POINTS = 10;
export const ADMIN_PASSCODE = 'tahsili2026';
export const STORAGE_KEY_VISITORS = 'tahsili_visitors_v1';
export const STORAGE_KEY_CURRENT_STUDENT = 'tahsili_current_student_v1';

export interface NameValidationResult {
  valid: boolean;
  normalized: string;
  error?: string;
}

export function validateStudentName(name: string): NameValidationResult {
  const normalized = name.trim().replace(/\s+/g, ' ');
  if (!normalized) {
    return {
      valid: false,
      normalized: '',
      error: 'الرجاء إدخال اسمك أولًا للمتابعة.',
    };
  }
  if (normalized.length < 2) {
    return {
      valid: false,
      normalized,
      error: 'يجب أن يتكون الاسم من حرفين على الأقل.',
    };
  }
  return {
    valid: true,
    normalized,
  };
}

export interface AdminAuthResult {
  valid: boolean;
  error?: string;
}

export function verifyAdminPassword(password: string): AdminAuthResult {
  const trimmed = password.trim();
  if (!trimmed) {
    return {
      valid: false,
      error: 'الرجاء إدخال كلمة سر المشرف.',
    };
  }
  if (trimmed !== ADMIN_PASSCODE) {
    return {
      valid: false,
      error: 'كلمة سر المشرف غير صحيحة.',
    };
  }
  return { valid: true };
}

export function getQuestionPoints(question: Question): number {
  return typeof question.points === 'number' ? question.points : DEFAULT_POINTS;
}

export function evaluateAnswer(question: Question, selectedIndex: number) {
  const maxPoints = getQuestionPoints(question);
  const isCorrect = selectedIndex === question.correctIndex;
  return {
    isCorrect,
    correctIndex: question.correctIndex,
    earned: isCorrect ? maxPoints : 0,
    maxPoints,
  };
}

export type ResultTier = 'excellent' | 'good' | 'fair' | 'needs-practice';

export interface AnsweredHistoryItem {
  num: number;
  questionId: string;
  question: string;
  selected: string;
  correctOption: string;
  isCorrect: boolean;
  earned: number;
  maxPoints: number;
  explanation: string;
}

export interface QuizResultSummary {
  score: number;
  total: number;
  points: number;
  maxTotalPoints: number;
  answeredCount: number;
  percentage: number;
  message: string;
  tier: ResultTier;
  answeredHistory: AnsweredHistoryItem[];
}

export function calculateLivePoints(
  answers: Array<number | null>,
  questions: Question[],
): number {
  let totalPoints = 0;
  for (let i = 0; i < questions.length; i += 1) {
    const selected = answers[i];
    if (selected !== null && selected !== undefined && selected === questions[i]?.correctIndex) {
      totalPoints += getQuestionPoints(questions[i]);
    }
  }
  return totalPoints;
}

export function calculateQuizResult(
  answers: Array<number | null>,
  questions: Question[],
): QuizResultSummary {
  const total = questions.length;
  let score = 0;
  let points = 0;
  let maxTotalPoints = 0;
  const answeredHistory: AnsweredHistoryItem[] = [];

  for (let i = 0; i < total; i += 1) {
    const q = questions[i];
    if (!q) continue;
    const maxPoints = getQuestionPoints(q);
    maxTotalPoints += maxPoints;

    const sel = answers[i];
    if (sel !== null && sel !== undefined) {
      const isCorrect = sel === q.correctIndex;
      const earned = isCorrect ? maxPoints : 0;
      if (isCorrect) {
        score += 1;
        points += maxPoints;
      }
      answeredHistory.push({
        num: i + 1,
        questionId: q.id,
        question: q.text,
        selected: q.options[sel] ?? '',
        correctOption: q.options[q.correctIndex] ?? '',
        isCorrect,
        earned,
        maxPoints,
        explanation: q.explanation,
      });
    }
  }

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  const base = {
    score,
    total,
    points,
    maxTotalPoints,
    answeredCount: answeredHistory.length,
    percentage,
    answeredHistory,
  };

  if (percentage >= 90) {
    return {
      ...base,
      tier: 'excellent',
      message: 'أداء ممتاز! مستواك متقدم جدًا ومستعد لاختبار التحصيلي بثقة.',
    };
  }
  if (percentage >= 75) {
    return {
      ...base,
      tier: 'good',
      message: 'أداء جيد جدًا! واصل التدريب على النقاط التي أخطأت فيها للوصول للدرجة الكاملة.',
    };
  }
  if (percentage >= 50) {
    return {
      ...base,
      tier: 'fair',
      message: 'بداية جيدة! راجع الشروحات وأعد المحاولة لتعزيز إتقانك للمفاهيم.',
    };
  }
  return {
    ...base,
    tier: 'needs-practice',
    message: 'تحتاج إلى مزيد من المراجعة والتدريب، استعن بشروحات الأسئلة وأعد الاختبار.',
  };
}

export function recordStudentLogin(
  visitors: VisitorRecord[],
  studentName: string,
  nowIso: string = new Date().toISOString(),
): VisitorRecord[] {
  const normalized = studentName.trim().replace(/\s+/g, ' ');
  const existingIndex = visitors.findIndex(
    (v) => v.name.toLowerCase() === normalized.toLowerCase(),
  );

  if (existingIndex >= 0) {
    const existing = visitors[existingIndex];
    const updated: VisitorRecord = {
      ...existing,
      lastLoginAt: nowIso,
      loginCount: existing.loginCount + 1,
    };
    const next = [...visitors];
    next.splice(existingIndex, 1);
    return [updated, ...next];
  }

  const created: VisitorRecord = {
    id: `student-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: normalized,
    firstLoginAt: nowIso,
    lastLoginAt: nowIso,
    loginCount: 1,
    attempts: [],
  };

  return [created, ...visitors];
}

export function recordTestAttempt(
  visitors: VisitorRecord[],
  studentName: string,
  attempt: Omit<TestAttempt, 'id'>,
): VisitorRecord[] {
  const normalized = studentName.trim().replace(/\s+/g, ' ');
  const fullAttempt: TestAttempt = {
    ...attempt,
    id: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  };

  const existingIndex = visitors.findIndex(
    (v) => v.name.toLowerCase() === normalized.toLowerCase(),
  );

  if (existingIndex >= 0) {
    const next = [...visitors];
    const existing = next[existingIndex];
    next[existingIndex] = {
      ...existing,
      lastLoginAt: attempt.completedAt,
      attempts: [fullAttempt, ...existing.attempts],
    };
    return next;
  }

  const created: VisitorRecord = {
    id: `student-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: normalized,
    firstLoginAt: attempt.completedAt,
    lastLoginAt: attempt.completedAt,
    loginCount: 1,
    attempts: [fullAttempt],
  };

  return [created, ...visitors];
}

export function getBestAttemptForTest(
  visitors: VisitorRecord[],
  studentName: string,
  subjectId: SubjectId,
  testId: number,
): TestAttempt | null {
  const normalized = studentName.trim().replace(/\s+/g, ' ');
  const visitor = visitors.find(
    (v) => v.name.toLowerCase() === normalized.toLowerCase(),
  );
  if (!visitor) return null;

  const matching = visitor.attempts.filter(
    (a) => a.subjectId === subjectId && a.testId === testId,
  );
  if (matching.length === 0) return null;

  return matching.reduce((best, current) =>
    current.score > best.score ? current : best,
  );
}

export function loadVisitorsFromStorage(): VisitorRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_VISITORS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveVisitorsToStorage(visitors: VisitorRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY_VISITORS, JSON.stringify(visitors));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearVisitorsStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY_VISITORS);
  } catch {
    // Ignore
  }
}

export function loadCurrentStudent(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY_CURRENT_STUDENT);
  } catch {
    return null;
  }
}

export function saveCurrentStudent(name: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (name) {
      window.localStorage.setItem(STORAGE_KEY_CURRENT_STUDENT, name);
    } else {
      window.localStorage.removeItem(STORAGE_KEY_CURRENT_STUDENT);
    }
  } catch {
    // Ignore
  }
}

export function formatArabicDateTime(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return new Intl.DateTimeFormat('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return iso;
  }
}

export interface TextToken {
  type: 'text' | 'sup' | 'sub';
  value: string;
}

/**
 * Parses safe inline math/chemistry notation such as `x^2`, `10^{-3}`, `H_2O`, `C_6H_{12}O_6`
 * into structured tokens without using raw HTML injection.
 */
export function tokenizeMathChemText(input: string): TextToken[] {
  const tokens: TextToken[] = [];
  const pattern =
    /(\^\{[^}]+\}|\^[0-9]+|\^[+-]|_\{[^}]+\}|_[0-9]+|_[+-]|_(?:eq|total)(?![A-Za-z])|_[a-z](?![A-Za-z]))/g;
  let lastIndex = 0;

  let match: RegExpExecArray | null = pattern.exec(input);
  while (match !== null) {
    if (match.index > lastIndex) {
      tokens.push({
        type: 'text',
        value: input.slice(lastIndex, match.index),
      });
    }

    const raw = match[0];
    const isSup = raw.startsWith('^');
    const inner = raw.slice(1).startsWith('{')
      ? raw.slice(2, -1)
      : raw.slice(1);

    tokens.push({
      type: isSup ? 'sup' : 'sub',
      value: inner,
    });

    lastIndex = match.index + raw.length;
    match = pattern.exec(input);
  }

  if (lastIndex < input.length) {
    tokens.push({
      type: 'text',
      value: input.slice(lastIndex),
    });
  }

  return tokens;
}
