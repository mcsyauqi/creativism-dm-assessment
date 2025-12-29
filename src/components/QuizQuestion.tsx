'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { QuizQuestion as QuizQuestionType } from '@/types/quiz';
import { categoryIcons } from '@/data/quizQuestions';
import QuizOption from './QuizOption';

interface QuizQuestionProps {
  question: QuizQuestionType;
  selectedOption: number | null;
  onSelectOption: (optionIndex: number) => void;
  direction: number;
}

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

export default function QuizQuestion({
  question,
  selectedOption,
  onSelectOption,
  direction,
}: QuizQuestionProps) {
  const icon = categoryIcons[question.category] || '📋';

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={question.id}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="w-full"
      >
        <div className="mb-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full mb-4"
          >
            <span className="text-xl">{icon}</span>
            <span className="text-sm font-semibold text-primary">{question.category}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed"
          >
            {question.question}
          </motion.h2>
        </div>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <QuizOption
              key={index}
              option={option}
              index={index}
              isSelected={selectedOption === index}
              onSelect={() => onSelectOption(index)}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
