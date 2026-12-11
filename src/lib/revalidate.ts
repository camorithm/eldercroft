import { revalidatePath } from 'next/cache'

/** Revalidate cached frontend pages. Safe to call outside a Next.js request (e.g. seed script). */
export function safeRevalidate(path: string, type?: 'layout' | 'page') {
  try {
    revalidatePath(path, type)
  } catch {
    // Not running inside Next.js (e.g. `pnpm seed`) — nothing to revalidate.
  }
}
