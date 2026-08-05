export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">
            <span className="text-accent">About</span> Me
          </h2>

          <div className="space-y-6 text-foreground/80 leading-relaxed">
            <p>
              I&apos;m a Junior MERN Stack Developer with hands-on experience building MERN and Next.js applications. Over the past few months, I&apos;ve developed expertise in:
            </p>

            <ul className="space-y-2 text-foreground/70">
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>Full-stack application development with React, Next.js, Node.js, and Express</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>Database management with MongoDB, PostgreSQL, and Supabase</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>Authentication, payments, and real-time features</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>Responsive UI design with Tailwind CSS and shadcn/ui</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>Quick to pick up new tools and technologies</span>
              </li>
            </ul>

            <p>
              I&apos;m looking to grow as part of a product engineering team where I can contribute to building scalable web applications and learn from experienced developers.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
