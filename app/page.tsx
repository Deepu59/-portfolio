import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { ModeSwitcher } from '@/components/mode-switcher';
import { Spotlight } from '@/components/spotlight';
import { SectionNav } from '@/components/section-nav';
import { projects } from '@/constants/projects';
import { websiteData } from '@/constants/website-data';

const sections = ['About', 'Experience', 'Projects', 'HackFest', 'Education', 'Contact'];

const hackfestPhotos = [
  { src: '/hackfest/dipak-speaking.png', width: 895, height: 1120, caption: 'Speaking at the event' },
  { src: '/hackfest/trophy.jpg', width: 1536, height: 506, caption: "Receiving the winner's trophy" },
  { src: '/hackfest/prize.jpg', width: 1536, height: 509, caption: 'Prize and certificate handover' },
  { src: '/hackfest/certificate.jpg', width: 1547, height: 1016, caption: 'Winner certificate, Provincial Phase, Nepalgunj' },
];

const row =
  'group relative grid gap-4 rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-border hover:bg-accent/40 hover:shadow-md motion-safe:hover:-translate-y-1 sm:grid-cols-[160px_minmax(0,1fr)]';
const frame =
  'relative aspect-video w-full max-w-60 self-start overflow-hidden rounded-lg border border-primary/40 bg-muted transition-all duration-300 group-hover:border-primary group-hover:shadow-md [&_img]:transition-transform [&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-110';
const list =
  'space-y-4 [&>li]:transition-all lg:[&:has(>li:hover)>li:not(:hover)]:opacity-75';
const label = 'text-xs font-semibold uppercase tracking-wide text-muted-foreground';
const heading =
  'mb-4 text-sm font-semibold uppercase tracking-widest text-foreground lg:sr-only';

const Chips = ({ items }: { items: string[] }) => (
  <ul className="mt-3 flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
        {item}
      </li>
    ))}
  </ul>
);

const HomePage = () => {
  const { personal, experience, education, skills } = websiteData;
  const socials = [
    { label: 'GitHub', href: personal.github, icon: Github },
    { label: 'LinkedIn', href: personal.linkedin, icon: Linkedin },
    { label: 'Email', href: `mailto:${personal.email}`, icon: Mail },
  ];

  return (
    <div className="lg:flex lg:justify-between lg:gap-12">
      <Spotlight />
      <header className="rise lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:gap-8 lg:self-start lg:overflow-y-auto lg:py-16 no-scrollbar">
        <div>
          <Image
            src="/hackfest/dipak-speaking.png"
            alt={personal.name}
            width={192}
            height={192}
            priority
            className="size-24 rounded-full border-2 border-primary/40 object-cover transition-transform duration-300 motion-safe:hover:rotate-3 motion-safe:hover:scale-110"
          />
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">{personal.name}</h1>
          <p className="mt-3 text-lg font-semibold">{personal.headline}</p>
          <p className="mt-3 max-w-xs leading-7 text-muted-foreground">
            I build web apps with React and Java Spring Boot, and IoT systems with ESP32.
          </p>
          <Chips items={['Open to internships', '1st Place, HackFest 2026']} />
          <SectionNav sections={sections} />
        </div>

        <div className="mt-8 flex items-center gap-4">
          {socials.map(({ label: name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              aria-label={name}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="text-muted-foreground transition-all hover:text-primary motion-safe:hover:-translate-y-1 motion-safe:hover:scale-125"
            >
              <Icon className="size-5" />
            </a>
          ))}
          <ModeSwitcher />
        </div>
      </header>

      <div className="pt-16 lg:w-[54%] lg:py-16">
        <section id="about" aria-label="About" className="mb-20 scroll-mt-16">
          <h2 className={heading}>About</h2>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>{personal.summary}</p>
            <p>
              I led team MediMate to 1st place at HackFest 2026 with a smart medicine box that
              alerts families when a dose is missed.
            </p>
          </div>
          <dl className="mt-6 space-y-4">
            {[
              ['Web', ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS']],
              ['Backend', ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL']],
              ['IoT', ['ESP32', 'Arduino', 'Blynk IoT']],
              ['Tools', skills.tools],
            ].map(([title, items]) => (
              <div key={title as string}>
                <dt className={label}>{title}</dt>
                <dd>
                  <Chips items={items as string[]} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="experience" aria-label="Experience" className="mb-20 scroll-mt-16">
          <h2 className={heading}>Experience</h2>
          <ol className={list}>
            {experience.map((job) => (
              <li key={job.title} className={`reveal ${row}`}>
                <p className={label}>{job.period}</p>
                <div>
                  <h3 className="font-semibold">
                    {job.title} · {job.company}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {job.responsibilities.join(' ')}
                  </p>
                  <Chips items={job.technologies} />
                  {job.company.includes('SKYMYST') && (
                    <div className={`${frame} mt-4`}>
                      <Image
                        src="/images/robotics-student-project.jpeg"
                        alt="Students exploring a robotics project"
                        fill
                        sizes="240px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" aria-label="Projects" className="mb-20 scroll-mt-16">
          <h2 className={heading}>Projects</h2>
          <ul className={list}>
            {projects.map((project) => (
              <li key={project.slug} className={`reveal ${row}`}>
                <div className={frame}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="240px"
                      className="object-contain"
                    />
                  ) : (
                    <span aria-hidden="true" className="flex h-full items-center justify-center text-2xl font-semibold text-primary">
                      {project.title.split(' ').slice(0, 2).map((word) => word[0]).join('')}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold group-hover:text-primary">
                    <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
                      {project.title} <ArrowUpRight className="inline size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.overview}</p>
                  <Chips items={project.technologies} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="hackfest" aria-label="HackFest 2026" className="mb-20 scroll-mt-16">
          <h2 className={heading}>HackFest 2026</h2>
          <h3 className="font-semibold">Winner, HackFest 2026</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Team MediMate won the Provincial Phase in Nepalgunj, 24 to 26 December 2026, with the
            Smart Medicine Reminder Box. Select a picture to see it in full.
          </p>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2">
            {hackfestPhotos.map((photo) => (
              <li key={photo.src} className="reveal">
                <a href={photo.src} target="_blank" rel="noreferrer" className="group block">
                  <figure>
                    <div className={`${frame} !max-w-none shadow-sm motion-safe:group-hover:-translate-y-1`}>
                      <Image
                        src={photo.src}
                        alt={photo.caption}
                        fill
                        sizes="(min-width: 640px) 320px, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-xs text-muted-foreground group-hover:text-primary">
                      {photo.caption}
                    </figcaption>
                  </figure>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="education" aria-label="Education" className="mb-20 scroll-mt-16">
          <h2 className={heading}>Education</h2>
          <ol className={list}>
            {education.map((item) => (
              <li key={item.degree} className={`reveal ${row}`}>
                <p className={label}>{item.period}</p>
                <div>
                  <h3 className="font-semibold">{item.degree}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.institution} · {item.university}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" aria-label="Contact" className="scroll-mt-16">
          <h2 className={heading}>Contact</h2>
          <p className="leading-7 text-muted-foreground">
            Open to internships and project collaboration. Based in {personal.location}.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:opacity-90 motion-safe:hover:-translate-y-1"
          >
            <Mail className="size-4" /> Send a message
          </Link>
          <p className="mt-12 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {personal.name} ·{' '}
            <Link href="/stats" className="hover:text-primary">
              Stats
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
