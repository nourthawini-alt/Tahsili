import React, { useState } from 'react';
import { ArrowRight, Trash2, Users } from 'lucide-react';
import { VisitorRecord } from '../types/quiz';
import { formatArabicDateTime } from '../utils/quizLogic';

interface AdminPanelProps {
  visitors: VisitorRecord[];
  onClearAll: () => void;
  onBack: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  visitors,
  onClearAll,
  onBack,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  const totalAttempts = visitors.reduce((sum, v) => sum + v.attempts.length, 0);
  const averagePercentage =
    totalAttempts > 0
      ? Math.round(
          visitors
            .flatMap((v) => v.attempts)
            .reduce((sum, a) => sum + a.percentage, 0) / totalAttempts,
        )
      : 0;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">لوحة المشرف</h2>
          <p className="mt-1 text-sm text-slate-600">
            سجل الطلاب الذين دخلوا الموقع من هذا المتصفح ونتائج اختباراتهم.
          </p>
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

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
        <span>
          إجمالي الطلاب:{' '}
          <strong className="font-mono tabular-nums text-slate-900">
            {visitors.length}
          </strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          الاختبارات المكتملة:{' '}
          <strong className="font-mono tabular-nums text-slate-900">
            {totalAttempts}
          </strong>
        </span>
        {totalAttempts > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span>
              متوسط الدرجات:{' '}
              <strong dir="ltr" className="inline-block font-mono tabular-nums text-blue-700">
                {averagePercentage}%
              </strong>
            </span>
          </>
        )}
      </div>

      <div className="mt-6">
        {visitors.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
            <Users className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-base font-semibold text-slate-700">
              لا توجد سجلات طلاب حتى الآن
            </p>
            <p className="mt-1 text-sm text-slate-500">
              ستظهر أسماء الطلاب ونتائجهم هنا تلقائيًا بعد تسجيل الدخول وإتمام الاختبارات.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {visitors.map((visitor) => (
              <div key={visitor.id} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {visitor.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>
                        آخر دخول: {formatArabicDateTime(visitor.lastLoginAt)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        مرات الدخول: {visitor.loginCount}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        الاختبارات: {visitor.attempts.length}
                      </span>
                    </div>
                  </div>
                </div>

                {visitor.attempts.length > 0 ? (
                  <ul className="mt-3 space-y-2 pr-2">
                    {visitor.attempts.map((attempt) => (
                      <li
                        key={attempt.id}
                        className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-700"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-slate-900">
                            {attempt.subjectName}
                          </span>
                          <span aria-hidden="true" className="text-slate-400">
                            /
                          </span>
                          <span>{attempt.testTitle}</span>
                          <span aria-hidden="true" className="text-slate-400">
                            ·
                          </span>
                          <span className="text-xs text-slate-500">
                            {formatArabicDateTime(attempt.completedAt)}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 font-mono font-bold tabular-nums text-blue-700">
                          {typeof attempt.points === 'number' &&
                            typeof attempt.maxPoints === 'number' && (
                              <>
                                <span>
                                  {attempt.points} <span className="font-sans">من</span>{' '}
                                  {attempt.maxPoints}{' '}
                                  <span className="font-sans">نقطة</span>
                                </span>
                                <span aria-hidden="true" className="text-slate-400">
                                  ·
                                </span>
                              </>
                            )}
                          <span dir="ltr">
                            {attempt.score} / {attempt.total} ({attempt.percentage}%)
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-slate-500">
                    لم يكمل أي اختبار بعد.
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {visitors.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>حذف كل السجلات</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-red-700">
                هل أنت متأكد من حذف جميع سجلات الطلاب؟
              </span>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setConfirmClear(false);
                }}
                className="inline-flex min-h-[40px] items-center rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                نعم، احذف السجلات
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                إلغاء
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
