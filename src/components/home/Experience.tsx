import Reveal from '@/components/site/Reveal';
import { SectionHead, Button } from '@/components/site/ui';
import { roles, education, leadership } from '@/lib/resume';

const ORDER = [
  'Software Engineering Intern',
  'Undergraduate Research Assistant — Distributed AI Systems',
  'Computer Science Teaching Assistant'
];

const ITEMS = [
  ...ORDER.map((t) => roles.find((r) => r.title === t)!).map((r) => ({
    year: r.year,
    title: r.title,
    org: r.company,
    bullets: r.bullets.slice(0, 3)
  })),
  ...leadership.map((e) => ({ year: e.year, title: e.title, org: e.organization, bullets: e.bullets }))
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 px-3 py-16 sm:px-5 lg:py-20"
    >
      <div className="glass glass-panel mx-auto max-w-[1240px] px-6 py-12 lg:px-10 lg:py-16">
        <SectionHead
          index="02"
          label="Experience"
          title="Experience"
          action={<Button href="/resume">Full resume</Button>}
        />

        <ol className="mt-16 space-y-14">
          {ITEMS.map((item) => (
            <Reveal as="li" key={item.title}>
              <div className="grid gap-4 border-t border-[var(--glass-hairline)] pt-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
                <div>
                  <p className="mono text-[0.82rem] tabular-nums text-[var(--faint)]">
                    {item.year}
                  </p>
                  {item.org.startsWith('C Spire') && (
                    <p className="label mt-2 text-[var(--leaf)]">Return offer</p>
                  )}
                </div>
                <details open className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span>
                      <h3 className="text-[1.25rem] font-medium transition-colors group-hover:text-[var(--accent)]">
                        {item.title}
                      </h3>
                      <span className="mt-1 block text-[var(--muted)]">{item.org}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 text-[var(--faint)] transition-transform duration-300 group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <ul className="measure mt-5 space-y-3">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex gap-3 leading-relaxed text-[var(--muted)]">
                        <span
                          aria-hidden="true"
                          className="mt-[0.7em] inline-block h-px w-3 shrink-0 bg-[var(--rule-strong)]"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </Reveal>
          ))}
        </ol>

        <p className="mono mt-14 border-t border-[var(--glass-hairline)] pt-8 text-[0.88rem] leading-relaxed text-[var(--faint)]">
          {education.degree} · {education.school} · {education.dates} ·{' '}
          {education.highlights.join(' · ')}
        </p>
      </div>
    </section>
  );
}
