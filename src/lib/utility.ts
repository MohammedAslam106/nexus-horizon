import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

/**
 * Utility function to concatenate Tailwind CSS class names conditionally,
 * using clsx for conditional logic and tailwind-merge for merging conflicts.
 * Usage: cn('p-4', isActive && 'bg-blue-500', customClass)
 */
export function cn(...classes: any[]): string {
    return twMerge(clsx(...classes));
}