export type DocsNavItem = {
  title: string;
  href?: string;
  external?: boolean;
  disabled?: boolean;
  label?: string;
  items?: DocsNavItem[];
};

export type DocsConfig = {
  mainNav: DocsNavItem[];
  sidebarNav: Array<{
    title: string;
    label?: string;
    items: DocsNavItem[];
  }>;
};

export const docsConfig: DocsConfig = {
  mainNav: [
    {
      title: 'Home',
      href: '/',
    },
  ],
  sidebarNav: [
    {
      title: 'Sections',
      items: [
        {
          title: 'Introduction',
          href: '/',
          items: [],
        },
        {
          title: 'About Me',
          href: '/about',
          items: [],
        },
        {
          title: 'Projects',
          href: '/projects',
          items: [],
        },
        {
          title: 'Skills & Tools',
          href: '/skills-tools',
          items: [],
        },
        {
          title: 'Experience',
          href: '/experience',
          items: [],
        },
        {
          title: 'Education',
          href: '/education',
          items: [],
        },
        {
          title: 'Contact',
          href: '/contact',
          items: [],
        },
        {
          title: 'Stats',
          href: '/stats',
          items: [],
        },
      ],
    },
  ],
};
