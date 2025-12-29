"use client";

import { motion } from "framer-motion";
import { CheckCircle, Calendar, MessageCircle, Lightbulb } from "lucide-react";
import { BookingFormData } from "@/types/booking";
import { formatDate, generateGoogleCalendarUrl } from "@/lib/calendar";
import { getSessionType } from "@/lib/validation";

interface ConfirmationProps {
  formData: BookingFormData;
  selectedDate: Date;
  selectedTime: string;
  onNewBooking: () => void;
}

const tips = [
  "Siapkan pertanyaan-pertanyaan spesifik yang ingin Anda tanyakan",
  "Review data analytics dan performa marketing Anda saat ini",
  "Pastikan koneksi internet stabil untuk video call",
  "Siapkan catatan untuk mencatat insight dari session",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Confirmation({
  formData,
  selectedDate,
  selectedTime,
  onNewBooking,
}: ConfirmationProps) {
  const sessionType = getSessionType(formData.budget);

  const googleCalendarUrl = generateGoogleCalendarUrl(
    `Strategy Session dengan Creativism - ${sessionType}`,
    `30-Minute Digital Marketing Strategy Session\n\nDengan: ${formData.name}\nPerusahaan: ${formData.company}\n\nKami akan menghubungi Anda via WhatsApp sebelum session.`,
    selectedDate,
    selectedTime
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-12 px-4">
      <motion.div
        className="max-w-2xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Success Icon */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2,
            }}
            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-14 h-14 text-green-500" />
          </motion.div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Booking Berhasil!
          </h1>
          <p className="text-gray-600 text-lg">
            Terima kasih, {formData.name.split(" ")[0]}!
          </p>
        </motion.div>

        {/* Booking Details Card */}
        <motion.div variants={itemVariants} className="card mb-6">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Detail Jadwal</h2>
              <p className="text-sm text-gray-500">{sessionType}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Tanggal</span>
              <span className="font-medium text-gray-900">
                {formatDate(selectedDate)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Waktu</span>
              <span className="font-medium text-gray-900">
                {selectedTime} WIB
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Durasi</span>
              <span className="font-medium text-gray-900">30 Menit</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Perusahaan</span>
              <span className="font-medium text-gray-900">
                {formData.company}
              </span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100">
            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full text-center block"
            >
              <span className="flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Tambahkan ke Google Calendar
              </span>
            </a>
          </div>
        </motion.div>

        {/* WhatsApp Notification */}
        <motion.div
          variants={itemVariants}
          className="card bg-green-50 border-green-200 mb-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Konfirmasi via WhatsApp
              </h3>
              <p className="text-gray-600 text-sm">
                Tim kami akan menghubungi Anda di{" "}
                <strong>{formData.whatsapp}</strong> untuk konfirmasi jadwal dan
                mengirimkan link meeting.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tips Card */}
        <motion.div variants={itemVariants} className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-secondary" />
            </div>
            <h3 className="font-semibold text-gray-900">
              Tips Persiapan Session
            </h3>
          </div>

          <ul className="space-y-3">
            {tips.map((tip, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary text-xs font-medium">
                    {index + 1}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{tip}</p>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Session Type Info */}
        <motion.div
          variants={itemVariants}
          className="mt-6 p-4 bg-primary-50 rounded-lg text-center"
        >
          <p className="text-sm text-gray-700">
            Berdasarkan informasi Anda, session ini termasuk{" "}
            <strong className="text-primary">{sessionType}</strong>
            {sessionType === "Priority Session" && (
              <span>
                {" "}
                - Anda akan berkonsultasi langsung dengan CEO/Strategist kami!
              </span>
            )}
            {sessionType === "Standard Session" && (
              <span>
                {" "}
                - Anda akan berkonsultasi dengan Senior Marketing Expert kami!
              </span>
            )}
            {sessionType === "Basic Session" && (
              <span>
                {" "}
                - Anda akan berkonsultasi dengan Marketing Expert kami!
              </span>
            )}
          </p>
        </motion.div>

        {/* New Booking Button */}
        <motion.div variants={itemVariants} className="mt-8 text-center">
          <button
            onClick={onNewBooking}
            className="text-primary hover:underline font-medium"
          >
            Buat Booking Baru
          </button>
        </motion.div>

        {/* Footer */}
        <motion.footer
          variants={itemVariants}
          className="mt-12 text-center text-gray-500 text-sm"
        >
          <p>Pertanyaan? Hubungi kami di WhatsApp atau email.</p>
          <p className="mt-2">© 2024 Creativism. All rights reserved.</p>
        </motion.footer>
      </motion.div>
    </div>
  );
}
