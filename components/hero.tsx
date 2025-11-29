import { Button } from "@/components/ui/button"
import { Calendar, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-10 top-20 h-32 w-32 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute right-20 top-40 h-40 w-40 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute bottom-20 left-1/3 h-36 w-36 rounded-full bg-primary-foreground blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Calendar className="h-8 w-8 text-primary-foreground" />
            <span className="text-2xl font-bold text-primary-foreground">Utsav</span>
          </div>
          <Button
            variant="outline"
            className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
          >
            Sign In
          </Button>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 mb-6 border border-primary-foreground/20">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">Connecting Communities Across India</span>
          </div>

          <h1 className="text-balance text-5xl font-bold tracking-tight text-primary-foreground sm:text-6xl lg:text-7xl mb-6">
            Discover Local Events Near You
          </h1>

          <p className="mx-auto max-w-2xl text-pretty text-lg text-primary-foreground/90 sm:text-xl leading-relaxed mb-10">
            Join thousands celebrating culture, tradition, and community. From vibrant festivals to inspiring
            conferences, find and share experiences that bring people together.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6"
            >
              Explore Events
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20 text-lg px-8 py-6"
            >
              Post Your Event
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
