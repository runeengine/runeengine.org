import en from './en';
import ja from './ja';

export type Lang = 'en' | 'ja';
/** The text of the home page. English decides its shape. */
export type Text = typeof en;

export const texts: Record<Lang, Text> = { en, ja };
export const paths: Record<Lang, string> = { en: '/', ja: '/ja/' };
