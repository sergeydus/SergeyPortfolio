import { certifications, languages, profile } from '@/content/portfolio'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-dark relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.6fr_1.4fr] lg:gap-20">
          <div>
            <h2 id="about-heading" className="section-heading">About</h2>
          </div>

          <div>
            <div className="space-y-5 text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
              <p className="text-white">{profile.summary}</p>
              <p>
                My best work happens where mobile interfaces, web applications, backend services, and delivery systems meet.
              </p>
              <p className="text-slate-400">
                I turn complex constraints into clear product behavior, then leave the system easier for the next engineer to understand and extend.
              </p>
            </div>

            <aside className="mt-12 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold text-cyan-200">Certifications</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
                  {certifications.map((certification) => <li key={certification}>{certification}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold text-cyan-200">Languages</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
                  {languages.map((language) => <li key={language}>{language}</li>)}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
