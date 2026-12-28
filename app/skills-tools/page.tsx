import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';

const skillCategories = [
  {
    title: 'Web',
    items: 'React · JavaScript',
  },
  {
    title: 'Backend',
    items: 'Java · Spring Boot · REST APIs',
  },
  {
    title: 'IoT',
    items: 'ESP32 · Arduino · Blynk IoT',
  },
];

const SkillsToolsPage = () => {
  return (
    <>
      <PageHeader>
        <PageHeaderHeading>Skills & Tools</PageHeaderHeading>
        <PageHeaderDescription className="mt-2 max-w-2xl text-xl text-muted-foreground sm:text-2xl">
          A practical toolkit for full-stack development.
        </PageHeaderDescription>
        <PageHeaderDescription className="mt-2 max-w-2xl text-muted-foreground">
          A practical toolkit spanning frontend interfaces, backend services,
          databases, and the tools I use to develop them.
        </PageHeaderDescription>
      </PageHeader>

      <div className="my-6 grid gap-4 sm:grid-cols-3">
        {skillCategories.map((category) => (
          <section
            key={category.title}
            className="rounded-2xl border border-border/60 bg-card/60 p-4 shadow-sm backdrop-blur-sm"
          >
            <h2 className="text-sm font-semibold text-muted-foreground">
              {category.title}
            </h2>
            <p className="mt-2 text-base font-medium text-foreground">
              {category.items}
            </p>
          </section>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Also used:</span>{' '}
        HTML · CSS · Tailwind CSS · PostgreSQL · Git · GitHub · Vercel
      </p>

      <Pager
        prevHref="/projects"
        nextHref="/experience"
        prevTitle="Projects"
        nextTitle="Experience"
      />
    </>
  );
};
export default SkillsToolsPage;
