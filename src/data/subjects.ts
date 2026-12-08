import { SubjectConfig, SubjectId } from '../types/quiz';
import { biologyTests } from './biology';
import { chemistryTests } from './chemistry';
import { mathTests } from './math';
import { physicsTests } from './physics';

export const SUBJECTS: SubjectConfig[] = [
  {
    id: 'math',
    name: 'رياضيات',
    englishName: 'Mathematics',
    description: 'الجبر، الهندسة، حساب المثلثات، التفاضل والتكامل، والاحتمالات',
    tests: mathTests,
  },
  {
    id: 'physics',
    name: 'فيزياء',
    englishName: 'Physics',
    description: 'الميكانيكا، الكهرباء والمغناطيسية، الموجات والبصريات، والفيزياء الحديثة',
    tests: physicsTests,
  },
  {
    id: 'chemistry',
    name: 'كيمياء',
    englishName: 'Chemistry',
    description: 'البنية الذرية، التفاعلات والحسابات، الكيمياء العضوية، والاتزان والأحماض',
    tests: chemistryTests,
  },
  {
    id: 'biology',
    name: 'أحياء',
    englishName: 'Biology',
    description: 'الخلية والوراثة، أجهزة جسم الإنسان، علم البيئة، والتصنيف والنبات',
    tests: biologyTests,
  },
];

export function getSubjectById(id: SubjectId): SubjectConfig {
  const subject = SUBJECTS.find((s) => s.id === id);
  if (!subject) {
    throw new Error(`Unknown subject: ${id}`);
  }
  return subject;
}
