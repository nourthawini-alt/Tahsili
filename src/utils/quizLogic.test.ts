import assert from 'node:assert/strict';
import test from 'node:test';
import { SUBJECTS } from '../data/subjects';
import { VisitorRecord } from '../types/quiz';
import {
  ADMIN_PASSCODE,
  DEFAULT_POINTS,
  calculateLivePoints,
  calculateQuizResult,
  evaluateAnswer,
  getBestAttemptForTest,
  recordStudentLogin,
  recordTestAttempt,
  tokenizeMathChemText,
  validateStudentName,
  verifyAdminPassword,
} from './quizLogic';

test('all 4 subjects contain 3 tests of 20 valid questions each', () => {
  assert.equal(SUBJECTS.length, 4);
  for (const subject of SUBJECTS) {
    assert.equal(subject.tests.length, 3, `${subject.id} should have 3 tests`);
    for (const practiceTest of subject.tests) {
      assert.equal(
        practiceTest.questions.length,
        20,
        `${subject.id} test ${practiceTest.id} should have 20 questions`,
      );
      const seenIds = new Set<string>();
      for (const q of practiceTest.questions) {
        assert.ok(q.id.length > 0);
        assert.equal(seenIds.has(q.id), false, `Duplicate question id: ${q.id}`);
        seenIds.add(q.id);
        assert.equal(q.options.length, 4);
        assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
        assert.ok(q.explanation.trim().length > 5);
      }
    }
  }
});

test('validateStudentName rejects empty or single-char names and normalizes spacing', () => {
  assert.equal(validateStudentName('').valid, false);
  assert.equal(validateStudentName('   ').valid, false);
  assert.equal(validateStudentName('أ').valid, false);

  const ok = validateStudentName('  سارة   أحمد  ');
  assert.equal(ok.valid, true);
  assert.equal(ok.normalized, 'سارة أحمد');
});

test('verifyAdminPassword validates passcode strictly', () => {
  assert.equal(verifyAdminPassword('').valid, false);
  assert.equal(verifyAdminPassword('wrong').valid, false);
  assert.equal(verifyAdminPassword(ADMIN_PASSCODE).valid, true);
});

test('evaluateAnswer and calculateQuizResult compute exact score, points, and answeredHistory', () => {
  const sampleQuestions = SUBJECTS[0].tests[0].questions;
  const evalOk = evaluateAnswer(sampleQuestions[0], sampleQuestions[0].correctIndex);
  assert.equal(evalOk.isCorrect, true);
  assert.equal(evalOk.earned, DEFAULT_POINTS);
  assert.equal(evalOk.maxPoints, DEFAULT_POINTS);

  const wrongIdx = (sampleQuestions[0].correctIndex + 1) % 4;
  const evalWrong = evaluateAnswer(sampleQuestions[0], wrongIdx);
  assert.equal(evalWrong.isCorrect, false);
  assert.equal(evalWrong.earned, 0);

  const partialAnswers: Array<number | null> = sampleQuestions.map(() => null);
  partialAnswers[0] = sampleQuestions[0].correctIndex;
  partialAnswers[1] = (sampleQuestions[1].correctIndex + 1) % 4;
  assert.equal(calculateLivePoints(partialAnswers, sampleQuestions), DEFAULT_POINTS);

  const allCorrect = sampleQuestions.map((q) => q.correctIndex);
  const resFull = calculateQuizResult(allCorrect, sampleQuestions);
  assert.equal(resFull.score, 20);
  assert.equal(resFull.total, 20);
  assert.equal(resFull.points, 20 * DEFAULT_POINTS);
  assert.equal(resFull.maxTotalPoints, 20 * DEFAULT_POINTS);
  assert.equal(resFull.answeredCount, 20);
  assert.equal(resFull.answeredHistory.length, 20);
  assert.equal(resFull.percentage, 100);
  assert.equal(resFull.tier, 'excellent');

  const halfCorrect = sampleQuestions.map((q, i) => (i < 10 ? q.correctIndex : (q.correctIndex + 1) % 4));
  const resHalf = calculateQuizResult(halfCorrect, sampleQuestions);
  assert.equal(resHalf.score, 10);
  assert.equal(resHalf.points, 100);
  assert.equal(resHalf.answeredHistory.filter((item) => item.isCorrect).length, 10);
  assert.equal(resHalf.percentage, 50);
  assert.equal(resHalf.tier, 'fair');
});

test('visitor login and test attempt tracking preserve and update records', () => {
  let visitors: VisitorRecord[] = [];
  visitors = recordStudentLogin(visitors, 'خالد العتيبي', '2026-12-08T10:00:00.000Z');
  assert.equal(visitors.length, 1);
  assert.equal(visitors[0].loginCount, 1);

  visitors = recordStudentLogin(visitors, 'خالد العتيبي', '2026-12-08T11:00:00.000Z');
  assert.equal(visitors.length, 1);
  assert.equal(visitors[0].loginCount, 2);

  visitors = recordTestAttempt(visitors, 'خالد العتيبي', {
    subjectId: 'math',
    subjectName: 'رياضيات',
    testId: 1,
    testTitle: 'الاختبار 1',
    score: 15,
    total: 20,
    percentage: 75,
    completedAt: '2026-12-08T11:15:00.000Z',
  });

  visitors = recordTestAttempt(visitors, 'خالد العتيبي', {
    subjectId: 'math',
    subjectName: 'رياضيات',
    testId: 1,
    testTitle: 'الاختبار 1',
    score: 18,
    total: 20,
    percentage: 90,
    completedAt: '2026-12-08T11:30:00.000Z',
  });

  const best = getBestAttemptForTest(visitors, 'خالد العتيبي', 'math', 1);
  assert.ok(best);
  assert.equal(best.score, 18);
  assert.equal(visitors[0].attempts.length, 2);
});

test('tokenizeMathChemText parses superscripts and subscripts cleanly', () => {
  const tokens = tokenizeMathChemText('صيغة الماء H_2O وتركيز 10^{-3}');
  assert.deepEqual(tokens, [
    { type: 'text', value: 'صيغة الماء H' },
    { type: 'sub', value: '2' },
    { type: 'text', value: 'O وتركيز 10' },
    { type: 'sup', value: '-3' },
  ]);
});
