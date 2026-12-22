import { websiteData } from './website-data';

const buildSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

type OptionalProjectMedia = {
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects = websiteData.projects.map((project) => {
  const optional = project as typeof project & OptionalProjectMedia;
  return ({
  title: project.name,
  slug: buildSlug(project.name),
  category: project.category,
  status: project.status,
  overview: project.description[0],
  image: optional.image,
  liveUrl: optional.liveUrl,
  repoUrl: optional.repoUrl ?? project.github,
  description: project.description,
  technologies: project.technologies,
  });
});
