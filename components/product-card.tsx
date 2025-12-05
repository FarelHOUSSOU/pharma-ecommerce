"use client"

import type React from "react"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function ProductCard({ product }: { product: any }) {
  const [loading, setLoading] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      await supabase.from("cart_items").upsert({
        user_id: user.id,
        product_id: product.id,
        quantity: 1,
      })

      router.refresh()
    } catch (error) {
      console.error("Error adding to cart:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-card border border-border rounded-lg hover:shadow-lg transition cursor-pointer h-full flex flex-col">
        <div className="relative">
          <img
            src={product.image_url || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          {product.stock_quantity === 0 && (
            <div className="absolute inset-0 bg-black/50 rounded-t-lg flex items-center justify-center">
              <span className="text-white font-semibold">Out of Stock</span>
            </div>
          )}
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-foreground line-clamp-2 mb-2">{product.name}</h3>
          {product.manufacturer && <p className="text-xs text-muted-foreground mb-2">{product.manufacturer}</p>}
          <p className="text-sm text-muted-foreground mb-4 flex-1">{product.description.substring(0, 50)}...</p>
          <div className="flex justify-between items-center">
            <span className="font-bold text-lg text-primary">₦{product.price.toLocaleString()}</span>
            <button
              onClick={handleAddToCart}
              disabled={loading || product.stock_quantity === 0}
              className="bg-primary text-primary-foreground p-2 rounded-lg hover:bg-primary/90 transition disabled:opacity-50"
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
