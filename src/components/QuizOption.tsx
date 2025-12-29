'use client';

import { motion } from 'framer-motion';
import { QuizOption as QuizOptionType } from '@/types/quiz';

interface QuizOptionProps {
  option: QuizOptionType;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}

export default function QuizOption({ option, index, isSelected, onSelect }: QuizOptionProps) {
  return (
    <motion.label
      className={`radio-option ${isSelected ? 'selected' : ''}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <input
        type="radio"
        name="quiz-option"
        checked={isSelected}
        onChange={onSelect}
      />
      <span className="radio-circle" />
      <span className="flex-1 text-gray-700 font-medium">{option.text}</span>
      {isSelected && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="ml-2 text-primary"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </motion.span>
      )}
    </motion.label>
  );
}
