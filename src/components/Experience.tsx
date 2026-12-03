import Image from 'next/image'
import { caseStudy, experiences } from '@/content/portfolio'
import { withBasePath } from '@/lib/site'

function AchievementList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
          <span aria-hidden="true" className="mt-[0.65rem] h-px w-5 shrink-0 bg-cyan-300/70" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-dark relative py-20 sm:py-28">
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <h2 id="experience-heading" className="section-heading">Experience</h2>
            <p className="section-lead max-w-md">
              Mobile, frontend and backend delivery, with accessibility and test automation along the way.
            </p>
          </div>

          <div className="experience-rail min-w-0">
            {experiences.map((experience) => (
              <article key={experience.id} className="experience-entry relative min-w-0 pb-14 pl-8 sm:pl-12">
                <span aria-hidden="true" className="experience-node"><i /></span>
                <header className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
                  <div>
                    <p className="text-sm font-semibold text-cyan-200">{experience.company}</p>
                    <h3 className="mt-3 text-2xl font-black tracking-[-0.03em] text-white sm:text-4xl">{experience.title}</h3>
                  </div>
                  <p className="w-fit text-sm text-slate-400 sm:pt-1">
                    {experience.period}
                  </p>
                </header>

                <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{experience.description}</p>
                {experience.achievements && <AchievementList items={experience.achievements} />}

                {experience.projects && (
                  <div className="mt-8 grid gap-4">
                    {experience.projects.map((project) => {
                      const isFeatured = project.id === caseStudy.experienceProjectId
                      return (
                      <section
                        key={project.id}
                        aria-labelledby={`${project.id}-heading`}
                        className={`project-slice ${isFeatured ? '' : `experience-project-card experience-project-card-${project.id}`} min-w-0 overflow-hidden border border-white/10 bg-white/[0.025]`}
                      >
                        {project.image && !isFeatured && (
                          <div className={`experience-project-media experience-project-media-${project.id}`}>
                            <Image
                              src={withBasePath(project.image.src)}
                              alt={project.image.alt}
                              fill
                              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 60vw, 100vw"
                              style={{
                                objectFit: project.image.fit ?? 'cover',
                                objectPosition: project.image.position ?? 'center',
                              }}
                            />
                          </div>
                        )}
                        <div className="p-5 sm:p-7">
                          <h4 id={`${project.id}-heading`} className="text-xl font-black text-white">{project.name}</h4>
                          <p className="mt-1 text-sm font-semibold text-cyan-200">{project.role}</p>
                          <p className="mt-4 text-sm leading-6 text-slate-400">{project.description}</p>
                          <AchievementList items={project.achievements} />
                          {isFeatured && (
                            <a href="#case-study" className="experience-source-link">
                              Read more in Selected work
                              <span aria-hidden="true">↓</span>
                            </a>
                          )}
                          {project.publicUrl && !isFeatured && (
                            <a
                              href={project.publicUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View public product: ${project.name} (opens in a new tab)`}
                              className="experience-source-link"
                            >
                              View public product
                              <span aria-hidden="true">↗</span>
                            </a>
                          )}
                        </div>
                      </section>
                      )
                    })}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
