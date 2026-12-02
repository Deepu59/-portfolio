import Image from 'next/image';
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import TimelineViewer from '@/components/timeline-viewer';
import { experiences } from '@/constants/experience';

const ExperiencePage = () => {
  return (
    <>
      <PageHeader className="mb-10">
        <PageHeaderHeading>Experience</PageHeaderHeading>
        <PageHeaderHeading className="mt-2 text-muted-foreground">
          Where I am learning, teaching, and growing as a developer.
        </PageHeaderHeading>
        <PageHeaderDescription>
          Hands-on teaching in robotics, alongside my BCA studies and full-stack
          project work.
        </PageHeaderDescription>
      </PageHeader>

      <div className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight">Work</h2>
        <TimelineViewer data={experiences} />

        <div className="mt-8">
          <h3 className="mb-4 text-xl font-semibold tracking-tight">
            Robotics in action
          </h3>
          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
            <figure className="space-y-2">
              <Image
                src="/images/robotics-education-demonstration.jpeg"
                alt="A student demonstrating a model rocket at a robotics event"
                width={1448}
                height={1086}
                className="h-auto w-full rounded-xl border border-border/60"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <figcaption className="text-sm text-muted-foreground">
                Hands-on robotics demonstration
              </figcaption>
            </figure>

            <figure className="space-y-2">
              <Image
                src="/images/robotics-student-project.jpeg"
                alt="Students exploring a small robotics project together"
                width={1086}
                height={1448}
                className="h-auto w-full rounded-xl border border-border/60"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <figcaption className="text-sm text-muted-foreground">
                Students exploring a robotics project
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <Pager
        prevHref="/skills-tools"
        nextHref="/education"
        prevTitle="Skills & Tools"
        nextTitle="Education"
      />
    </>
  );
};
export default ExperiencePage;  