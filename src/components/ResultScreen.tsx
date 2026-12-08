import React from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { PracticeTest, SubjectConfig } from '../types/quiz';
import { QuizResultSummary } from '../utils/quizLogic';
import { RichSciText } from './RichSciText';

interface ResultScreenProps {
  subject: SubjectConfig;
  test: PracticeTest;
  result: QuizResultSummary;
  onRestart: () => void;
  onChooseAnotherTest: () => void;
  onGoHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  subject,
  test,
  result,
  onRestart,
  onChooseAnotherTest,
  onGoHome,
}) => {
  const wrongCount = result.answeredCount - result.score;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 border border-blue-100">
          <Award className="h-6 w-6" aria-hidden="true" />
        </div>

        <h2 className="mt-4 text-2xl font-bold text-slate-900">انتهى الاختبار</h2>

        <div className="mt-4 text-4xl sm:text-5xl font-bold text-blue-700 tabular-nums">
          <span className="font-mono">{result.points}</span>{' '}
          <span className="text-2xl sm:text-3xl font-bold text-slate-600">من</span>{' '}
          <span className="font-mono">{result.maxTotalPoints}</span>{' '}
          <span className="text-2xl sm:text-3xl font-bold">نقطة</span>
        </div>

        <p className="mt-3 text-base font-medium text-slate-700">
          أجبت بشكل صحيح على{' '}
          <strong className="font-mono tabular-nums text-slate-900">{result.score}</strong>{' '}
          من{' '}
          <strong className="font-mono tabular-nums text-slate-900">{result.total}</strong>{' '}
          سؤال (
          <span dir="ltr" className="inline-block font-mono tabular-nums">
            {result.percentage}%
          </span>
          ) في {subject.name} – {test.title}
        </p>

        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
          {result.message}
        </p>

        <div
          id="pointsSummary"
          className="mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-slate-200 py-4 text-sm text-slate-700 tabular-nums"
        >
          <div>
            <strong>إجمالي النقاط المكتسبة:</strong>{' '}
            <span className="font-mono font-bold text-blue-700">
              {result.points}
            </span>{' '}
            من{' '}
            <span className="font-mono font-bold text-blue-700">
              {result.maxTotalPoints}
            </span>{' '}
            نقطة
          </div>
          <span aria-hidden="true" className="hidden sm:inline text-slate-300">
            ·
          </span>
          <div>
            <strong>عدد الأسئلة المجابة:</strong>{' '}
            <span className="font-mono font-semibold">
              {result.answeredCount} من {result.total}
            </span>
          </div>
          <span aria-hidden="true" className="hidden sm:inline text-slate-300">
            ·
          </span>
          <div>
            <strong>الإجابات الصحيحة:</strong>{' '}
            <span className="font-mono font-bold text-emerald-700">{result.score}</span>
            <span aria-hidden="true" className="mx-2 text-slate-300">
              |
            </span>
            <strong>الخاطئة:</strong>{' '}
            <span className="font-mono font-bold text-red-700">{wrongCount}</span>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-base font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>إعادة الاختبار</span>
          </button>

          <button
            type="button"
            onClick={onChooseAnotherTest}
            className="inline-flex min-h-[44px] items-center rounded-xl bg-slate-700 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            اختيار اختبار آخر
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
          >
            المواد الدراسية
          </button>
        </div>
      </div>

      {result.answeredHistory.length > 0 && (
        <div id="answersReview" className="mt-9 border-t border-slate-200 pt-7 text-right">
          <h3 className="mb-4 text-lg font-bold text-slate-900">
            تفصيل نقاط كل سؤال:
          </h3>

          <div className="space-y-3">
            {result.answeredHistory.map((item) => (
              <article
                key={item.questionId}
                className={`rounded-xl border p-4 ${
                  item.isCorrect
                    ? 'border-emerald-200 bg-emerald-50/70'
                    : 'border-red-200 bg-red-50/70'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                    <span className="font-bold">سؤال {item.num}: </span>
                    <RichSciText text={item.question} />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold tabular-nums shrink-0 ${
                      item.isCorrect ? 'text-emerald-800' : 'text-red-800'
                    }`}
                  >
                    {item.isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
                    )}
                    <span dir="ltr" className="font-mono">
                      +{item.earned}
                    </span>
                    <span>من {item.maxPoints} نقاط</span>
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-800">
                  <span>
                    إجابتك:{' '}
                    <strong dir="auto" className="inline-block">
                      <RichSciText text={item.selected} />
                    </strong>
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    —
                  </span>
                  <span>
                    الصحيحة:{' '}
                    <strong dir="auto" className="inline-block text-emerald-900">
                      <RichSciText text={item.correctOption} />
                    </strong>
                  </span>
                </div>

                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  <RichSciText text={item.explanation} />
                </p>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
