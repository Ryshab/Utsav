"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"
import { useState } from "react"

export function Newsletter() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log("Subscribed:", email)
    setEmail("")
  }

  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl bg-secondary p-8 sm:p-12 lg:p-16 text-center border border-secondary/20 shadow-xl">
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute left-10 top-10 h-24 w-24 rounded-full bg-secondary-foreground blur-2xl" />
            <div className="absolute right-10 bottom-10 h-32 w-32 rounded-full bg-secondary-foreground blur-2xl" />
          </div>

          <div className="relative">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-secondary-foreground/10 mb-6">
              <Mail className="h-7 w-7 text-secondary-foreground" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl mb-4">
              Stay Updated
            </h2>
            <p className="mx-auto max-w-xl text-pretty text-lg text-secondary-foreground/90 leading-relaxed mb-8">
              Get the latest events, festivals, and community updates delivered to your inbox
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="sm:w-80 bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/60"
              />
              <Button type="submit" className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
