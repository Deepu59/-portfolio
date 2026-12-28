'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export function BackLink() {
  if (usePathname() === '/') return null;
  return (
    <Link
      href="/"
      className="mb-8 flex w-fit items-center gap-2 text-sm font-medium text-primary hover:underline"
    >
      <ArrowLeft className="size-4" /> Back to home
    </Link>
  );
}
