'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Quiz from '@/components/Quiz';

export default function Home() {
  const [started, setStarted] = useState(false);

  if (started) {
    return <Quiz />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary-600 to-primary-700 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-primary font-bold text-2xl">C</span>
          </div>
          <span className="text-white font-bold text-2xl">Creativism</span>
        </motion.div>

        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-6 shadow-lg"
          >
            <span className="text-4xl">📊</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
          >
            Digital Marketing
            <span className="text-gradient block">Assessment</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-gray-600 text-lg mb-8 max-w-md mx-auto"
          >
            Ukur kematangan digital marketing bisnis Anda dalam <span className="font-semibold text-primary">5 menit</span> dan dapatkan rekomendasi personalisasi untuk meningkatkan strategi Anda.
          </motion.p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">🎯</span>
              </div>
              <p className="text-sm text-gray-600">10 Pertanyaan</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-secondary-50 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">⏱️</span>
              </div>
              <p className="text-sm text-gray-600">5 Menit</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">🤖</span>
              </div>
              <p className="text-sm text-gray-600">AI Report</p>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setStarted(true)}
            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-primary to-primary-600 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Mulai Assessment Gratis
            <span className="ml-2">→</span>
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-xs text-gray-400 mt-4"
          >
            Gratis • Tanpa kartu kredit • Hasil instan
          </motion.p>
        </motion.div>

        {/* What you'll get */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center text-white"
        >
          <h3 className="text-xl font-semibold mb-6">Yang Akan Anda Dapatkan</h3>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <span className="text-2xl mb-2 block">📈</span>
              <p className="text-sm text-white/90">Score 0-100 dengan grade</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <span className="text-2xl mb-2 block">📊</span>
              <p className="text-sm text-white/90">Breakdown per kategori</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <span className="text-2xl mb-2 block">🎯</span>
              <p className="text-sm text-white/90">Priority areas to improve</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <span className="text-2xl mb-2 block">📅</span>
              <p className="text-sm text-white/90">Action plan 30-60-90 days</p>
            </div>
          </div>
        </motion.div>

        {/* Testimonial/Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 flex items-center gap-6 text-white/70 text-sm"
        >
          <div className="flex items-center gap-2">
            <span className="text-yellow-400">★★★★★</span>
            <span>4.9/5 Rating</span>
          </div>
          <div className="w-px h-4 bg-white/30" />
          <div>500+ Assessments</div>
          <div className="w-px h-4 bg-white/30" />
          <div>Trusted by Indonesian Businesses</div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 text-center py-4 text-white/50 text-sm">
        &copy; {new Date().getFullYear()} Creativism. All rights reserved.
      </footer>
    </div>
  );
}
