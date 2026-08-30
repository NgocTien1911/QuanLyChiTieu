import { format, startOfWeek, endOfWeek, addWeeks, subWeeks, isSameDay, parseISO, eachDayOfInterval } from 'date-fns';
import { vi } from 'date-fns/locale';

/**
 * Format a number as VNĐ currency string
 * e.g., 2500000 -> "2.500.000 đ"
 */
export const formatVND = (amount, includeSuffix = true) => {
  if (amount === undefined || amount === null || isNaN(amount)) return includeSuffix ? '0 đ' : '0';
  const formatted = Math.abs(Math.round(amount)).toLocaleString('vi-VN');
  const sign = amount < 0 ? '-' : '';
  return `${sign}${formatted}${includeSuffix ? ' đ' : ''}`;
};

/**
 * Clean user input string to valid number
 */
export const parseNumberInput = (value) => {
  if (!value) return 0;
  // Remove non-digits
  const cleanStr = value.toString().replace(/[^0-9]/g, '');
  return parseInt(cleanStr, 10) || 0;
};

/**
 * Get start of week (Monday) and end of week (Sunday) for a given date
 */
export const getWeekRange = (date = new Date()) => {
  const start = startOfWeek(date, { weekStartsOn: 1 }); // Monday
  const end = endOfWeek(date, { weekStartsOn: 1 });   // Sunday
  return { start, end };
};

/**
 * Format week header text e.g. "Tuần 25/08 - 31/08/2026"
 */
export const formatWeekRangeLabel = (start, end) => {
  const startStr = format(start, 'dd/MM', { locale: vi });
  const endStr = format(end, 'dd/MM/yyyy', { locale: vi });
  return `Tuần ${startStr} - ${endStr}`;
};

/**
 * Get days of week (T2 -> CN) array with dates
 */
export const getDaysInWeek = (startDate) => {
  const start = startOfWeek(startDate, { weekStartsOn: 1 });
  const end = endOfWeek(startDate, { weekStartsOn: 1 });
  
  const days = eachDayOfInterval({ start, end });
  const dayNames = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  return days.map((day, index) => ({
    date: day,
    dateStr: format(day, 'yyyy-MM-dd'),
    dayLabel: dayNames[index],
    fullLabel: `${dayNames[index]} (${format(day, 'dd/MM')})`
  }));
};

/**
 * Check if a date string/object is in the given week range
 */
export const isDateInWeek = (dateInput, weekStart, weekEnd) => {
  const date = typeof dateInput === 'string' ? parseISO(dateInput) : new Date(dateInput);
  return date >= weekStart && date <= weekEnd;
};

/**
 * Format ISO date string to human-readable Vietnamese date format
 */
export const formatDate = (isoString) => {
  if (!isoString) return '';
  try {
    const date = typeof isoString === 'string' ? parseISO(isoString) : new Date(isoString);
    return format(date, 'dd/MM/yyyy', { locale: vi });
  } catch (e) {
    return '';
  }
};

/**
 * Format ISO date string to human-readable Vietnamese time format
 */
export const formatDateTime = (isoString) => {
  if (!isoString) return '';
  try {
    const date = typeof isoString === 'string' ? parseISO(isoString) : new Date(isoString);
    return format(date, 'HH:mm - dd/MM/yyyy', { locale: vi });
  } catch (e) {
    return '';
  }
};
