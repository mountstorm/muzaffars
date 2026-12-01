import type { ElementType, ReactNode } from 'react';

/** Fades children in as they scroll into view. Pure CSS (`.reveal` in globals.css); content is simply visible where scroll timelines are unsupported. */
export default function Reveal({
  children,
  as: Tag = 'div',
  className = ''
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  return <Tag className={`reveal ${className}`}>{children}</Tag>;
}
