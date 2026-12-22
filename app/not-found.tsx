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
      <p className="mt-0 text-sm font-semibold uppercase tracking-widest text-primary">404 error</p>
      <PageHeaderHeading className="text-4xl sm:text-5xl">Page not found</PageHeaderHeading>
      <PageHeaderDescription className="mt-2 max-w-xl text-muted-foreground">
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
