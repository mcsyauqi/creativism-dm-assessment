import { QuizAnswer, Grade, GradeInfo, AssessmentResult, CategoryScore } from '@/types/quiz';
import { quizQuestions, gradeInfoMap } from '@/data/quizQuestions';

export function calculateTotalScore(answers: QuizAnswer[]): number {
  return answers.reduce((total, answer) => total + answer.points, 0);
}

export function getMaxPossibleScore(): number {
  return quizQuestions.reduce((total, question) => {
    const maxPoints = Math.max(...question.options.map(opt => opt.points));
    return total + maxPoints;
  }, 0);
}

export function getGrade(score: number): Grade {
  if (score <= 20) return 'beginner';
  if (score <= 40) return 'basic';
  if (score <= 60) return 'intermediate';
  if (score <= 80) return 'advanced';
  return 'expert';
}

export function getGradeInfo(grade: Grade): GradeInfo {
  return gradeInfoMap[grade];
}

export function calculateCategoryScores(answers: QuizAnswer[]): CategoryScore[] {
  const categoryMap = new Map<string, { score: number; maxScore: number }>();

  answers.forEach(answer => {
    const question = quizQuestions.find(q => q.id === answer.questionId);
    if (question) {
      const maxPoints = Math.max(...question.options.map(opt => opt.points));
      const current = categoryMap.get(answer.category) || { score: 0, maxScore: 0 };
      categoryMap.set(answer.category, {
        score: current.score + answer.points,
        maxScore: current.maxScore + maxPoints,
      });
    }
  });

  return Array.from(categoryMap.entries()).map(([category, { score, maxScore }]) => ({
    category,
    score,
    maxScore,
    percentage: Math.round((score / maxScore) * 100),
  }));
}

export function getStrongestAreas(categoryScores: CategoryScore[], count: number = 3): string[] {
  return categoryScores
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, count)
    .filter(cat => cat.percentage >= 50)
    .map(cat => cat.category);
}

export function getWeakestAreas(categoryScores: CategoryScore[], count: number = 3): string[] {
  return categoryScores
    .sort((a, b) => a.percentage - b.percentage)
    .slice(0, count)
    .filter(cat => cat.percentage < 70)
    .map(cat => cat.category);
}

export function calculateAssessmentResult(answers: QuizAnswer[]): AssessmentResult {
  const totalScore = calculateTotalScore(answers);
  const maxScore = getMaxPossibleScore();
  const percentage = Math.round((totalScore / maxScore) * 100);
  const grade = getGrade(totalScore);
  const gradeInfo = getGradeInfo(grade);
  const categoryScores = calculateCategoryScores(answers);
  const strongestAreas = getStrongestAreas(categoryScores);
  const weakestAreas = getWeakestAreas(categoryScores);

  return {
    totalScore,
    maxScore,
    percentage,
    grade,
    gradeInfo,
    answers,
    categoryScores,
    strongestAreas,
    weakestAreas,
  };
}

export function getGradeColor(grade: Grade): string {
  const colors: Record<Grade, string> = {
    beginner: '#EF4444',
    basic: '#F97316',
    intermediate: '#EAB308',
    advanced: '#84CC16',
    expert: '#22C55E',
  };
  return colors[grade];
}
