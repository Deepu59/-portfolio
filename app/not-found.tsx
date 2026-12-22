import Link from 'next/link';
import { Home, FolderKanban } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';

export default function NotFound() {
  return (
    <PageHeader>
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">404 error</p>
      <PageHeaderHeading>Page not found</PageHeaderHeading>
      <PageHeaderDescription>
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have
        moved or the address may be incorrect.
      </PageHeaderDescription>
      <PageActions>
        <Button asChild size="sm" className="rounded-md">
          <Link href="/">
            <Home className="size-4" />
            Go Home
          </Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="rounded-md">
          <Link href="/projects">
            <FolderKanban className="size-4" />
            View Projects
          </Link>
        </Button>
      </PageActions>
    </PageHeader>
  );
}
