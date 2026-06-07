import { useState, useEffect } from "react";

// Extend persistence window to 3,650 days (10 years) and never auto-expire
const EXPIRATION_DAYS = 3650;

interface StoredData<T> {
  value: T;
  timestamp: number;
  expiresAt: number;
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  // Get from local storage then parse stored json or return initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (!item) return initialValue;

      const parsed: StoredData<T> = JSON.parse(item);
      
      // We never auto-expire user data — return value regardless of expiresAt

      // Return the stored value if it has the new format
      return (parsed as any).value !== undefined ? (parsed as any).value : (parsed as any);
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      
      setStoredValue(valueToStore);
      
      // Store with timestamp and extended expiration (3,650 days from now)
      const now = Date.now();
      const expiresAt = now + (EXPIRATION_DAYS * 24 * 60 * 60 * 1000);
      
      const dataToStore: StoredData<T> = {
        value: valueToStore,
        timestamp: now,
        expiresAt: expiresAt
      };
      
      window.localStorage.setItem(key, JSON.stringify(dataToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Hydrate when key changes AND refresh expiration
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      const now = Date.now();

      if (!item) {
        // No data for this key – reset to initialValue
        setStoredValue(initialValue);
        return;
      }

      const parsed: StoredData<T> = JSON.parse(item);

      // Never clear on expiry; keep value and refresh the window

      // Use stored value (supports legacy plain format too)
      const value: T = (parsed as any).value !== undefined ? (parsed as any).value : (parsed as any as unknown as T);
      setStoredValue(value);

      // Refresh expiration window
      const newExpiresAt = now + (EXPIRATION_DAYS * 24 * 60 * 60 * 1000);
      const refreshed: StoredData<T> = {
        value,
        timestamp: (parsed as any).timestamp ?? now,
        expiresAt: newExpiresAt,
      };
      window.localStorage.setItem(key, JSON.stringify(refreshed));
    } catch (error) {
      console.error(`Error hydrating localStorage key "${key}":`, error);
      setStoredValue(initialValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [storedValue, setValue] as const;
}

// Core data hooks
export function useSchools() {
  return useLocalStorage("wtws-schools", []);
}

export function useCourses() {
  return useLocalStorage("wtws-courses", []);
}

export function useLessonPlans() {
  return useLocalStorage("wtws-lesson-plans", []);
}

export function useAssignments() {
  return useLocalStorage("wtws-assignments", []);
}

export function useGrades() {
  return useLocalStorage("wtws-grades", []);
}

export function useCommunications() {
  return useLocalStorage("wtws-communications", []);
}

export function useMotivationalContent() {
  return useLocalStorage("wtws-motivational-content", []);
}

export function useStudents() {
  return useLocalStorage("wtws-students", []);
}

export function useForms() {
  return useLocalStorage("wtws-forms", []);
}

export function useConversationNotes() {
  return useLocalStorage("wtws-conversation-notes", []);
}

export function useObservationNotes() {
  return useLocalStorage("wtws-observation-notes", []);
}

export function useProductionNotes() {
  return useLocalStorage("wtws-production-notes", []);
}

export function useDevelopmentNotes() {
  return useLocalStorage("wtws-development-notes", []);
}

export function useGradeNotes() {
  return useLocalStorage("wtws-grade-notes", []);
}

export function useAssignmentNotes() {
  return useLocalStorage("wtws-assignment-notes", []);
}

export const useEvents = () => {
  return useLocalStorage<Event[]>("events", []);
};

export const useUserSettings = () => {
  return useLocalStorage<{ timezone: string }>("userSettings", {
    timezone: "America/Halifax", // Atlantic Time default
  });
};

export const useStudentMarks = () => {
  return useLocalStorage<any[]>("studentMarks", []);
};

export const useBehaviourNotes = () => {
  return useLocalStorage<any[]>("behaviourNotes", []);
};

export const useGoodToKnowNotes = () => {
  return useLocalStorage<any[]>("goodToKnowNotes", []);
};

export const useGoodNewsNotes = () => {
  return useLocalStorage<any[]>("goodNewsNotes", []);
};