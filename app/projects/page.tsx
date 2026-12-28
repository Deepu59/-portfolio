import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { projects } from '@/constants/projects';

export default function ProjectsPage() {
  return (
    <>
      <PageHeader className="mb-10">
        <PageHeaderHeading>Projects</PageHeaderHeading>
        <PageHeaderDescription className="mt-2 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          Selected web and IoT projects built around practical problems.
        </PageHeaderDescription>
      </PageHeader>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.slug}
            className="group overflow-hidden border-border/70 bg-card/80 shadow-sm transition-[transform,border-color,box-shadow] duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/40 motion-safe:hover:shadow-lg motion-reduce:transition-none"
          >
            {project.image && (
              <figure>
                <div className="relative aspect-video w-full overflow-hidden bg-muted">
                  <Image
                    src={project.image}
                    alt={`${project.title} design render`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </div>
                {project.imageCaption && (
                  <figcaption className="px-6 pt-2 text-xs text-muted-foreground">
                    {project.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}
            <CardHeader>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{project.category}</Badge>
                <span className="text-xs text-muted-foreground">{project.status}</span>
                {project.badge && (
                  <Badge variant="outline">{project.badge}</Badge>
                )}
              </div>
              <CardTitle className="text-xl leading-snug">{project.title}</CardTitle>
              <CardDescription className="line-clamp-2 min-h-10 text-sm leading-relaxed">
                {project.overview}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <Badge key={technology} variant="outline">
                  {technology}
                </Badge>
              ))}
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link href={`/projects/${project.slug}`}>
                  Details <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              {project.liveUrl && (
                <Button asChild size="sm" variant="outline">
                  <Link href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live Demo <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              )}
              {project.repoUrl && (
                <Button asChild size="sm" variant="outline">
                  <Link href={project.repoUrl} target="_blank" rel="noreferrer">
                    <Github className="size-4" /> Code
                  </Link>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      <Pager
        prevHref="/about"
        nextHref="/skills-tools"
        prevTitle="About"
        nextTitle="Skills & Tools"
      />
    </>
  );
}
