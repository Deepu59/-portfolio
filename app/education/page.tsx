import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import TimelineViewer from '@/components/timeline-viewer';
import { education } from '@/constants/education';
import type { Metadata } from 'next';
import { noindexMetadata } from '@/config/noindex';

export const metadata: Metadata = noindexMetadata;

const EducationPage = () => {
  return (
    <>
      <PageHeader className="mb-10">
        <PageHeaderHeading>Education</PageHeaderHeading>
        <PageHeaderDescription className="mt-2 max-w-2xl text-xl text-muted-foreground sm:text-2xl">
          Formal study, hands-on practice, and building real projects.
        </PageHeaderDescription>
      </PageHeader>

      <TimelineViewer data={education} />

    </>
  );
};
export default EducationPage;
