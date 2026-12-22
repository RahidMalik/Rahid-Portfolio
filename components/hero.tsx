import { Button } from "@/components/ui/button";
import { Download, Code2, Link as LinkIcon, Mail } from "lucide-react";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-3xl w-full">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="mb-8">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-4">
              <span className="text-foreground">Hey, I&apos;m </span>
              <span className="text-accent">Rahid Malik</span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-6">
              Full-Stack Engineer
            </p>
            <p className="text-base sm:text-lg text-foreground/80 max-w-2xl leading-relaxed">
              I build and ship production web and mobile products with React,
              Next.js, Node.js, and TypeScript — including live eSIM platforms
              serving users across multiple countries.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mb-8">
            <Button
              onClick={() => scrollToSection("projects")}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              View Projects
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              variant="outline"
              className="border-border text-foreground hover:bg-card"
            >
              Contact Me
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-border text-foreground hover:bg-card"
            >
              <a
                href="/Rahid_Iqbal_FullStack_Engineer.pdf"
                download="Rahid_Iqbal_FullStack_Engineer.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={18} className="mr-2" />
                Download CV
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mb-12">
            <a
              href="https://github.com/RahidMalik"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-card border border-border hover:border-accent transition-colors"
            >
              <Code2 size={20} className="text-accent" />
            </a>
            <a
              href="https://www.linkedin.com/in/rahid-malik-27a03a362/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-card border border-border hover:border-accent transition-colors"
            >
              <LinkIcon size={20} className="text-accent" />
            </a>
            <a
              href="mailto:malikrahid011@gmail.com"
              className="p-3 rounded-lg bg-card border border-border hover:border-accent transition-colors"
            >
              <Mail size={20} className="text-accent" />
            </a>
          </div>

          {/* Location */}
          <p className="text-sm text-muted-foreground">
            📍 Rawalpindi / Islamabad, Pakistan
          </p>
        </div>
      </div>
    </section>
  );
}
