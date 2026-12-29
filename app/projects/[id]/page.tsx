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
import Image from 'next/image';
import { noindexMetadata } from '@/config/noindex';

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
    ...noindexMetadata,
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
    <div className="space-y-8">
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
        <PageHeaderDescription className="text-sm font-medium text-primary">
          {project.category} · {project.status}
        </PageHeaderDescription>
        <PageHeaderHeading>{project.title}</PageHeaderHeading>
        <PageHeaderDescription className="mt-2 max-w-3xl text-muted-foreground">
          {project.overview}
        </PageHeaderDescription>
      </PageHeader>

      {project.image && (
        <figure className="space-y-2">
          <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted shadow-sm">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="object-contain"
              priority
            />
          </div>
          {project.imageCaption && (
            <figcaption className="text-sm text-muted-foreground">
              {project.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      <div id="badges" className="space-y-3">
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

      {project.technicalDecisions && (
        <div className="space-y-3 rounded-xl border border-border/60 bg-card/60 p-5">
          <h2 className="text-lg font-semibold">Technical decisions</h2>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            {project.technicalDecisions.map((decision) => (
              <li key={decision} className="leading-relaxed">
                {decision}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 border-t pt-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div id="features" className="my-4">
          <h2 className="text-lg font-semibold">Highlights</h2>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            {project.description.map((feature) => (
              <li className="pl-1 leading-relaxed" key={feature}>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {(project.repoUrl || project.liveUrl) && (
          <div id="links" className="h-fit rounded-xl border bg-card p-5 shadow-sm">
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
