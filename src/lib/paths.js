import { site } from '@/config/site';

/** Absolute canonical origin (custom domain or github.io), set at build time. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || site.deploy.domain || site.deploy.githubUrl).replace(/\/+$/, '');

export const absoluteUrl = (path = '/') => `${SITE_URL}${path === '/' ? '/' : path}`;
