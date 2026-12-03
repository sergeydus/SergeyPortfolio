import { skillGroups } from '@/content/portfolio'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-ink py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <h2 id="skills-heading" className="section-heading">Skills</h2>

        <div className="mt-10 border-t border-white/10">
          {skillGroups.map((group) => (
            <section key={group.id} aria-labelledby={`${group.id}-heading`} className="grid gap-4 border-b border-white/10 py-6 sm:grid-cols-[0.6fr_1.4fr] sm:items-center">
              <h3 id={`${group.id}-heading`} className="text-lg font-bold text-white sm:text-xl">{group.category}</h3>
              <ul className="flex flex-wrap gap-2 sm:justify-end">
                {group.items.map((item) => (
                  <li key={item} className="border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-300">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
