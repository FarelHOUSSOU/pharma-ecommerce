"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ShoppingCart, User, LogOut } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    router.push("/")
  }

  return (
    <nav className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              M
            </div>
            <span className="font-bold text-lg hidden sm:inline text-foreground">MediCare</span>
          </Link>

          <div className="hidden md:flex gap-8">
            <Link href="/shop" className="text-foreground hover:text-primary transition">
              Shop
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative p-2 text-foreground hover:text-primary transition">
              <ShoppingCart size={20} />
              <span className="absolute top-0 right-0 w-4 h-4 bg-destructive text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <Link href="/account" className="p-2 text-foreground hover:text-primary transition">
                  <User size={20} />
                </Link>
                <button onClick={handleLogout} className="p-2 text-foreground hover:text-primary transition">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition text-sm"
              >
                Login
              </Link>
            )}

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-2">
            <Link href="/shop" className="text-foreground hover:text-primary transition py-2">
              Shop
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition py-2">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition py-2">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
