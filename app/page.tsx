"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, Package, Truck, Shield, Clock } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 px-4 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Your Health, Our Priority</h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Quality pharmacy products delivered fast and reliably. Get medicines and health supplements from
                  trusted brands.
                </p>
                <div className="flex gap-4">
                  <Link
                    href="/shop"
                    className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition font-semibold flex items-center gap-2"
                  >
                    Shop Now <ArrowRight size={20} />
                  </Link>
                  <Link
                    href="/about"
                    className="border-2 border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary/5 transition font-semibold"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
              <div className="hidden md:block">
                <img src="/pharmacy-healthcare-products.jpg" alt="Healthcare" className="w-full rounded-lg shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Why Choose MediCare</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Quality Products</h3>
                <p className="text-sm text-muted-foreground">Genuine medications from trusted manufacturers</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="text-accent" size={32} />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground">Quick shipping to your doorstep</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Secure Checkout</h3>
                <p className="text-sm text-muted-foreground">Safe and encrypted payments</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="text-accent" size={32} />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">Always here to help you</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-4 bg-primary/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Start Your Health Journey Today</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Browse our wide selection of pharmacy products and get everything you need.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              Browse Products
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
