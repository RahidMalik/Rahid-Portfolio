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
              I&apos;m a Full-Stack Engineer with hands-on experience delivering production web and mobile applications from architecture and API design through deployment and debugging.
            </p>

            <ul className="space-y-2 text-foreground/70">
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>Production React, Next.js, React Native, Node.js, Express, and NestJS applications</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>MongoDB, PostgreSQL, Prisma, Redis, Supabase, and aggregation-based analytics</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>Stripe payments, wallet systems, authentication, referrals, webhooks, and real-time features</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>Responsive, polished interfaces with Tailwind CSS, shadcn/ui, and Material UI</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">✓</span>
                <span>End-to-end ownership of features in remote, distributed product teams</span>
              </li>
            </ul>

            <p>
              I&apos;ve shipped two live eSIM platforms used by thousands of customers across Greece, Saudi Arabia, Pakistan, and other countries.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
