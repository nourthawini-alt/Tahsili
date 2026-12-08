import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { SubjectConfig, VisitorRecord } from '../types/quiz';
import { getBestAttemptForTest } from '../utils/quizLogic';

interface TestsSelectScreenProps {
  subject: SubjectConfig;
  studentName: string;
  visitors: VisitorRecord[];
  onSelectTest: (testId: number) => void;
  onBack: () => void;
}

export const TestsSelectScreen: React.FC<TestsSelectScreenProps> = ({
  subject,
  studentName,
  visitors,
  onSelectTest,
  onBack,
}) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2.5 text-lg font-bold text-slate-900">
          <BookOpen className="h-5 w-5 text-blue-700" aria-hidden="true" />
          <span>{subject.name}</span>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span>رجوع</span>
        </button>
      </div>

      <div className="mt-6">
        <h2 className="text-2xl font-bold text-slate-900">اختر رقم الاختبار</h2>
        <p className="mt-1 text-sm text-slate-600">
          كل اختبار يحتوي على 20 سؤالًا مع تصحيح فوري وشرح لكل سؤال.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {subject.tests.map((test) => {
          const bestAttempt = getBestAttemptForTest(
            visitors,
            studentName,
            subject.id,
            test.id,
          );

          return (
            <button
              key={test.id}
              type="button"
              onClick={() => onSelectTest(test.id)}
              className="group flex flex-col items-start justify-between rounded-xl border border-blue-200 bg-blue-50/70 p-5 text-right transition-all duration-150 hover:border-blue-700 hover:bg-blue-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
            >
              <span className="text-lg font-bold text-blue-950 group-hover:text-white">
                {test.title}
              </span>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 group-hover:text-blue-200">
                <span className="tabular-nums">{test.questions.length} سؤالًا</span>
                {bestAttempt && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-bold text-emerald-700 group-hover:text-emerald-200">
                      أفضل نتيجة: {bestAttempt.score}/{bestAttempt.total}
                    </span>
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
