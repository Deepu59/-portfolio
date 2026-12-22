import { projects } from '@/constants/projects';
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { ArrowLeftIcon, ExternalLinkIcon } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';

const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);

  if (!project) notFound();

  return {
    title: `${project.title} | Projects`,
    description: project.overview,
  };
}

const ProjectDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  return (
    <div>
      <div className="navigation">
        <Link
          href="/projects"
          className="flex items-center gap-2 mb-4 text-muted-foreground cursor-pointer w-fit"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to projects
        </Link>
      </div>

      <PageHeader>
        <PageHeaderHeading>{project.title}</PageHeaderHeading>
        <PageHeaderDescription>{project.category}</PageHeaderDescription>
        <PageHeaderDescription>{project.status}</PageHeaderDescription>
        <PageHeaderDescription>{project.overview}</PageHeaderDescription>
      </PageHeader>

      <div id="badges" className="my-4">
        <h2 className="text-lg font-semibold">Tech Stack</h2>
        <div className="flex flex-wrap items-center gap-2">
          {project.technologies.map((tech) => (
            <Badge
              variant="outline"
              className="px-4 text-base shadow-md"
              key={tech}
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-light">
        <div id="features" className="my-4">
          <h2 className="text-lg font-semibold">Highlights</h2>
          <ul className="list-disc list-outside">
            {project.description.map((feature) => (
              <li className="ml-4 pl-2" key={feature}>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {(project.repoUrl || project.liveUrl) && (
          <div id="links" className="my-4">
            <h2 className="text-lg font-semibold">Links</h2>

            <div className="flex flex-wrap items-center gap-2">
              {project.repoUrl && (
                <Button asChild size="sm">
                  <Link href={project.repoUrl} target="_blank" rel="noreferrer">
                    GitHub <ExternalLinkIcon className="size-4" />
                  </Link>
                </Button>
              )}
              {project.liveUrl && (
                <Button asChild size="sm" variant="outline">
                  <Link href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live Demo <ExternalLinkIcon className="size-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
