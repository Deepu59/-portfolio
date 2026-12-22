import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import TimelineViewer from '@/components/timeline-viewer';
import { education } from '@/constants/education';

const EducationPage = () => {
  return (
    <>
      <PageHeader className="mb-10">
        <PageHeaderHeading>Education</PageHeaderHeading>
        <PageHeaderDescription className="mt-2 max-w-2xl text-xl text-muted-foreground sm:text-2xl">
          Formal study, hands-on practice, and building real projects.
        </PageHeaderDescription>

        <PageHeaderDescription className="mt-2 max-w-2xl text-muted-foreground">
          My studies in computer applications support my work building software
          projects and teaching robotics.
        </PageHeaderDescription>
      </PageHeader>

      <TimelineViewer data={education} />

      <Pager
        prevHref="/experience"
        nextHref="/contact"
        prevTitle="Experience"
        nextTitle="Contact"
      />
    </>
  );
};
export default EducationPage;
