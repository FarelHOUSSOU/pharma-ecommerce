"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/client"
import { useParams, useRouter } from "next/navigation"
import { ShoppingCart } from "lucide-react"
import Link from "next/link"

export default function ProductPage() {
  const [product, setProduct] = useState<any>(null)
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const params = useParams()
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    fetchProduct()
  }, [])

  const fetchProduct = async () => {
    try {
      const [productRes, reviewsRes] = await Promise.all([
        supabase.from("products").select("*").eq("id", params.id).single(),
        supabase.from("reviews").select("*").eq("product_id", params.id),
      ])

      if (productRes.data) setProduct(productRes.data)
      if (reviewsRes.data) setReviews(reviewsRes.data)
    } catch (error) {
      console.error("Error fetching product:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async () => {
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
        quantity,
      })

      router.push("/cart")
    } catch (error) {
      console.error("Error adding to cart:", error)
    }
  }

  if (loading) return <div>Loading...</div>
  if (!product) return <div>Product not found</div>

  const avgRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
        <Link href="/shop" className="text-primary hover:underline mb-6 inline-block">
          ← Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <img src={product.image_url || "/placeholder.svg"} alt={product.name} className="w-full rounded-lg" />
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-2 text-foreground">{product.name}</h1>
            {product.manufacturer && <p className="text-muted-foreground mb-4">{product.manufacturer}</p>}

            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg font-bold text-primary">{avgRating}</span>
              <span className="text-muted-foreground">({reviews.length} reviews)</span>
            </div>

            <p className="text-4xl font-bold text-primary mb-6">₦{product.price.toLocaleString()}</p>

            <p className="text-muted-foreground mb-6">{product.description}</p>

            {product.is_prescription_required && (
              <div className="bg-yellow-500/10 border border-yellow-500 text-yellow-700 p-3 rounded-lg mb-6 text-sm">
                This product requires a valid prescription
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-foreground font-medium">Quantity:</label>
                <div className="flex items-center border border-border rounded-lg">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-border">
                    -
                  </button>
                  <span className="px-4 py-2">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-border">
                    +
                  </button>
                </div>
              </div>

              {product.stock_quantity === 0 ? (
                <button
                  disabled
                  className="w-full bg-muted text-muted-foreground py-3 rounded-lg font-semibold cursor-not-allowed"
                >
                  Out of Stock
                </button>
              ) : (
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition font-semibold flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} /> Add to Cart
                </button>
              )}
            </div>

            <div className="mt-8 p-4 bg-card border border-border rounded-lg">
              <h3 className="font-semibold text-foreground mb-2">Stock Information</h3>
              <p className="text-muted-foreground">{product.stock_quantity} units available</p>
            </div>
          </div>
        </div>

        {reviews.length > 0 && (
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Customer Reviews</h2>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-border pb-4 last:border-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-foreground">Rating: {review.rating}/5</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{new Date(review.created_at).toLocaleDateString()}</p>
                  </div>
                  {review.comment && <p className="text-muted-foreground">{review.comment}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
