'use client';

import { motion } from 'framer-motion';
import { CategoryScore } from '@/types/quiz';
import { categoryIcons } from '@/data/quizQuestions';

interface CategoryBreakdownProps {
  categoryScores: CategoryScore[];
}

export default function CategoryBreakdown({ categoryScores }: CategoryBreakdownProps) {
  const getBarColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-lime-500';
    if (percentage >= 40) return 'bg-yellow-500';
    if (percentage >= 20) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        Breakdown per Kategori
      </h3>
      {categoryScores.map((category, index) => {
        const icon = categoryIcons[category.category] || '📋';
        return (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-2"
          >
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <span>{icon}</span>
                {category.category}
              </span>
              <span className="text-sm font-semibold text-gray-600">
                {category.score}/{category.maxScore} ({category.percentage}%)
              </span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${getBarColor(category.percentage)}`}
                initial={{ width: 0 }}
                animate={{ width: `${category.percentage}%` }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
