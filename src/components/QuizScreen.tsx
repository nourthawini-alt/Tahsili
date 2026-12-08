import React from 'react';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { PracticeTest, SubjectConfig } from '../types/quiz';
import { getQuestionPoints } from '../utils/quizLogic';
import { QuestionDiagram } from './QuestionDiagram';
import { RichSciText } from './RichSciText';

interface QuizScreenProps {
  subject: SubjectConfig;
  test: PracticeTest;
  currentIndex: number;
  selectedOption: number | null;
  livePoints: number;
  onSelectOption: (optionIndex: number) => void;
  onNext: () => void;
  onBackToTests: () => void;
}

const OPTION_LETTERS = ['أ', 'ب', 'ج', 'د'] as const;

export const QuizScreen: React.FC<QuizScreenProps> = ({
  subject,
  test,
  currentIndex,
  selectedOption,
  livePoints,
  onSelectOption,
  onNext,
  onBackToTests,
}) => {
  const question = test.questions[currentIndex];
  const questionPoints = getQuestionPoints(question);
  const totalQuestions = test.questions.length;
  const isAnswered = selectedOption !== null;
  const isCorrect = isAnswered && selectedOption === question.correctIndex;
  const isLast = currentIndex === totalQuestions - 1;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
          <span className="text-blue-800">{subject.name}</span>
          <span aria-hidden="true" className="text-slate-400">
            -
          </span>
          <span>{test.title}</span>
        </div>

        <div className="flex items-center gap-3 text-sm font-bold text-slate-700 tabular-nums">
          <span>
            النقاط:{' '}
            <span className="font-mono text-blue-700" data-testid="live-points">
              {livePoints}
            </span>
          </span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span>
            السؤال <span>{currentIndex + 1}</span> من <span>{totalQuestions}</span>
          </span>
        </div>
      </div>

      <div
        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={currentIndex + 1}
        aria-valuemin={1}
        aria-valuemax={totalQuestions}
        aria-label="تقدم الاختبار"
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-200"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-bold leading-relaxed text-slate-900">
          <RichSciText text={question.text} />
        </h2>

        {question.diagram && <QuestionDiagram diagram={question.diagram} />}

        <div className="mt-5 space-y-3" role="radiogroup" aria-label="خيارات الإجابة">
          {question.options.map((optionText, idx) => {
            const isSelected = selectedOption === idx;
            const isOptionCorrect = idx === question.correctIndex;

            let optionClasses =
              'border-slate-200 bg-slate-50 text-slate-900 hover:border-blue-500 hover:bg-blue-50';
            if (isAnswered) {
              if (isOptionCorrect) {
                optionClasses =
                  'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold';
              } else if (isSelected && !isOptionCorrect) {
                optionClasses =
                  'border-red-600 bg-red-50 text-red-950 font-bold';
              } else {
                optionClasses =
                  'border-slate-200 bg-slate-50/60 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectOption(idx)}
                className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-right text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-default cursor-pointer ${optionClasses}`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-slate-500">
                    {OPTION_LETTERS[idx]}.
                  </span>
                  <span dir="auto" className="text-start">
                    <RichSciText text={optionText} />
                  </span>
                </div>

                {isAnswered && isOptionCorrect && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>صحيحة</span>
                  </span>
                )}
                {isAnswered && isSelected && !isOptionCorrect && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700 shrink-0">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    <span>اختيارك</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-5 space-y-3">
            <div
              role="status"
              className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>إجابة صحيحة (+ {questionPoints} نقاط)</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-red-600 shrink-0" aria-hidden="true" />
                  <span>
                    إجابة خاطئة (0 نقطة) — الإجابة الصحيحة هي الخيار ({OPTION_LETTERS[question.correctIndex]}).
                  </span>
                </>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
              <strong className="text-slate-900">الشرح: </strong>
              <RichSciText text={question.explanation} />
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {isAnswered && (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-base font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isLast ? 'عرض النتيجة' : 'السؤال التالي'}</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={onBackToTests}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
          >
            العودة للاختبارات
          </button>
        </div>
      </div>
    </section>
  );
};
