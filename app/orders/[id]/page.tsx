"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { CheckCircle } from "lucide-react"

export default function OrderPage() {
  const [order, setOrder] = useState<any>(null)
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const params = useParams()
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    fetchOrder()
  }, [])

  const fetchOrder = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      const { data: orderData } = await supabase
        .from("orders")
        .select("*")
        .eq("id", params.id)
        .eq("user_id", user.id)
        .single()

      if (!orderData) {
        router.push("/account")
        return
      }

      setOrder(orderData)

      const { data: itemsData } = await supabase.from("order_items").select("*, products(*)").eq("order_id", params.id)

      setItems(itemsData || [])
    } catch (error) {
      console.error("Error fetching order:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Loading...</div>
  if (!order) return <div>Order not found</div>

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-12">
        <div className="bg-card border border-border rounded-lg p-8 text-center mb-8">
          <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2 text-foreground">Order Confirmed</h1>
          <p className="text-muted-foreground mb-4">Thank you for your purchase!</p>
          <p className="text-2xl font-bold text-primary">₦{order.total_amount.toLocaleString()}</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-foreground">Order Details</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Order Number</p>
              <p className="font-semibold text-foreground">{order.order_number}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Order Date</p>
              <p className="font-semibold text-foreground">{new Date(order.created_at).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Status</p>
              <p className="font-semibold text-foreground capitalize">{order.status}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Payment Status</p>
              <p className="font-semibold text-foreground capitalize">{order.payment_status}</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-foreground">Items</h2>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between border-b border-border pb-3">
                <div>
                  <p className="font-medium text-foreground">{item.products.name}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold">₦{(item.unit_price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-foreground">Shipping Address</h2>
          <p className="text-foreground">{order.shipping_address}</p>
          <p className="text-foreground">
            {order.shipping_city}, {order.shipping_state} {order.shipping_postal_code}
          </p>
          <p className="text-foreground">{order.shipping_country}</p>
        </div>

        <div className="flex gap-4">
          <Link
            href="/account"
            className="flex-1 text-center bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition font-semibold"
          >
            View All Orders
          </Link>
          <Link
            href="/shop"
            className="flex-1 text-center border border-border text-foreground py-3 rounded-lg hover:bg-border/50 transition font-semibold"
          >
            Continue Shopping
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}
