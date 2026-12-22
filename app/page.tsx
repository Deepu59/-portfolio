import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';
import { websiteData } from '@/constants/website-data';
import { Icons } from '@/components/icons';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const IntroductionPage = () => {
  return (
    <>
      <section className="grid gap-8 sm:grid-cols-[176px_minmax(0,1fr)] sm:items-center sm:gap-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
        <Image
          src="/dipak.jpg"
          alt={websiteData.personal.name}
          width={440}
          height={440}
          priority
          className="size-40 rounded-2xl border-4 border-background object-cover shadow-lg ring-1 ring-border sm:size-44 md:size-48 lg:size-52"
        />
        <div className="min-w-0">
          <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Open to internships
          </span>
          <PageHeader>
            <PageHeaderHeading className="text-3xl sm:text-4xl lg:text-5xl">{websiteData.personal.name}</PageHeaderHeading>
            <p className="mt-2 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {websiteData.personal.headline}
            </p>
            <PageHeaderDescription className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {websiteData.personal.summary}
            </PageHeaderDescription>
          </PageHeader>
          <PageActions className="mt-5">
            <Button asChild size="sm" className="rounded-md">
              <Link href="/projects">
                View Projects
                <ArrowRight className="size-3" strokeWidth={2} />
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="rounded-md">
              <Link href="/contact">
                <Mail className="size-4" />
                Contact Me
              </Link>
            </Button>
            <Button asChild size="sm" variant="ghost" className="rounded-md">
              <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
                <Icons.gitHub className="size-4" />
                GitHub
              </Link>
            </Button>
            <Button asChild size="sm" variant="ghost" className="rounded-md">
              <Link href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
                <ExternalLink className="size-4" />
                LinkedIn
              </Link>
            </Button>
          </PageActions>
        </div>
      </section>

      <Pager
        prevHref="/"
        nextHref="/about"
        prevTitle="Previous"
        nextTitle="About Me"
      />
    </>
  );
};
export default IntroductionPage;
