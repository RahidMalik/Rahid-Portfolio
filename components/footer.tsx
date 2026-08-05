export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Rahid Malik. All rights reserved.</p>
          <p>Built with Next.js, React, and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
