"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LandingSection from "@/components/LandingSection";
import QualificationForm from "@/components/QualificationForm";
import CalendarBooking from "@/components/CalendarBooking";
import Confirmation from "@/components/Confirmation";
import { BookingFormData, BookingStep } from "@/types/booking";
import { formatDateForApi } from "@/lib/calendar";

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export default function Home() {
  const [currentStep, setCurrentStep] = useState<BookingStep>("landing");
  const [formData, setFormData] = useState<BookingFormData | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStartBooking = () => {
    setCurrentStep("form");
  };

  const handleFormSubmit = (data: BookingFormData) => {
    setFormData(data);
    setCurrentStep("calendar");
  };

  const handleSlotSelect = async (date: Date, time: string) => {
    if (!formData) return;

    setSelectedDate(date);
    setSelectedTime(time);
    setIsSubmitting(true);

    try {
      // Submit to API
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          selectedDate: formatDateForApi(date),
          selectedTime: time,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setCurrentStep("confirmation");
      } else {
        alert("Terjadi kesalahan. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewBooking = () => {
    setFormData(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setCurrentStep("landing");
  };

  const handleBackToLanding = () => {
    setCurrentStep("landing");
  };

  const handleBackToForm = () => {
    setCurrentStep("form");
  };

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {currentStep === "landing" && (
          <motion.div
            key="landing"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <LandingSection onStartBooking={handleStartBooking} />
          </motion.div>
        )}

        {currentStep === "form" && (
          <motion.div
            key="form"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <QualificationForm
              onSubmit={handleFormSubmit}
              onBack={handleBackToLanding}
            />
          </motion.div>
        )}

        {currentStep === "calendar" && (
          <motion.div
            key="calendar"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <CalendarBooking
              onSelectSlot={handleSlotSelect}
              onBack={handleBackToForm}
            />
            {isSubmitting && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-8 text-center">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-700 font-medium">
                    Memproses booking...
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {currentStep === "confirmation" && formData && selectedDate && selectedTime && (
          <motion.div
            key="confirmation"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Confirmation
              formData={formData}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onNewBooking={handleNewBooking}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
