import {
  addDays,
  format,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isBefore,
  startOfDay,
  addMonths,
  getDay,
} from "date-fns";
import { id } from "date-fns/locale";

// Generate time slots from 09:00 to 17:00 with 30 minute duration and 15 minute buffer
export function generateTimeSlots(): string[] {
  const slots: string[] = [];
  const startHour = 9;
  const endHour = 17;
  const slotDuration = 30; // minutes
  const buffer = 15; // minutes
  const totalSlotTime = slotDuration + buffer; // 45 minutes

  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += totalSlotTime) {
      if (hour === 16 && minute > 15) continue; // Last slot at 16:15
      const formattedHour = hour.toString().padStart(2, "0");
      const formattedMinute = minute.toString().padStart(2, "0");
      slots.push(`${formattedHour}:${formattedMinute}`);
    }
  }

  return slots;
}

// Check if a date is available for booking (weekdays, H+1)
export function isDateAvailable(date: Date): boolean {
  const today = startOfDay(new Date());
  const tomorrow = addDays(today, 1);
  const dayOfWeek = getDay(date);

  // Must be at least H+1 (tomorrow)
  if (isBefore(date, tomorrow)) {
    return false;
  }

  // Must be a weekday (Monday = 1, Friday = 5)
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    return false;
  }

  return true;
}

// Get available dates for the next 30 days
export function getAvailableDates(): Date[] {
  const today = new Date();
  const endDate = addMonths(today, 1);
  const dates: Date[] = [];

  let currentDate = addDays(today, 1); // Start from tomorrow

  while (isBefore(currentDate, endDate)) {
    if (isDateAvailable(currentDate)) {
      dates.push(currentDate);
    }
    currentDate = addDays(currentDate, 1);
  }

  return dates;
}

// Format date for display
export function formatDate(date: Date): string {
  return format(date, "EEEE, d MMMM yyyy", { locale: id });
}

// Format date for API
export function formatDateForApi(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

// Get calendar days for a month view
export function getCalendarDays(
  year: number,
  month: number
): { date: Date; isCurrentMonth: boolean; isAvailable: boolean }[] {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const startDate = startOfWeek(firstDayOfMonth, { weekStartsOn: 1 }); // Monday
  const endDate = endOfWeek(lastDayOfMonth, { weekStartsOn: 1 }); // Sunday

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  return days.map((date) => ({
    date,
    isCurrentMonth: date.getMonth() === month,
    isAvailable: isDateAvailable(date) && date.getMonth() === month,
  }));
}

// Generate Google Calendar URL
export function generateGoogleCalendarUrl(
  title: string,
  description: string,
  date: Date,
  time: string,
  durationMinutes: number = 30
): string {
  const [hours, minutes] = time.split(":").map(Number);
  const startDate = new Date(date);
  startDate.setHours(hours, minutes, 0, 0);

  const endDate = new Date(startDate);
  endDate.setMinutes(endDate.getMinutes() + durationMinutes);

  const formatGoogleDate = (d: Date): string => {
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  };

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    details: description,
    dates: `${formatGoogleDate(startDate)}/${formatGoogleDate(endDate)}`,
    ctz: "Asia/Jakarta",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
