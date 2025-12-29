'use client';

import { motion } from 'framer-motion';
import { GradeInfo } from '@/types/quiz';

interface GradeBadgeProps {
  gradeInfo: GradeInfo;
}

export default function GradeBadge({ gradeInfo }: GradeBadgeProps) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${gradeInfo.bgColor} ${gradeInfo.borderColor} border-2`}
    >
      <motion.span
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-2xl"
      >
        {getGradeEmoji(gradeInfo.grade)}
      </motion.span>
      <span className={`text-xl font-bold ${gradeInfo.color}`}>
        {gradeInfo.label}
      </span>
    </motion.div>
  );
}

function getGradeEmoji(grade: string): string {
  const emojis: Record<string, string> = {
    beginner: '🌱',
    basic: '🌿',
    intermediate: '🌳',
    advanced: '🚀',
    expert: '🏆',
  };
  return emojis[grade] || '📊';
}
