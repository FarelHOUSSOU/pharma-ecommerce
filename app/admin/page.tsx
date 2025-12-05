"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { BarChart, Users, Package, DollarSign } from "lucide-react"

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalUsers: 0,
  })
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    checkAdminAccess()
  }, [])

  const checkAdminAccess = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      const { data: profile } = await supabase.from("user_profiles").select("is_admin").eq("id", user.id).single()

      if (!profile?.is_admin) {
        router.push("/")
        return
      }

      setIsAdmin(true)
      fetchStats()
    } catch (error) {
      console.error("Error checking admin access:", error)
      router.push("/")
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const [ordersRes, productsRes, usersRes] = await Promise.all([
        supabase.from("orders").select("total_amount", { count: "exact" }),
        supabase.from("products").select("*", { count: "exact" }),
        supabase.from("user_profiles").select("*", { count: "exact" }),
      ])

      const totalRevenue = ordersRes.data?.reduce((sum: number, order: any) => sum + order.total_amount, 0) || 0

      setStats({
        totalOrders: ordersRes.count || 0,
        totalRevenue,
        totalProducts: productsRes.count || 0,
        totalUsers: usersRes.count || 0,
      })
    } catch (error) {
      console.error("Error fetching stats:", error)
    }
  }

  if (loading) return <div>Loading...</div>
  if (!isAdmin) return <div>Access denied</div>

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-foreground">Admin Dashboard</h1>
          <Link href="/" className="text-primary hover:underline">
            View Site
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalOrders}</p>
              </div>
              <BarChart className="text-primary" size={32} />
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-foreground">₦{(stats.totalRevenue / 1000).toFixed(0)}K</p>
              </div>
              <DollarSign className="text-accent" size={32} />
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Products</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalProducts}</p>
              </div>
              <Package className="text-primary" size={32} />
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Users</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalUsers}</p>
              </div>
              <Users className="text-accent" size={32} />
            </div>
          </div>
        </div>

        {/* Management Sections */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/admin/products">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-2">
                <Package className="text-primary" size={24} />
                <h2 className="text-xl font-bold text-foreground">Manage Products</h2>
              </div>
              <p className="text-muted-foreground">Add, edit, and remove products from the catalog</p>
            </div>
          </Link>

          <Link href="/admin/orders">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-2">
                <BarChart className="text-accent" size={24} />
                <h2 className="text-xl font-bold text-foreground">Manage Orders</h2>
              </div>
              <p className="text-muted-foreground">View and update order statuses</p>
            </div>
          </Link>

          <Link href="/admin/categories">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-2">
                <Package className="text-primary" size={24} />
                <h2 className="text-xl font-bold text-foreground">Manage Categories</h2>
              </div>
              <p className="text-muted-foreground">Create and organize product categories</p>
            </div>
          </Link>

          <Link href="/admin/users">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition cursor-pointer h-full">
              <div className="flex items-center gap-3 mb-2">
                <Users className="text-accent" size={24} />
                <h2 className="text-xl font-bold text-foreground">Manage Users</h2>
              </div>
              <p className="text-muted-foreground">View user accounts and manage access</p>
            </div>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}
