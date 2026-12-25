export const SITE = {
  url: 'https://muzaffarkhaydarov.com',
  name: 'Muzaffar Khaydarov',
  shortName: "Muzaffar's World",
  title: 'Muzaffar Khaydarov — Software Engineer & Distributed AI Researcher',
  description:
    'CS @ Ole Miss. I build production software and distributed AI systems — billing systems at C Spire, where I received a return offer, and distributed inference research with Prof. Feng Wang.',
  email: 'mkhaydar@go.olemiss.edu',
  github: 'https://github.com/mountstorm',
  linkedin: 'https://www.linkedin.com/in/muzaffar-',
  location: 'Oxford, MS',
  // Shown on /resume and in the homepage intro (public/knight/index.html).
  availability: 'Incoming Technology Intern at Capital One · S27'
} as const;

/** Absolute URL for a site-relative path. */
export const abs = (path: string) => new URL(path, SITE.url).toString();
