import type { Lang } from './config';
import { en, type Content } from './en';
import { fi } from './fi';

export * from './config';
export type { Content };

const content: Record<Lang, Content> = { en, fi };
export const t = (lang: Lang): Content => content[lang];
