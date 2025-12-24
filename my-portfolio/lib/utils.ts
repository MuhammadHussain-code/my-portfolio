import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges Tailwind CSS classes with clsx and tailwind-merge
 * for optimal class name handling and conflict resolution
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Delays execution for specified milliseconds
 */
export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Generates stagger delay for animations
 */
export const staggerDelay = (index: number, baseDelay = 100) => ({
  animationDelay: `${index * baseDelay}ms`,
})
