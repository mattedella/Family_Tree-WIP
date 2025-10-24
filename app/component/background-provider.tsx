'use client';

import { usePathname } from 'next/navigation';

export default function BackgroundProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const shouldShowBackground = pathname === '/' || pathname === '/login';

  return (
    <div className={`page-container ${shouldShowBackground ? 'with-tree-background' : ''}`}>
      {children}
    </div>
  );
}