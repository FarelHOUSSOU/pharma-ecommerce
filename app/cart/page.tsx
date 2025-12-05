"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Trash2, Plus, Minus } from "lucide-react"
import { useRouter } from "next/navigation"

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    fetchCart()
  }, [])

  const fetchCart = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      const { data } = await supabase.from("cart_items").select("*, products(*)").eq("user_id", user.id)

      setCartItems(data || [])
    } catch (error) {
      console.error("Error fetching cart:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveItem = async (cartItemId: string) => {
    await supabase.from("cart_items").delete().eq("id", cartItemId)
    fetchCart()
  }

  const handleUpdateQuantity = async (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(cartItemId)
    } else {
      await supabase.from("cart_items").update({ quantity }).eq("id", cartItemId)
      fetchCart()
    }
  }

  const total = cartItems.reduce((sum, item) => sum + item.products.price * item.quantity, 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Shopping Cart</h1>

        {loading ? (
          <div className="text-center py-12">Loading cart...</div>
        ) : cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Your cart is empty</p>
            <Link
              href="/shop"
              className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="bg-card border border-border rounded-lg p-4 flex gap-4">
                    <img
                      src={item.products.image_url || "/placeholder.svg"}
                      alt={item.products.name}
                      className="w-24 h-24 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{item.products.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">₦{item.products.price.toLocaleString()}</p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-border rounded"
                        >
                          <Minus size={18} />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-border rounded"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right flex flex-col justify-between">
                      <span className="font-bold">₦{(item.products.price * item.quantity).toLocaleString()}</span>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-destructive hover:text-destructive/80 transition"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 h-fit">
              <h2 className="text-xl font-bold mb-4 text-foreground">Order Summary</h2>
              <div className="space-y-3 border-b border-border pb-4 mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₦{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>₦500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>₦{Math.round(total * 0.05).toLocaleString()}</span>
                </div>
              </div>
              <div className="flex justify-between mb-6 text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">₦{(total + 500 + Math.round(total * 0.05)).toLocaleString()}</span>
              </div>
              <Link
                href="/checkout"
                className="w-full block text-center bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition font-semibold"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/shop"
                className="w-full block text-center border border-border text-foreground py-3 rounded-lg hover:bg-border/50 transition font-semibold mt-2"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
