import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { websiteData } from '@/constants/website-data';
import { ExternalLink, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';
import ContactForm from './ContactForm';
import type { Metadata } from 'next';
import { noindexMetadata } from '@/config/noindex';

export const metadata: Metadata = noindexMetadata;

const ContactPage = () => {
  return (
    <>
      <PageHeader>
        <PageHeaderHeading>Contact</PageHeaderHeading>
        <PageHeaderDescription className="mt-2 max-w-2xl text-xl text-muted-foreground sm:text-2xl">
          Open to internships and project collaboration.
        </PageHeaderDescription>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Button
            asChild
            variant="outline"
            className="justify-start h-auto py-4"
          >
            <Link href={`mailto:${websiteData.personal.email}`}>
              <Mail className="size-4" />
              {websiteData.personal.email}
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="justify-start h-auto py-4"
          >
            <Link
              href={websiteData.personal.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink className="size-4" />
              LinkedIn
            </Link>
          </Button>
          <div className="flex items-center gap-2 rounded-md border border-input bg-background px-4 py-4 text-sm text-muted-foreground">
            <MapPin className="size-4" />
            {websiteData.personal.location}
          </div>
        </div>
      </PageHeader>

      <div className="mt-4">
        <ContactForm />
      </div>

    </>
  );
};
export default ContactPage;
