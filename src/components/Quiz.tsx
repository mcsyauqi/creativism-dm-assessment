'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QuizAnswer, AssessmentResult, AIReport, LeadData } from '@/types/quiz';
import { quizQuestions } from '@/data/quizQuestions';
import { calculateAssessmentResult } from '@/lib/scoring';
import ProgressBar from './ProgressBar';
import QuizQuestion from './QuizQuestion';
import NavigationButtons from './NavigationButtons';
import LeadCaptureForm from './LeadCaptureForm';
import ResultsPage from './ResultsPage';

type QuizStep = 'quiz' | 'lead-capture' | 'results';

export default function Quiz() {
  const [step, setStep] = useState<QuizStep>('quiz');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(QuizAnswer | null)[]>(
    Array(quizQuestions.length).fill(null)
  );
  const [direction, setDirection] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [aiReport, setAiReport] = useState<AIReport | null>(null);
  const [leadData, setLeadData] = useState<{ name: string; email: string; company: string; industry: string } | null>(null);

  const currentQuestionData = quizQuestions[currentQuestion];
  const currentAnswer = answers[currentQuestion];

  const handleSelectOption = useCallback((optionIndex: number) => {
    const question = quizQuestions[currentQuestion];
    const selectedOption = question.options[optionIndex];

    const newAnswer: QuizAnswer = {
      questionId: question.id,
      category: question.category,
      selectedOption: optionIndex,
      points: selectedOption.points,
    };

    setAnswers(prev => {
      const updated = [...prev];
      updated[currentQuestion] = newAnswer;
      return updated;
    });
  }, [currentQuestion]);

  const handleNext = useCallback(() => {
    if (currentQuestion < quizQuestions.length - 1) {
      setDirection(1);
      setCurrentQuestion(prev => prev + 1);
    }
  }, [currentQuestion]);

  const handlePrevious = useCallback(() => {
    if (currentQuestion > 0) {
      setDirection(-1);
      setCurrentQuestion(prev => prev - 1);
    }
  }, [currentQuestion]);

  const handleQuizSubmit = useCallback(() => {
    // Move to lead capture
    setStep('lead-capture');
  }, []);

  const handleLeadSubmit = useCallback(async (data: { name: string; email: string; company: string; industry: string }) => {
    setIsSubmitting(true);
    setLeadData(data);

    try {
      // Calculate results
      const validAnswers = answers.filter((a): a is QuizAnswer => a !== null);
      const assessmentResult = calculateAssessmentResult(validAnswers);
      setResult(assessmentResult);

      // Prepare lead data for Zapier
      const answersMap: Record<string, number> = {};
      validAnswers.forEach(answer => {
        answersMap[answer.category] = answer.points;
      });

      const leadPayload: LeadData = {
        timestamp: new Date().toISOString(),
        email: data.email,
        name: data.name,
        company: data.company,
        industry: data.industry,
        totalScore: assessmentResult.totalScore,
        grade: assessmentResult.gradeInfo.label,
        answers: answersMap,
        weakestAreas: assessmentResult.weakestAreas,
        source: 'DM Assessment',
      };

      // Submit lead to Zapier (don't wait for response)
      fetch('/api/submit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload),
      }).catch(console.error);

      // Generate AI report
      try {
        const reportResponse = await fetch('/api/generate-report', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            result: assessmentResult,
            leadData: data,
          }),
        });

        if (reportResponse.ok) {
          const report = await reportResponse.json();
          setAiReport(report);
        }
      } catch (error) {
        console.error('Failed to generate AI report:', error);
      }

      setStep('results');
    } catch (error) {
      console.error('Error processing submission:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [answers]);

  if (step === 'results' && result) {
    return <ResultsPage result={result} aiReport={aiReport} leadData={leadData} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50/30">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div>
                <h1 className="font-bold text-gray-800">Creativism</h1>
                <p className="text-xs text-gray-500">Digital Marketing Assessment</p>
              </div>
            </div>
            {step === 'quiz' && (
              <div className="text-right">
                <span className="text-sm text-gray-500">Progress</span>
                <p className="font-semibold text-primary">
                  {Math.round(((currentQuestion + (currentAnswer ? 1 : 0)) / quizQuestions.length) * 100)}%
                </p>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {step === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card"
            >
              <ProgressBar
                currentStep={currentQuestion + 1}
                totalSteps={quizQuestions.length}
              />

              <QuizQuestion
                question={currentQuestionData}
                selectedOption={currentAnswer?.selectedOption ?? null}
                onSelectOption={handleSelectOption}
                direction={direction}
              />

              <NavigationButtons
                currentStep={currentQuestion + 1}
                totalSteps={quizQuestions.length}
                canProceed={currentAnswer !== null}
                onPrevious={handlePrevious}
                onNext={handleNext}
                onSubmit={handleQuizSubmit}
              />
            </motion.div>
          )}

          {step === 'lead-capture' && (
            <motion.div
              key="lead-capture"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card"
            >
              <LeadCaptureForm
                onSubmit={handleLeadSubmit}
                isSubmitting={isSubmitting}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="text-center py-6">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Creativism. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
