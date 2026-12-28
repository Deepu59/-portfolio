'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function SectionNav({ sections }: { sections: string[] }) {
  const [active, setActive] = useState(sections[0].toLowerCase());

  useEffect(() => {
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = sections[0].toLowerCase();
      for (const name of sections) {
        const el = document.getElementById(name.toLowerCase());
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = el.id;
        }
      }
      setActive(atBottom ? sections[sections.length - 1].toLowerCase() : current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [sections]);

  return (
    <nav aria-label="Sections" className="mt-12 hidden lg:block">
      <ul className="space-y-1">
        {sections.map((name) => {
          const id = name.toLowerCase();
          const on = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? 'true' : undefined}
                className={cn(
                  'group flex items-center gap-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors hover:text-primary',
                  on ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                <span
                  className={cn(
                    'h-px bg-current transition-all group-hover:w-16',
                    on ? 'w-16' : 'w-8'
                  )}
                />
                {name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
