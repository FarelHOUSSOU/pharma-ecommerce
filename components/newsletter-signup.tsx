"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

export function NewsletterSignup() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await supabase.from("newsletter_subscribers").insert({
        email,
        name,
        status: "active",
      })

      setSubmitted(true)
      setEmail("")
      setName("")
      setTimeout(() => setSubmitted(false), 3000)
    } catch (error) {
      console.error("Error subscribing:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-primary/10 rounded-lg p-6">
      <h3 className="text-xl font-bold mb-2 text-foreground">Subscribe to Our Newsletter</h3>
      <p className="text-muted-foreground mb-4">
        Get health tips, product recommendations, and exclusive offers delivered to your inbox.
      </p>

      {submitted && (
        <div className="bg-primary/20 border border-primary text-primary p-3 rounded-lg mb-4 text-sm">
          Thanks for subscribing! Check your email for confirmation.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition font-semibold disabled:opacity-50 text-sm"
        >
          {loading ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
    </div>
  )
}
