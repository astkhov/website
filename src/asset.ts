/** URL of a file in /public that respects the deploy base path (see vite.config.ts). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
