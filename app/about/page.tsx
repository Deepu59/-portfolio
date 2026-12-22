import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import { websiteData } from '@/constants/website-data';

const AboutPage = () => {
  return (
    <>
      <PageHeader className="mb-10">
        <PageHeaderHeading>About Me</PageHeaderHeading>
        <PageHeaderDescription className="mt-2 max-w-2xl text-xl text-muted-foreground sm:text-2xl">
          Building useful software through practice and collaboration.
        </PageHeaderDescription>
        <PageHeaderDescription className="mt-2 max-w-2xl text-muted-foreground">
          I am {websiteData.personal.name}, a {websiteData.personal.headline} based in{' '}
          {websiteData.personal.location}. I enjoy turning practical problems into clear,
          maintainable applications.
        </PageHeaderDescription>
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-border/60 bg-card/60 p-5 sm:p-6">
          <h2>Development</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            My current focus is React and Java Spring Boot. I build responsive
            interfaces, REST APIs, and database-backed features with attention to
            usability and maintainable code.
          </p>
        </section>
        <section className="rounded-2xl border border-border/60 bg-card/60 p-5 sm:p-6">
          <h2>Teaching & collaboration</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            As an Education Officer in a robotics division, I teach electronics and
            guide students through practical projects. This has strengthened my ability
            to explain technical ideas and work with different people.
          </p>
        </section>
      </div>

      <Pager
        prevHref="/"
        nextHref="/projects"
        prevTitle="Introduction"
        nextTitle="Projects"
      />
    </>
  );
};

export default AboutPage;
