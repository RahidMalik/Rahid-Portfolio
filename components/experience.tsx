export default function Experience() {
  const experiences = [
    {
      title: 'MERN Stack Developer',
      company: 'Future in Technology',
      location: 'Rawalpindi',
      period: 'Jul 2025 – Present',
      description: [
        'Built responsive front-end interfaces connected to back-end services in a distributed team',
        'Refactored legacy code to improve responsiveness and cross-platform performance',
        'Built scalable APIs to keep data in sync and reduce latency',
      ],
    },
    {
      title: 'MERN Stack Developer (Intern)',
      company: 'MERN Stack Projects',
      location: 'Rawalpindi',
      period: 'Jun 2025 – Present',
      description: [
        'Gained hands-on experience building real-world applications',
        'Followed professional coding standards and best practices',
        'Collaborated with team members on various projects',
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">
            <span className="text-accent">Experience</span>
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="border-l-2 border-accent pl-6 pb-8 last:pb-0"
              >
                <div className="absolute w-3 h-3 bg-accent rounded-full -left-[7px] mt-1.5" />

                <div className="mb-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    {exp.title}
                  </h3>
                  <p className="text-accent text-sm">
                    {exp.company} · {exp.location}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {exp.period}
                  </p>
                </div>

                <ul className="space-y-2 mt-4">
                  {exp.description.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-foreground/80 text-sm">
                      <span className="text-accent mt-1">→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
