import { profile } from '@/content/portfolio'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative isolate overflow-hidden bg-[#030712] py-20 text-white sm:py-28">
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="min-w-0">
            <h2 id="contact-heading" className="section-heading">Contact</h2>
            <p className="section-lead max-w-xl">
              For roles and professional enquiries, email is the fastest route. My public code is on GitHub.
            </p>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="electric-button justify-between">
                Email Sergey <span aria-hidden="true">↗</span>
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View GitHub: Sergey Dushevski (opens in a new tab)"
                className="ghost-button justify-between"
              >
                View GitHub
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
