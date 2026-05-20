import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function safeParseJson<T>(jsonString: string, defaultValue: T): T {
  try {
    // Remove markdown code blocks if present
    const cleaned = jsonString.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned) as T;
  } catch (error) {
    console.error('Failed to parse JSON:', jsonString, error);
    return defaultValue;
  }
}
