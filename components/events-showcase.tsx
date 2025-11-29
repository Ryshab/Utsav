import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users } from "lucide-react"
import Image from "next/image"

const events = [
  {
    title: "Dev Deepawali",
    location: "Varanasi, Uttar Pradesh",
    date: "November 2024",
    attendees: "2.5M+",
    description:
      "Experience the magical Dev Deepawali on the ghats of Varanasi, where millions of diyas illuminate the sacred Ganges.",
    highlights: ["Ganga Aarti", "Million Diyas", "Cultural Performances", "Boat Rides"],
    image: "/varanasi-dev-deepawali-ghats-diyas-evening.jpg",
  },
  {
    title: "Raulane Festival",
    location: "Kullu, Himachal Pradesh",
    date: "March 2025",
    attendees: "50K+",
    description:
      "Celebrate the vibrant spring festival in the Himalayas with traditional music, dance, and local cuisine.",
    highlights: ["Folk Music", "Mountain Views", "Local Cuisine", "Traditional Dance"],
    image: "/raulane.avif",
  },
  {
    title: "Dandiya Nights",
    location: "Ahmedabad, Gujarat",
    date: "October 2024",
    attendees: "100K+",
    description: "Join the most energetic Navratri celebration with traditional Garba and Dandiya performances.",
    highlights: ["Garba Dance", "Traditional Attire", "Live Music", "Food Stalls"],
    image: "/gujarat-dandiya-garba-colorful-traditional-dance.jpg",
  },
]

export function EventsShowcase() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl mb-4">
            Featured Cultural Events
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
            Discover authentic celebrations across India
          </p>
        </div>

        <div className="grid gap-8 lg:gap-12">
          {events.map((event, index) => (
            <div
              key={index}
              className={`grid gap-8 lg:grid-cols-2 lg:gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-border shadow-lg">
                  <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
                </div>
              </div>

              <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 mb-4 border border-accent/20">
                  <span className="text-sm font-medium text-accent">Trending Now</span>
                </div>

                <h3 className="text-3xl font-bold text-foreground mb-3">{event.title}</h3>

                <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{event.attendees} Expected</span>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">{event.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Event Highlights</h4>
                  <div className="flex flex-wrap gap-2">
                    {event.highlights.map((highlight, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary border border-primary/20"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">View Event Details</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
