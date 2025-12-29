"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Calendar,
  Clock,
} from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  getMonth,
  getYear,
  isSameDay,
} from "date-fns";
import { id } from "date-fns/locale";
import { getCalendarDays, generateTimeSlots, formatDate } from "@/lib/calendar";

interface CalendarBookingProps {
  onSelectSlot: (date: Date, time: string) => void;
  onBack: () => void;
}

const WEEKDAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export default function CalendarBooking({
  onSelectSlot,
  onBack,
}: CalendarBookingProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const currentMonth = getMonth(currentDate);
  const currentYear = getYear(currentDate);

  const calendarDays = useMemo(
    () => getCalendarDays(currentYear, currentMonth),
    [currentYear, currentMonth]
  );

  const timeSlots = useMemo(() => generateTimeSlots(), []);

  const goToPreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleConfirm = () => {
    if (selectedDate && selectedTime) {
      onSelectSlot(selectedDate, selectedTime);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <button
            onClick={onBack}
            className="absolute left-4 top-4 md:left-8 md:top-8 p-2 text-gray-600 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Pilih Jadwal Session
          </h1>
          <p className="text-gray-600">
            Pilih tanggal dan waktu yang nyaman untuk Anda
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={goToPreviousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h3 className="text-lg font-semibold text-gray-900">
                {format(currentDate, "MMMM yyyy", { locale: id })}
              </h3>
              <button
                onClick={goToNextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-medium text-gray-500 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, index) => {
                const isSelected =
                  selectedDate && isSameDay(day.date, selectedDate);
                const isAvailable = day.isAvailable;
                const isCurrentMonth = day.isCurrentMonth;

                return (
                  <button
                    key={index}
                    onClick={() => isAvailable && handleDateSelect(day.date)}
                    disabled={!isAvailable}
                    className={`calendar-day ${
                      !isCurrentMonth
                        ? "text-gray-200"
                        : isSelected
                          ? "calendar-day-selected"
                          : isAvailable
                            ? "calendar-day-available"
                            : "calendar-day-disabled"
                    }`}
                  >
                    {format(day.date, "d")}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-primary"></div>
                <span>Terpilih</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-gray-300"></div>
                <span>Tersedia</span>
              </div>
            </div>
          </motion.div>

          {/* Time Slots */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
          >
            <AnimatePresence mode="wait">
              {selectedDate ? (
                <motion.div
                  key="time-slots"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      {formatDate(selectedDate)}
                    </h3>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">
                    Pilih waktu yang tersedia (WIB):
                  </p>

                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => handleTimeSelect(time)}
                        className={`time-slot ${
                          selectedTime === time ? "time-slot-selected" : ""
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>

                  {selectedTime && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 bg-primary-50 rounded-lg"
                    >
                      <div className="flex items-center gap-2 text-primary mb-2">
                        <Clock className="w-5 h-5" />
                        <span className="font-medium">Jadwal Dipilih</span>
                      </div>
                      <p className="text-gray-700">
                        {formatDate(selectedDate)} pukul {selectedTime} WIB
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Durasi: 30 menit
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-64 text-gray-400"
                >
                  <Calendar className="w-12 h-12 mb-4" />
                  <p>Pilih tanggal terlebih dahulu</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Confirm Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 flex justify-center"
        >
          <button
            onClick={handleConfirm}
            disabled={!selectedDate || !selectedTime}
            className="btn-primary px-10 py-4 text-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Konfirmasi Jadwal</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-4 bg-secondary-50 rounded-lg text-center"
        >
          <p className="text-sm text-gray-700">
            <strong>Info:</strong> Session tersedia Senin-Jumat, 09:00-17:00 WIB.
            Booking minimal H+1.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
