import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Privacy Policy</h1>

        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Introduction</h2>
            <p>
              MediCare respects your privacy. This privacy policy explains how we collect, use, and protect your
              personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Information We Collect</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Personal information: name, email, phone number, address</li>
              <li>Order history and payment information</li>
              <li>Device information and usage data</li>
              <li>Communication preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process your orders and payments</li>
              <li>Provide customer support</li>
              <li>Improve our services</li>
              <li>Send promotional content (with your consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your data from unauthorized access,
              alteration, disclosure, or destruction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Contact Us</h2>
            <p>If you have any questions about this privacy policy, please contact us at privacy@medicare.ng</p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
