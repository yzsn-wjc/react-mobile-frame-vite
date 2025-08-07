import clsx, { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// cn：class names缩写
export default function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
