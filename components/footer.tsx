import { Calendar, Facebook, Instagram, Twitter, Youtube } from "lucide-react"

const footerLinks = {
  Platform: ["Browse Events", "Post Event", "How It Works", "Pricing"],
  Company: ["About Us", "Blog", "Careers", "Press Kit"],
  Support: ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service"],
  Community: ["Guidelines", "Success Stories", "Partnerships", "Become a Host"],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-card-foreground">Utsav</span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-sm">
              Connecting communities through authentic cultural experiences and celebrations across India.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-card-foreground mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Utsav. All rights reserved. Built with ❤️ for the community.</p>
        </div>
      </div>
    </footer>
  )
}
