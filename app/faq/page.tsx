import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Browse our shop, add items to your cart, and proceed to checkout. Fill in your details and choose a payment method.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Stripe (card payments), PayPal, MTN Mobile Money, and Moov Money. Choose your preferred payment method at checkout.",
  },
  {
    question: "How does MTN Mobile Money work?",
    answer:
      "Select MTN Mobile Money at checkout, enter your phone number, and you'll receive a payment prompt on your phone. Dial the USSD code or approve the payment when prompted.",
  },
  {
    question: "How does Moov Money work?",
    answer:
      "Select Moov Money at checkout, provide your phone number, and follow the payment instructions. Your money will be deducted from your Moov Money wallet.",
  },
  {
    question: "How does PayPal work?",
    answer:
      "Select PayPal at checkout and you'll be redirected to PayPal to complete your payment securely. You can use your PayPal wallet or linked credit/debit card.",
  },
  {
    question: "How long does delivery take?",
    answer: "Most orders are delivered within 2-3 business days in Lagos. Other locations may take 3-5 business days.",
  },
  {
    question: "Can I return items?",
    answer: "Yes, unopened items can be returned within 30 days for a full refund.",
  },
  {
    question: "Is my payment information secure?",
    answer:
      "Yes, all payments are processed through secure, encrypted connections using industry-standard security protocols. Your payment details are never stored on our servers.",
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Frequently Asked Questions</h1>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <details key={index} className="bg-card border border-border rounded-lg p-6 cursor-pointer group">
              <summary className="font-semibold text-foreground text-lg flex justify-between items-center">
                {faq.question}
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-muted-foreground mt-4">{faq.answer}</p>
            </details>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
