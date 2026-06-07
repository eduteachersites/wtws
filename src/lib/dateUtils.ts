// Utility functions for timezone-aware date handling

/**
 * Get today's date in YYYY-MM-DD format for a specific timezone
 */
export const getTodayInTimezone = (timezone: string): string => {
  const now = new Date();
  return now.toLocaleDateString("en-CA", { timeZone: timezone }); // en-CA gives YYYY-MM-DD format
};

/**
 * Format a date string (YYYY-MM-DD) for display in a specific timezone
 */
export const formatDateInTimezone = (
  dateStr: string,
  timezone: string,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  }
): string => {
  // Parse the date as local date (not UTC)
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  
  return date.toLocaleDateString("en-US", {
    ...options,
    timeZone: timezone,
  });
};

/**
 * Check if two date strings represent the same day in a timezone
 */
export const isSameDayInTimezone = (
  date1: Date,
  dateStr: string,
  timezone: string
): boolean => {
  const date1Str = date1.toLocaleDateString("en-CA", { timeZone: timezone });
  return date1Str === dateStr;
};

/**
 * Convert a Date object to YYYY-MM-DD string in a specific timezone
 */
export const dateToStringInTimezone = (date: Date, timezone: string): string => {
  return date.toLocaleDateString("en-CA", { timeZone: timezone });
};

/**
 * Parse a YYYY-MM-DD string to a Date object (local time, not UTC)
 */
export const parseLocalDate = (dateStr: string): Date => {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
};

/**
 * Get list of common timezones
 */
export const getTimezones = () => [
  { value: "America/Halifax", label: "Atlantic Time (Halifax)" },
  { value: "America/New_York", label: "Eastern Time (New York)" },
  { value: "America/Chicago", label: "Central Time (Chicago)" },
  { value: "America/Denver", label: "Mountain Time (Denver)" },
  { value: "America/Los_Angeles", label: "Pacific Time (Los Angeles)" },
  { value: "America/Anchorage", label: "Alaska Time (Anchorage)" },
  { value: "Pacific/Honolulu", label: "Hawaii Time (Honolulu)" },
  { value: "America/Toronto", label: "Eastern Time (Toronto)" },
  { value: "America/Vancouver", label: "Pacific Time (Vancouver)" },
  { value: "America/St_Johns", label: "Newfoundland Time (St. John's)" },
  { value: "Europe/London", label: "GMT (London)" },
  { value: "Europe/Paris", label: "Central European Time (Paris)" },
  { value: "Asia/Tokyo", label: "Japan Time (Tokyo)" },
  { value: "Australia/Sydney", label: "Australian Eastern Time (Sydney)" },
];
