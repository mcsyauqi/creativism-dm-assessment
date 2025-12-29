'use client';

import { motion } from 'framer-motion';
import { AssessmentResult, AIReport } from '@/types/quiz';
import ScoreGauge from './ScoreGauge';
import GradeBadge from './GradeBadge';
import CategoryBreakdown from './CategoryBreakdown';
import AIReportComponent from './AIReport';
import CTASection from './CTASection';

interface ResultsPageProps {
  result: AssessmentResult;
  aiReport: AIReport | null;
  leadData: { name: string; email: string; company: string; industry: string } | null;
}

export default function ResultsPage({ result, aiReport, leadData }: ResultsPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50/30">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-800">Creativism</h1>
              <p className="text-xs text-gray-500">Digital Marketing Assessment Result</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card text-center"
        >
          {leadData && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-600 mb-2"
            >
              Hasil Assessment untuk <span className="font-semibold">{leadData.company}</span>
            </motion.p>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-gray-800 mb-6"
          >
            Digital Marketing Score Anda
          </motion.h1>

          <ScoreGauge
            score={result.totalScore}
            maxScore={result.maxScore}
            grade={result.grade}
          />

          <div className="mt-6">
            <GradeBadge gradeInfo={result.gradeInfo} />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-4 text-gray-600 max-w-lg mx-auto"
          >
            {result.gradeInfo.description}
          </motion.p>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <CategoryBreakdown categoryScores={result.categoryScores} />
        </motion.div>

        {/* Strengths & Weaknesses Summary */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Strongest Areas */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-green-500">💪</span>
              Area Terkuat
            </h3>
            {result.strongestAreas.length > 0 ? (
              <ul className="space-y-2">
                {result.strongestAreas.map((area, index) => (
                  <motion.li
                    key={area}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    {area}
                  </motion.li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic">
                Belum ada area yang menonjol. Fokus pada improvement menyeluruh.
              </p>
            )}
          </motion.div>

          {/* Weakest Areas */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-red-500">🎯</span>
              Perlu Ditingkatkan
            </h3>
            {result.weakestAreas.length > 0 ? (
              <ul className="space-y-2">
                {result.weakestAreas.map((area, index) => (
                  <motion.li
                    key={area}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <span className="w-2 h-2 bg-red-500 rounded-full" />
                    {area}
                  </motion.li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic">
                Semua area sudah cukup baik!
              </p>
            )}
          </motion.div>
        </div>

        {/* AI Report */}
        {aiReport && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <AIReportComponent report={aiReport} />
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <CTASection score={result.totalScore} grade={result.gradeInfo.label} />
        </motion.div>

        {/* Share Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="card text-center"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Bagikan Hasil Anda
          </h3>
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const text = `Saya baru saja mengisi Digital Marketing Assessment dari Creativism dan mendapat score ${result.totalScore}/100 (${result.gradeInfo.label})! Cek kematangan digital marketing bisnis Anda juga!`;
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
              }}
              className="p-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const text = `Saya baru saja mengisi Digital Marketing Assessment dari Creativism dan mendapat score ${result.totalScore}/100 (${result.gradeInfo.label})! Cek kematangan digital marketing bisnis Anda juga!`;
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&summary=${encodeURIComponent(text)}`, '_blank');
              }}
              className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                navigator.clipboard.writeText(
                  `Digital Marketing Score: ${result.totalScore}/100 (${result.gradeInfo.label}) - Assessed by Creativism`
                );
                alert('Result copied to clipboard!');
              }}
              className="p-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 mt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Creativism. All rights reserved.
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Digital Marketing Assessment - Measure. Improve. Grow.
        </p>
      </footer>
    </div>
  );
}
