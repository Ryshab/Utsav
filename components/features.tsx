import { MapPin, Megaphone, Users } from "lucide-react"

const features = [
  {
    icon: MapPin,
    title: "Find Events in Your Locality",
    description:
      "Browse curated events happening near you. Filter by category, date, and distance to discover celebrations in your community.",
  },
  {
    icon: Megaphone,
    title: "Post and Promote Your Conference",
    description:
      "Share your events with the community. Easy-to-use tools help you reach the right audience and manage registrations effortlessly.",
  },
  {
    icon: Users,
    title: "Connect with Community",
    description:
      "Meet like-minded people, build connections, and become part of a vibrant network celebrating culture and tradition together.",
  },
]

export function Features() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl mb-4">
            Why Choose Utsav?
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
            Everything you need to discover, create, and celebrate events in your community
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-lg hover:border-primary/50"
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
