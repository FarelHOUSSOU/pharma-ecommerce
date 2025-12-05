import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function ShippingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Shipping Information</h1>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Shipping Rates & Delivery Times</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">Lagos Delivery</h3>
                <p className="text-muted-foreground mb-2">₦500 flat rate</p>
                <p className="text-muted-foreground">2-3 business days</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">Other States (Within Nigeria)</h3>
                <p className="text-muted-foreground mb-2">₦1,500 - ₦3,000 depending on location</p>
                <p className="text-muted-foreground">3-5 business days</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Processing Time</h2>
            <p className="text-muted-foreground mb-4">
              All orders are processed within 24 hours. Processing time does not include shipping time. Orders placed
              during weekends or holidays may take an additional day to process.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Order Tracking</h2>
            <p className="text-muted-foreground mb-4">
              Once your order ships, you'll receive a tracking number via email. You can use this number to track your
              package in real-time on our partner courier's website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Delivery Options</h2>
            <ul className="space-y-3">
              <li className="bg-card border border-border rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-1">Standard Delivery</h3>
                <p className="text-muted-foreground text-sm">
                  Delivery to your specified address during business hours
                </p>
              </li>
              <li className="bg-card border border-border rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-1">Pickup Point</h3>
                <p className="text-muted-foreground text-sm">Pick up your order from our designated pickup locations</p>
              </li>
              <li className="bg-card border border-border rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-1">Express Delivery (Coming Soon)</h3>
                <p className="text-muted-foreground text-sm">Next-day delivery for orders placed before 12 PM</p>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">International Shipping</h2>
            <p className="text-muted-foreground mb-4">
              We currently only ship within Nigeria. International shipping will be available soon. Contact our support
              team for more information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Delivery Issues</h2>
            <p className="text-muted-foreground mb-4">
              If you experience any issues with your delivery, please contact our support team:
            </p>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-muted-foreground">Email: support@medicare.ng</p>
              <p className="text-muted-foreground">Phone: +234 800 123 4567</p>
              <p className="text-muted-foreground">Hours: Available 24/7</p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
