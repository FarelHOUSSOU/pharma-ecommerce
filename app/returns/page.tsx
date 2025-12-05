import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function ReturnsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Returns & Refunds</h1>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Return Policy</h2>
            <p className="text-muted-foreground mb-4">
              We want you to be completely satisfied with your purchase. If you're not happy with your order, here's
              what you need to know:
            </p>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-3">30-Day Return Window</h3>
              <p className="text-muted-foreground mb-4">
                You have 30 days from the date you receive your order to request a return or refund.
              </p>

              <h3 className="font-semibold text-foreground mb-3">Eligibility Requirements</h3>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li>Products must be unopened and in original packaging</li>
                <li>Must not be damaged or heavily used</li>
                <li>Must include all original accessories and documentation</li>
                <li>Prescription medications cannot be returned</li>
              </ul>

              <h3 className="font-semibold text-foreground mb-3">How to Request a Return</h3>
              <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                <li>Log in to your account</li>
                <li>Go to "My Orders"</li>
                <li>Select the order you want to return</li>
                <li>Click "Request Return"</li>
                <li>Follow the instructions to ship the item back</li>
              </ol>

              <h3 className="font-semibold text-foreground mb-3">Refund Processing</h3>
              <p className="text-muted-foreground">
                Once we receive and inspect your return, we'll process your refund within 5-7 business days. The refund
                will be credited to your original payment method.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Shipping for Returns</h2>
            <p className="text-muted-foreground">
              Return shipping is free for defective items. For other returns, customers are responsible for return
              shipping costs unless the error was on our part.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Damaged or Defective Items</h2>
            <p className="text-muted-foreground mb-4">
              If you receive a damaged or defective item, please contact our support team immediately with photos of the
              damage. We'll arrange for a replacement or refund right away.
            </p>
            <p className="text-muted-foreground">Email: support@medicare.ng</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Exceptions</h2>
            <p className="text-muted-foreground">The following items cannot be returned or refunded:</p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
              <li>Opened or used medications</li>
              <li>Prescription medications</li>
              <li>Items purchased on clearance</li>
              <li>Items without original packaging</li>
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
