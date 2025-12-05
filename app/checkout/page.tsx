"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { loadStripe } from "@stripe/stripe-js"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("stripe")
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  })
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    fetchCheckoutData()
  }, [])

  const fetchCheckoutData = async () => {
    try {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser()

      if (!authUser) {
        router.push("/auth/login")
        return
      }

      setUser(authUser)

      const [cartRes, profileRes] = await Promise.all([
        supabase.from("cart_items").select("*, products(*)").eq("user_id", authUser.id),
        supabase.from("user_profiles").select("*").eq("id", authUser.id).single(),
      ])

      setCartItems(cartRes.data || [])

      if (profileRes.data) {
        setFormData({
          fullName: profileRes.data.full_name || "",
          email: profileRes.data.email || "",
          phone: profileRes.data.phone || "",
          address: profileRes.data.address || "",
          city: profileRes.data.city || "",
          state: profileRes.data.state || "",
          postalCode: profileRes.data.postal_code || "",
        })
      }
    } catch (error) {
      console.error("Error fetching checkout data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const total = cartItems.reduce((sum, item) => sum + item.products.price * item.quantity, 0)
  const shipping = 500
  const tax = Math.round(total * 0.05)
  const finalTotal = total + shipping + tax

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    setProcessing(true)
    setError(null)

    try {
      // Create order first
      const orderNumber = `ORD-${Date.now()}`
      const { data: order } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          order_number: orderNumber,
          status: "pending",
          total_amount: finalTotal,
          payment_method: paymentMethod,
          payment_status: "pending",
          shipping_address: formData.address,
          shipping_city: formData.city,
          shipping_state: formData.state,
          shipping_postal_code: formData.postalCode,
          shipping_country: "Nigeria",
        })
        .select()
        .single()

      if (!order) throw new Error("Failed to create order")

      // Add order items
      const orderItems = cartItems.map((item) => ({
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        unit_price: item.products.price,
      }))

      await supabase.from("order_items").insert(orderItems)

      if (paymentMethod === "stripe") {
        const response = await fetch("/api/create-payment-intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: order.id,
            amount: finalTotal * 100,
            email: formData.email,
          }),
        })

        const { clientSecret } = await response.json()

        const stripe = await stripePromise
        if (!stripe) throw new Error("Stripe not loaded")

        const result = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: {
              token: "tok_visa",
            },
            billing_details: {
              name: formData.fullName,
              email: formData.email,
            },
          },
        })

        if (result.error) {
          setError(result.error.message || "Payment failed")
        } else {
          // Clear cart
          await supabase.from("cart_items").delete().eq("user_id", user.id)
          router.push(`/orders/${order.id}`)
        }
      } else if (paymentMethod === "paypal") {
        const response = await fetch("/api/create-paypal-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: order.id,
            amount: finalTotal,
            email: formData.email,
            fullName: formData.fullName,
            phone: formData.phone,
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          setError(data.error)
          return
        }

        // Redirect to PayPal
        window.location.href = data.redirectUrl
      } else if (paymentMethod === "mtn") {
        const response = await fetch("/api/create-mtn-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: order.id,
            amount: finalTotal,
            email: formData.email,
            fullName: formData.fullName,
            phone: formData.phone,
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          setError(data.error)
          return
        }

        alert(`${data.message}\n\nTransaction ID: ${data.transactionId}`)
        // Clear cart and redirect to order
        await supabase.from("cart_items").delete().eq("user_id", user.id)
        router.push(`/orders/${order.id}`)
      } else if (paymentMethod === "moov") {
        const response = await fetch("/api/create-moov-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: order.id,
            amount: finalTotal,
            email: formData.email,
            fullName: formData.fullName,
            phone: formData.phone,
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          setError(data.error)
          return
        }

        alert(`${data.message}\n\nTransaction ID: ${data.transactionId}`)
        // Clear cart and redirect to order
        await supabase.from("cart_items").delete().eq("user_id", user.id)
        router.push(`/orders/${order.id}`)
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setProcessing(false)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Checkout</h1>

        {error && (
          <div className="bg-destructive/10 border border-destructive text-destructive p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleCheckout} className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4 text-foreground">Shipping Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Postal Code"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4 text-foreground">Payment Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center p-3 border border-border rounded-lg cursor-pointer hover:bg-border/50 transition">
                    <input
                      type="radio"
                      value="stripe"
                      checked={paymentMethod === "stripe"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <span className="font-medium text-foreground">Stripe (Card Payment)</span>
                  </label>
                  <label className="flex items-center p-3 border border-border rounded-lg cursor-pointer hover:bg-border/50 transition">
                    <input
                      type="radio"
                      value="paypal"
                      checked={paymentMethod === "paypal"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <span className="font-medium text-foreground">PayPal</span>
                  </label>
                  <label className="flex items-center p-3 border border-border rounded-lg cursor-pointer hover:bg-border/50 transition">
                    <input
                      type="radio"
                      value="mtn"
                      checked={paymentMethod === "mtn"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <span className="font-medium text-foreground">MTN Mobile Money</span>
                  </label>
                  <label className="flex items-center p-3 border border-border rounded-lg cursor-pointer hover:bg-border/50 transition">
                    <input
                      type="radio"
                      value="moov"
                      checked={paymentMethod === "moov"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <span className="font-medium text-foreground">Moov Money</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition font-semibold disabled:opacity-50"
              >
                {processing ? "Processing..." : `Pay ₦${finalTotal.toLocaleString()}`}
              </button>
            </form>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 h-fit">
            <h2 className="text-xl font-bold mb-4 text-foreground">Order Summary</h2>
            <div className="space-y-3 mb-4 border-b border-border pb-4 max-h-48 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.products.name} x{item.quantity}
                  </span>
                  <span>₦{(item.products.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>₦{shipping.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (5%)</span>
                <span>₦{tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t border-border pt-2 mt-2">
                <span>Total</span>
                <span className="text-primary">₦{finalTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
