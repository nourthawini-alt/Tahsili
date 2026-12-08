import React, { useState } from 'react';
import { ChevronDown, Lock, LogIn } from 'lucide-react';
import { validateStudentName, verifyAdminPassword } from '../utils/quizLogic';

interface LoginScreenProps {
  onStudentLogin: (name: string) => void;
  onAdminLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onStudentLogin,
  onAdminLogin,
}) => {
  const [studentName, setStudentName] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState<string | null>(null);

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateStudentName(studentName);
    if (!res.valid) {
      setLoginError(res.error ?? 'يرجى التحقق من الاسم.');
      return;
    }
    setLoginError(null);
    onStudentLogin(res.normalized);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = verifyAdminPassword(adminPassword);
    if (!res.valid) {
      setAdminError(res.error ?? 'كلمة السر غير صحيحة.');
      return;
    }
    setAdminError(null);
    setAdminPassword('');
    onAdminLogin();
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">تسجيل الدخول</h2>
        <p className="mt-1.5 text-sm text-slate-600">
          أدخل اسمك الكامل للبدء في التدريب وحفظ نتائج اختباراتك على هذا المتصفح.
        </p>
      </div>

      {loginError && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
        >
          {loginError}
        </div>
      )}

      <form onSubmit={handleStudentSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="studentName"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            الاسم
          </label>
          <input
            id="studentName"
            type="text"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              if (loginError) setLoginError(null);
            }}
            placeholder="اكتب اسمك هنا"
            autoComplete="name"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-base font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LogIn className="h-4 w-4" aria-hidden="true" />
          <span>دخول</span>
        </button>
      </form>

      <div className="mt-8 border-t border-slate-200 pt-6">
        <button
          type="button"
          aria-expanded={adminOpen}
          onClick={() => {
            setAdminOpen((prev) => !prev);
            setAdminError(null);
          }}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-slate-700 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg px-2 py-1 cursor-pointer"
        >
          <Lock className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <span>دخول المشرف</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              adminOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {adminOpen && (
          <form onSubmit={handleAdminSubmit} className="mt-4 space-y-4">
            {adminError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
              >
                {adminError}
              </div>
            )}

            <div>
              <label
                htmlFor="adminPassword"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                كلمة سر المشرف
              </label>
              <input
                id="adminPassword"
                type="password"
                value={adminPassword}
                onChange={(e) => {
                  setAdminPassword(e.target.value);
                  if (adminError) setAdminError(null);
                }}
                placeholder="أدخل كلمة سر المشرف"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-slate-700 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              عرض الزوار والنتائج
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
