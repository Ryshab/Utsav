import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Event Organizer",
    content:
      "Utsav helped us promote our cultural festival to thousands of people. The platform is incredibly easy to use and effective.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Community Member",
    content:
      "I discovered amazing local events I never knew existed. This platform has truly connected me with my community.",
    rating: 5,
  },
  {
    name: "Ananya Patel",
    role: "Festival Enthusiast",
    content:
      "From Dev Deepawali to local conferences, Utsav is my go-to for finding authentic cultural experiences.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl mb-4">
            Community Voices
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
            See what our community members are saying
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-card-foreground leading-relaxed mb-6 text-pretty">"{testimonial.content}"</p>

              <div>
                <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
