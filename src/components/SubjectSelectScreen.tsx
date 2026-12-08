import React from 'react';
import { Atom, Calculator, Dna, FlaskConical, LogOut } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { SubjectId, VisitorRecord } from '../types/quiz';
import { getBestAttemptForTest } from '../utils/quizLogic';

interface SubjectSelectScreenProps {
  studentName: string;
  visitors: VisitorRecord[];
  onSelectSubject: (subjectId: SubjectId) => void;
  onLogout: () => void;
}

const SUBJECT_ICONS: Record<SubjectId, React.ReactNode> = {
  math: <Calculator className="h-5 w-5 text-blue-700" aria-hidden="true" />,
  physics: <Atom className="h-5 w-5 text-blue-700" aria-hidden="true" />,
  chemistry: <FlaskConical className="h-5 w-5 text-blue-700" aria-hidden="true" />,
  biology: <Dna className="h-5 w-5 text-blue-700" aria-hidden="true" />,
};

export const SubjectSelectScreen: React.FC<SubjectSelectScreenProps> = ({
  studentName,
  visitors,
  onSelectSubject,
  onLogout,
}) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="text-base font-bold text-slate-800">
          أهلًا، <span className="text-blue-700">{studentName}</span>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>تسجيل خروج</span>
        </button>
      </div>

      <div className="mt-6">
        <h2 className="text-2xl font-bold text-slate-900">اختر المادة</h2>
        <p className="mt-1 text-sm text-slate-600">
          اختر إحدى المواد الدراسية الأربعة للبدء بالتدريب على أسئلة الاختبار التحصيلي.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SUBJECTS.map((subject) => {
          const totalQuestions = subject.tests.reduce(
            (acc, t) => acc + t.questions.length,
            0,
          );
          const completedTests = subject.tests.filter((t) =>
            Boolean(getBestAttemptForTest(visitors, studentName, subject.id, t.id)),
          ).length;

          return (
            <button
              key={subject.id}
              type="button"
              onClick={() => onSelectSubject(subject.id)}
              className="group flex flex-col justify-between rounded-xl border border-blue-200 bg-blue-50/70 p-5 text-right transition-all duration-150 hover:border-blue-700 hover:bg-blue-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xl font-bold text-blue-950 group-hover:text-white">
                    {subject.name}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-blue-100">
                    {SUBJECT_ICONS[subject.id]}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 group-hover:text-blue-100">
                  {subject.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 group-hover:text-blue-200">
                <span className="tabular-nums">{subject.tests.length} اختبارات</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{totalQuestions} سؤالًا</span>
                {completedTests > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-bold text-blue-800 group-hover:text-white">
                      أُنجز {completedTests} من {subject.tests.length}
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
