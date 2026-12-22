export default function Projects() {
  const projects = [
    {
      title: "Flybytes",
      subtitle: "Pay-As-You-Go eSIM Platform",
      description:
        "Built a wallet-based eSIM platform with Stripe top-ups, server-enforced balance and VAT limits, referral rewards, MongoDB-backed rate limiting, and React admin tools for wallet, referral, and manual award management.",
      tech: ["React Native", "Node.js", "Express", "MongoDB", "Stripe"],
      github: "#",
      live: "#",
    },
    {
      title: "fiGO",
      subtitle: "Package-Based eSIM Platform",
      description:
        "Built a package-based eSIM purchase flow with country, duration, data-cap selection, Stripe checkout, points discounts, referrals, order management, and React admin dashboards.",
      tech: ["React Native", "Node.js", "Express", "MongoDB", "Stripe"],
      github: "#",
      live: "#",
    },
    {
      title: "fiGO WhatsApp eSIM Bot",
      subtitle: "WhatsApp Commerce Bot",
      description:
        "Developed a NestJS and Prisma WhatsApp chatbot that lets customers browse, buy, and manage fiGO eSIM bundles directly in chat, with a React admin panel and Docker Compose monorepo setup.",
      tech: ["NestJS", "Prisma", "WhatsApp API", "Docker", "React"],
      github: "#",
      live: "#",
    },
    {
      title: "ThriftySteps",
      subtitle: "MERN E-commerce Platform",
      description:
        "Full-stack e-commerce app with React frontend and secure Node.js/Express backend. Features include user authentication, product catalog, real-time cart with state management, and mobile-friendly UI with Tailwind CSS, backed by MongoDB.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      github: "#",
      live: "#",
    },
    {
      title: "Learning Management System",
      subtitle: "LMS Platform with Next.js",
      description:
        "Built from scratch with Next.js 15, React, Tailwind CSS, and MongoDB. Features direct-to-cloud chunked video uploads via Cloudinary, Stripe integration with custom wallet for partial course unlocks, and admin dashboard for revenue analytics with automated email/in-app notifications.",
      tech: ["Next.js", "React", "MongoDB", "Stripe", "Cloudinary"],
      github: "#",
      live: "#",
    },
    {
      title: "LA Restaurant",
      subtitle: "Restaurant Website (Next.js)",
      description:
        "Full restaurant website with filterable digital menu featuring 40+ items across 7 categories with images and pricing. Includes Chef&apos;s Pick highlights, responsive dark-themed UI, and reservations flow with direct-call and WhatsApp integration.",
      tech: ["Next.js", "React", "Tailwind CSS", "WhatsApp API"],
      github: "#",
      live: "#",
    },
    {
      title: "OSHI",
      subtitle: "Cross-Platform Dropshipping App",
      description:
        "Built a Flutter application for the HHC dropshipping model with supplier and distributor workflows, product catalogs, inventory tracking, order dispatch, and role-based experiences.",
      tech: ["Flutter", "Dart", "REST APIs"],
      github: "#",
      live: "#",
    },
    {
      title: "Attendance Tracking App",
      subtitle: "React Native Mobile App",
      description:
        "Built a mobile attendance solution with real-time check-in and check-out tracking, timestamps, and activity logs for operational record keeping.",
      tech: ["React Native", "Node.js", "REST APIs"],
      github: "#",
      live: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div
          className="animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "0.1s" }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">
            Featured <span className="text-accent">Projects</span>
          </h2>

          <div className="grid gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group border border-border rounded-lg p-6 hover:border-accent transition-colors hover:bg-card/50"
              >
                <div className="mb-4">
                  <h3 className="text-2xl font-semibold text-foreground mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-accent">{project.subtitle}</p>
                </div>

                <p className="text-foreground/80 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
