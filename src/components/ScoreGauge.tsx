'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Grade } from '@/types/quiz';
import { getGradeColor } from '@/lib/scoring';

interface ScoreGaugeProps {
  score: number;
  maxScore: number;
  grade: Grade;
}

export default function ScoreGauge({ score, maxScore, grade }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const percentage = (score / maxScore) * 100;
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const gradeColor = getGradeColor(grade);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  return (
    <div className="relative w-64 h-64 mx-auto">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="#E5E7EB"
          strokeWidth="12"
        />
        {/* Progress circle */}
        <motion.circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke={gradeColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="gauge-circle"
        />
        {/* Gradient definition */}
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2982BA" />
            <stop offset="100%" stopColor="#FFAD00" />
          </linearGradient>
        </defs>
      </svg>

      {/* Score display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          className="text-5xl font-bold"
          style={{ color: gradeColor }}
        >
          {animatedScore}
        </motion.span>
        <span className="text-gray-500 text-lg">dari {maxScore}</span>
      </div>

      {/* Decorative dots */}
      {[0, 25, 50, 75, 100].map((tick, index) => {
        const angle = ((tick / 100) * 270 - 135) * (Math.PI / 180);
        const x = 100 + 110 * Math.cos(angle);
        const y = 100 + 110 * Math.sin(angle);
        return (
          <motion.div
            key={tick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 * index }}
            className="absolute text-xs text-gray-400 font-medium"
            style={{
              left: `${(x / 200) * 100}%`,
              top: `${(y / 200) * 100}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {tick}
          </motion.div>
        );
      })}
    </div>
  );
}
