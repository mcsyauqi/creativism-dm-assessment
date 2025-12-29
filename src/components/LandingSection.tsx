"use client";

import { motion, Variants } from "framer-motion";
import {
  CheckCircle,
  Users,
  Clock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

interface LandingSectionProps {
  onStartBooking: () => void;
}

const valuePropositions = [
  {
    icon: CheckCircle,
    text: "Analisis kondisi digital marketing Anda saat ini",
  },
  {
    icon: MessageCircle,
    text: "Rekomendasi strategi yang actionable",
  },
  {
    icon: Users,
    text: "Q&A dengan expert kami",
  },
  {
    icon: ShieldCheck,
    text: "Tidak ada kewajiban beli",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function LandingSection({ onStartBooking }: LandingSectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="w-full py-4 px-6 md:px-12 bg-white/80 backdrop-blur-sm shadow-sm fixed top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Creativism</span>
          </div>
          <button
            onClick={onStartBooking}
            className="hidden md:block btn-secondary text-sm"
          >
            Book Session Gratis
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <motion.section
        className="pt-32 pb-20 px-6 md:px-12"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 bg-secondary/10 text-secondary-600 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <Clock className="w-4 h-4" />
            <span>Durasi 30 Menit • 100% Gratis</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
          >
            <span className="text-primary">FREE</span> 30-Minute
            <br />
            Digital Marketing Strategy Session
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
          >
            Dapatkan insight dan rekomendasi langsung dari expert untuk
            memaksimalkan hasil digital marketing bisnis Anda.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={itemVariants}>
            <button
              onClick={onStartBooking}
              className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2 shadow-xl shadow-primary/25"
            >
              <span>Book Session Gratis Sekarang</span>
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex items-center justify-center gap-2 text-gray-600"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-300 to-primary-500 border-2 border-white flex items-center justify-center text-white text-xs font-medium"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <span className="ml-2 font-medium">
              <span className="text-primary font-bold">147+</span> bisnis sudah
              konsultasi
            </span>
          </motion.div>
        </div>
      </motion.section>

      {/* Value Propositions */}
      <motion.section
        className="py-16 px-6 md:px-12 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2
            variants={itemVariants}
            className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12"
          >
            Apa yang akan Anda dapatkan?
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {valuePropositions.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4 p-6 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-gray-800 font-medium text-lg">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section
        className="py-16 px-6 md:px-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2
            variants={itemVariants}
            className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12"
          >
            Bagaimana Cara Kerjanya?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Isi Form Singkat",
                description:
                  "Ceritakan tentang bisnis dan tantangan marketing Anda.",
              },
              {
                step: "2",
                title: "Pilih Jadwal",
                description:
                  "Pilih waktu yang nyaman untuk session Anda.",
              },
              {
                step: "3",
                title: "Dapatkan Insight",
                description:
                  "Konsultasi langsung dan dapatkan strategi actionable.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <div className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Final CTA */}
      <motion.section
        className="py-20 px-6 md:px-12 bg-primary"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
          >
            Siap Tingkatkan Digital Marketing Anda?
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto"
          >
            Jangan lewatkan kesempatan untuk mendapatkan insight berharga dari
            expert kami. Session ini 100% gratis dan tanpa komitmen.
          </motion.p>
          <motion.button
            variants={itemVariants}
            onClick={onStartBooking}
            className="btn-secondary text-lg px-10 py-4 shadow-xl"
          >
            Book Session Gratis Sekarang
          </motion.button>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="py-8 px-6 md:px-12 bg-gray-900 text-gray-400 text-center">
        <p>© 2024 Creativism. All rights reserved.</p>
      </footer>
    </div>
  );
}
