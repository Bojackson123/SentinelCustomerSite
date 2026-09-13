import type { ReactNode } from 'react'

/** Visible marker for placeholder figures and draft content. */
export function Illustrative({ children = 'Illustrative figures' }: { children?: ReactNode }) {
  return <span className="illustrative">{children}</span>
}
