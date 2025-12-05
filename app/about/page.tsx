import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-8 text-foreground">About MediCare</h1>

          <div className="prose prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">Our Mission</h2>
              <p className="text-muted-foreground">
                At MediCare, we believe that quality healthcare products should be accessible to everyone. Our mission
                is to provide affordable, genuine medications and health supplements delivered conveniently to your
                doorstep.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">Why Choose Us</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ 100% Authentic Products - All medications sourced from licensed manufacturers</li>
                <li>✓ Fast Delivery - Quick shipping to most locations in Nigeria</li>
                <li>✓ Secure Checkout - Multiple payment options with secure processing</li>
                <li>✓ Expert Support - Professional pharmacy staff available 24/7</li>
                <li>✓ Competitive Prices - Affordable prices without compromising quality</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">Contact Us</h2>
              <p className="text-muted-foreground">
                Have questions? We're here to help!
                <br />
                Email: support@medicare.ng
                <br />
                Phone: +234 800 123 4567
                <br />
                Hours: 24/7 Customer Support
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
