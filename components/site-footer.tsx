import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { websiteData } from '@/constants/website-data';

const footerGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Projects', href: '/projects' },
    ],
  },
  {
    title: 'Background',
    links: [
      { label: 'Experience', href: '/experience' },
      { label: 'Education', href: '/education' },
      { label: 'Skills', href: '/skills-tools' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'GitHub', href: websiteData.personal.github, external: true },
      { label: 'LinkedIn', href: websiteData.personal.linkedin, external: true },
      { label: 'Email', href: `mailto:${websiteData.personal.email}` },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Get in touch', href: '/contact' },
      { label: 'Website', href: websiteData.personal.website, external: true },
      { label: 'Stats', href: '/stats' },
    ],
  },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/20">
      <div className="container-wrapper">
        <div className="container space-y-10 px-4 py-10 sm:space-y-14 sm:py-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <h2 className="text-lg font-medium">Find me elsewhere</h2>
            <div className="flex gap-3">
              <Link
                href={websiteData.personal.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex size-12 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Github className="size-5" />
              </Link>
              <Link
                href={websiteData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex size-12 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Linkedin className="size-5" />
              </Link>
              <Link
                href={`mailto:${websiteData.personal.email}`}
                aria-label="Send email"
                className="inline-flex size-12 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Mail className="size-5" />
              </Link>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4"
          >
            {footerGroups.map((group) => (
              <section key={group.title}>
                <h3 className="mb-4 font-medium">{group.title}</h3>
                <ul className="space-y-3 text-sm text-muted-foreground sm:text-base">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        {...('external' in link && link.external
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                        className="transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </nav>

          <div className="flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span className="font-medium text-foreground">
              {websiteData.personal.name}
            </span>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
              <Link
                href={`mailto:${websiteData.personal.email}`}
                className="transition-colors hover:text-foreground"
              >
                {websiteData.personal.email}
              </Link>
              <span>{websiteData.personal.location}</span>
              <span>© {currentYear}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
