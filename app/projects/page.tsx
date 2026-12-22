import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import { PageHeader, PageHeaderHeading } from '@/components/page-header';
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
        <p className="mt-2 text-2xl font-bold leading-tight tracking-tighter text-muted-foreground sm:text-3xl md:text-4xl md:leading-[1.1]">
          Things I have built while learning full-stack development.
        </p>
      </PageHeader>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.slug}
            className="overflow-hidden transition-[transform,border-color,box-shadow] duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/40 motion-safe:hover:shadow-lg motion-reduce:transition-none"
          >
            {project.image && (
              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-lg">{project.title}</CardTitle>
              <CardDescription className="line-clamp-2 min-h-10">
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
