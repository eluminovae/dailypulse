export interface ColorStyle {
  bgLight: string;
  bgMid: string;
  bgDark: string;
  border: string;
  text?: string;
  stroke: string;
}

export const colorStyles: Record<string, ColorStyle> = {
  red: {
    bgLight: 'bg-red-100/10 dark:bg-red-500/100',
    bgMid: 'bg-red-100/50 dark:bg-red-500/200',
    bgDark: 'bg-red-100 dark:bg-red-500/300',
    border: 'border-red-100',
    text: 'text-white dark:text-red-400',
    stroke: 'stroke-red-500'
  },
  orange: {
    bgLight: 'bg-orange-100/10 dark:bg-orange-500/100',
    bgMid: 'bg-orange-100/50 dark:bg-orange-500/200',
    bgDark: 'bg-orange-100 dark:bg-orange-500/300',
    border: 'border-orange-100',
    text: 'text-white dark:text-orange-400',
    stroke: 'stroke-orange-500'
  },
  yellow: {
    bgLight: 'bg-yellow-100/10 dark:bg-yellow-500/100',
    bgMid: 'bg-yellow-100/50 dark:bg-yellow-500/200',
    bgDark: 'bg-yellow-100 dark:bg-yellow-500/300',
    border: 'border-yellow-100',
    text: 'text-slate-900 dark:text-yellow-400',
    stroke: 'stroke-yellow-500'
  },
  lime: {
    bgLight: 'bg-lime-100/10 dark:bg-lime-500/100',
    bgMid: 'bg-lime-100/50 dark:bg-lime-500/200',
    bgDark: 'bg-lime-100 dark:bg-lime-500/300',
    border: 'border-lime-100',
    text: 'text-slate-900 dark:text-lime-400',
    stroke: 'stroke-lime-500'
  },
  green: {
    bgLight: 'bg-green-100/10 dark:bg-green-500/100',
    bgMid: 'bg-green-100/50 dark:bg-green-500/200',
    bgDark: 'bg-green-100 dark:bg-green-500/300',
    border: 'border-green-100',
    text: 'text-white dark:text-green-400',
    stroke: 'stroke-green-500'
  },
  sky: {
    bgLight: 'bg-sky-100/10 dark:bg-sky-500/100',
    bgMid: 'bg-sky-100/50 dark:bg-sky-500/200',
    bgDark: 'bg-sky-100 dark:bg-sky-500/300',
    border: 'border-sky-100',
    text: 'text-white dark:text-sky-400',
    stroke: 'stroke-sky-500'
  },
  purple: {
    bgLight: 'bg-purple-100/10 dark:bg-purple-500/100',
    bgMid: 'bg-purple-100/50 dark:bg-purple-500/200',
    bgDark: 'bg-purple-100 dark:bg-purple-500/300',
    border: 'border-purple-100',
    text: 'text-white dark:text-purple-400',
    stroke: 'stroke-purple-500'
  },
  pink: {
    bgLight: 'bg-pink-100/10 dark:bg-pink-500/100',
    bgMid: 'bg-pink-100/50 dark:bg-pink-500/200',
    bgDark: 'bg-pink-100 dark:bg-pink-500/300',
    border: 'border-pink-100',
    text: 'text-white dark:text-pink-400',
    stroke: 'stroke-pink-500'
  },
};