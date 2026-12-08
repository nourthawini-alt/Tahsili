import React, { useEffect, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { LoginScreen } from './components/LoginScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { SubjectSelectScreen } from './components/SubjectSelectScreen';
import { TestsSelectScreen } from './components/TestsSelectScreen';
import { getSubjectById } from './data/subjects';
import { AppScreen, SubjectId, VisitorRecord } from './types/quiz';
import {
  calculateLivePoints,
  calculateQuizResult,
  clearVisitorsStorage,
  loadCurrentStudent,
  loadVisitorsFromStorage,
  recordStudentLogin,
  recordTestAttempt,
  saveCurrentStudent,
  saveVisitorsToStorage,
} from './utils/quizLogic';

export default function App() {
  const [visitors, setVisitors] = useState<VisitorRecord[]>(() =>
    loadVisitorsFromStorage(),
  );
  const [currentStudent, setCurrentStudent] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'طالب تجريبي';
      }
    }
    return loadCurrentStudent();
  });

  const [screen, setScreen] = useState<AppScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'home';
      }
    }
    return loadCurrentStudent() ? 'home' : 'login';
  });

  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>('math');
  const [selectedTestId, setSelectedTestId] = useState<number>(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Array<number | null>>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        setVisitors((prev) => {
          const next = recordStudentLogin(prev, 'طالب تجريبي');
          saveVisitorsToStorage(next);
          return next;
        });
      }
    }
  }, []);

  const currentSubject = getSubjectById(selectedSubjectId);
  const currentTest =
    currentSubject.tests.find((t) => t.id === selectedTestId) ??
    currentSubject.tests[0];

  const handleStudentLogin = (name: string) => {
    const nextVisitors = recordStudentLogin(visitors, name);
    setVisitors(nextVisitors);
    saveVisitorsToStorage(nextVisitors);
    saveCurrentStudent(name);
    setCurrentStudent(name);
    setScreen('home');
  };

  const handleLogout = () => {
    saveCurrentStudent(null);
    setCurrentStudent(null);
    setScreen('login');
  };

  const handleAdminLogin = () => {
    setVisitors(loadVisitorsFromStorage());
    setScreen('admin');
  };

  const handleClearVisitors = () => {
    clearVisitorsStorage();
    setVisitors([]);
  };

  const handleSelectSubject = (subjectId: SubjectId) => {
    setSelectedSubjectId(subjectId);
    setScreen('tests');
  };

  const startTest = (testId: number) => {
    const targetTest =
      currentSubject.tests.find((t) => t.id === testId) ?? currentSubject.tests[0];
    setSelectedTestId(targetTest.id);
    setCurrentQuestionIndex(0);
    setAnswers(new Array(targetTest.questions.length).fill(null));
    setScreen('quiz');
  };

  const handleSelectOption = (optionIndex: number) => {
    if (answers[currentQuestionIndex] !== null) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[currentQuestionIndex] = optionIndex;
      return next;
    });
  };

  const handleNextQuestion = () => {
    const total = currentTest.questions.length;
    if (currentQuestionIndex + 1 < total) {
      setCurrentQuestionIndex((prev) => prev + 1);
      return;
    }

    const result = calculateQuizResult(answers, currentTest.questions);
    if (currentStudent) {
      const nextVisitors = recordTestAttempt(visitors, currentStudent, {
        subjectId: currentSubject.id,
        subjectName: currentSubject.name,
        testId: currentTest.id,
        testTitle: currentTest.title,
        score: result.score,
        total: result.total,
        points: result.points,
        maxPoints: result.maxTotalPoints,
        percentage: result.percentage,
        completedAt: new Date().toISOString(),
      });
      setVisitors(nextVisitors);
      saveVisitorsToStorage(nextVisitors);
    }
    setScreen('result');
  };

  const livePoints = calculateLivePoints(answers, currentTest.questions);
  const quizResult = calculateQuizResult(answers, currentTest.questions);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fb] text-slate-900">
      <header className="bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] text-white px-5 py-7 text-center rounded-b-3xl shadow-sm">
        <div className="mx-auto max-w-[900px]">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
            تدريب اختبار تحصيلي
          </h1>
          <p className="mt-2 text-sm sm:text-base text-blue-100">
            سجّل اسمك، ثم اختر المادة والاختبار الذي تريد التدرب عليه
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[900px] flex-1 px-4 sm:px-6 py-6">
        {screen === 'login' && (
          <LoginScreen
            onStudentLogin={handleStudentLogin}
            onAdminLogin={handleAdminLogin}
          />
        )}

        {screen === 'admin' && (
          <AdminPanel
            visitors={visitors}
            onClearAll={handleClearVisitors}
            onBack={() => setScreen('login')}
          />
        )}

        {screen === 'home' && currentStudent && (
          <SubjectSelectScreen
            studentName={currentStudent}
            visitors={visitors}
            onSelectSubject={handleSelectSubject}
            onLogout={handleLogout}
          />
        )}

        {screen === 'tests' && currentStudent && (
          <TestsSelectScreen
            subject={currentSubject}
            studentName={currentStudent}
            visitors={visitors}
            onSelectTest={startTest}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'quiz' && currentStudent && (
          <QuizScreen
            subject={currentSubject}
            test={currentTest}
            currentIndex={currentQuestionIndex}
            selectedOption={answers[currentQuestionIndex] ?? null}
            livePoints={livePoints}
            onSelectOption={handleSelectOption}
            onNext={handleNextQuestion}
            onBackToTests={() => setScreen('tests')}
          />
        )}

        {screen === 'result' && currentStudent && (
          <ResultScreen
            subject={currentSubject}
            test={currentTest}
            result={quizResult}
            onRestart={() => startTest(currentTest.id)}
            onChooseAnotherTest={() => setScreen('tests')}
            onGoHome={() => setScreen('home')}
          />
        )}
      </main>

      <footer className="py-5 text-center text-sm text-slate-500">
        موقع تدريب تحصيلي
      </footer>
    </div>
  );
}
