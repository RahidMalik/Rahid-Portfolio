export default function Skills() {
  const skillGroups = [
    {
      category: 'Frontend',
      skills: ['React', 'Next.js', 'React Native', 'Flutter', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'shadcn/ui', 'Material UI'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'Next.js API Routes', 'Socket.IO', 'Webhooks', 'Authentication'],
    },
    {
      category: 'Database',
      skills: ['MongoDB', 'PostgreSQL', 'Prisma', 'Redis', 'Supabase', 'MySQL', 'SQLite'],
    },
    {
      category: 'Other',
      skills: ['Stripe', 'Meta WhatsApp API', 'Docker', 'Cloudinary', 'Git', 'GitHub', 'Claude Code', 'Cursor'],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">
            <span className="text-accent">Skills</span> & Technologies
          </h2>

          <div className="grid sm:grid-cols-2 gap-8">
            {skillGroups.map((group) => (
              <div key={group.category}>
                <h3 className="text-lg font-semibold text-accent mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-card border border-border rounded-lg text-sm text-foreground/90 hover:border-accent transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
