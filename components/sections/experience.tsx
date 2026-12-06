import { Reveal } from '@/components/motion/reveal';
import { experience } from '@/lib/experience';

const btn =
  'inline-flex h-8 items-center rounded-md bg-foreground px-3 text-sm font-medium text-background transition hover:bg-foreground/85';

export function Experience() {
  return (
    <section id="experience" className="pt-24 sm:pt-28">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <h2 className="label">experience.</h2>
        </Reveal>

        <div className="mt-6 space-y-9">
          {experience.map((e) => (
            <Reveal key={e.title}>
              <article className="border-l border-border pl-5 transition-colors hover:border-foreground/60">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-medium">{e.title}</h3>
                    <p className="text-sm text-muted-foreground">{e.subtitle}</p>
                    <p className="text-sm text-muted-foreground">
                      {e.period} · {e.location}
                    </p>
                  </div>
                  {e.link && (
                    <a
                      href={e.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${e.title} on GitHub`}
                      className={`${btn} shrink-0`}
                    >
                      {e.link.label}
                    </a>
                  )}
                </div>

                <ul className="mt-3 space-y-1.5 text-[15px] text-muted-foreground">
                  {e.bullets.map((b) => (
                    <li key={b.text} className="flex gap-2.5">
                      <span className="text-muted-foreground/60">•</span>
                      <span>
                        {b.lead && (
                          <>
                            <span className="font-semibold text-foreground">
                              {b.lead}
                            </span>
                            {b.pr && (
                              <>
                                {' ('}
                                <a
                                  href={b.pr.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline underline-offset-2 hover:text-foreground"
                                >
                                  {b.pr.label}
                                </a>
                                {')'}
                              </>
                            )}
                            {': '}
                          </>
                        )}
                        {b.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
