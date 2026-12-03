import Image from 'next/image'
import { caseStudy, projects } from '@/content/portfolio'
import { withBasePath } from '@/lib/site'
import type { PortfolioProject } from '@/types/portfolio'

function ExternalArrow() {
  return <span aria-hidden="true">↗</span>
}

function CaseStudyList({ title, items }: { title: string; items: readonly string[] }) {
  if (items.length === 0) return null

  return (
    <div>
      <h4 className="text-sm font-bold text-cyan-200">{title}</h4>
      <ul className="mt-3 grid gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-7 text-slate-300">
            <span aria-hidden="true" className="mt-[0.85rem] h-px w-4 shrink-0 bg-cyan-300/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function FeaturedCaseStudy() {
  const isReady = caseStudy.status === 'ready'

  return (
    <article id="case-study" aria-labelledby="case-study-heading" className="case-study mt-10 grid overflow-hidden border border-white/10 bg-[#0b1020] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <figure className="case-study-media relative m-0 flex flex-col border-b border-white/10 lg:border-b-0 lg:border-r">
        <div className="relative min-h-[20rem] flex-1 sm:min-h-[26rem]">
          <Image
            src={withBasePath(caseStudy.image.src)}
            alt={caseStudy.image.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            style={{
              objectFit: caseStudy.image.fit ?? 'contain',
              objectPosition: caseStudy.image.position ?? 'center',
            }}
          />
        </div>
        <figcaption className="border-t border-white/10 px-5 py-3 text-sm text-slate-400">{caseStudy.image.caption}</figcaption>
      </figure>

      <div className="p-6 sm:p-10">
        <p className="text-sm font-semibold text-cyan-200">{isReady ? 'Mobile case study' : 'Featured mobile work'}</p>
        <h3 id="case-study-heading" className="mt-2 text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">{caseStudy.title}</h3>
        <p className="mt-2 text-sm text-slate-400">{caseStudy.meta}</p>
        <p className="mt-5 text-lg leading-8 text-slate-200">{caseStudy.context}</p>

        <div className="mt-8 grid gap-7">
          <CaseStudyList title="What I owned" items={caseStudy.owned} />
          <CaseStudyList title="What changed" items={caseStudy.changed} />
          <CaseStudyList title="How I verified it" items={caseStudy.verified} />
        </div>

        {caseStudy.publicUrl && (
          <a
            href={caseStudy.publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View public product: ${caseStudy.title} (opens in a new tab)`}
            className="project-link-secondary mt-8"
          >
            View public product
            <ExternalArrow />
          </a>
        )}
      </div>
    </article>
  )
}

function ProjectThumbnail({ project }: { project: PortfolioProject }) {
  if (!project.image) return null

  return (
    <div className="project-thumb relative hidden h-24 w-36 shrink-0 overflow-hidden border border-white/10 bg-[#070b14] sm:block">
      <Image
        src={withBasePath(project.image.src)}
        alt={project.image.alt}
        fill
        sizes="144px"
        style={{
          objectFit: project.image.fit ?? 'cover',
          objectPosition: project.image.position ?? 'center',
        }}
      />
    </div>
  )
}

function ProjectRow({ project }: { project: PortfolioProject }) {
  return (
    <li className="project-row grid gap-5 border-b border-white/10 py-7 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-7">
      <ProjectThumbnail project={project} />
      <div className="min-w-0">
        <h4 className="text-xl font-bold text-white">{project.title}</h4>
        <p className="mt-2 max-w-3xl leading-7 text-slate-300">{project.description}</p>
        <p className="mt-2 text-sm text-slate-400">
          <span className="sr-only">Technologies: </span>
          {project.technologies.join(' · ')}
        </p>

        {project.kind === 'packages' && (
          <ul aria-label={`${project.title} packages`} className="mt-4 grid gap-2">
            {project.packages.map((packageItem) => (
              <li key={packageItem.id}>
                <a href={packageItem.url} target="_blank" rel="noopener noreferrer" className="text-link">
                  {packageItem.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ExternalArrow />
                </a>
                <span className="text-sm text-slate-400"> — {packageItem.description}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {project.kind === 'demo' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Launch project: ${project.title} (opens in a new tab)`}
              className="text-link"
            >
              Launch project
              <ExternalArrow />
            </a>
          )}
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Source: ${project.title} (opens in a new tab)`}
            className="text-link"
          >
            Source
            <ExternalArrow />
          </a>
        </div>
      </div>
    </li>
  )
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-ink py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <h2 id="projects-heading" className="section-heading">Selected work</h2>
        <p className="section-lead">One mobile product in depth, then smaller projects and tools.</p>

        <FeaturedCaseStudy />

        <h3 className="mt-16 text-2xl font-bold text-white">More projects</h3>
        <ul className="mt-4 border-t border-white/10">
          {projects.map((project) => <ProjectRow key={project.id} project={project} />)}
        </ul>
      </div>
    </section>
  )
}
