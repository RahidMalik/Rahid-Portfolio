'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Mail, Phone, Code2, Link as LinkIcon } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Just show success message for UI purposes
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Let&apos;s <span className="text-accent">Work Together</span>
          </h2>
          <p className="text-foreground/80 mb-12">
            I&apos;m always open to new opportunities and collaborations. Feel free to reach out!
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={5}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Your message..."
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Send Message
                </Button>

                {submitted && (
                  <div className="p-3 bg-accent/20 border border-accent rounded-lg text-accent text-sm">
                    Thanks for reaching out! I&apos;ll get back to you soon.
                  </div>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="space-y-6">
                <a
                  href="mailto:malikrahid011@gmail.com"
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-accent transition-colors"
                >
                  <Mail className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <p className="text-foreground/70">malikrahid011@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+923120542109"
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-accent transition-colors"
                >
                  <Phone className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <p className="text-foreground/70">+92-312-0542109</p>
                  </div>
                </a>

                <a
                  href="https://github.com/RahidMalik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-accent transition-colors"
                >
                  <Code2 className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-foreground">GitHub</p>
                    <p className="text-foreground/70">github.com/RahidMalik</p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/rahid-malik-27a03a362/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-accent transition-colors"
                >
                  <LinkIcon className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-foreground">LinkedIn</p>
                    <p className="text-foreground/70">Rahid Malik</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
