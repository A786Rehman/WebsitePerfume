"use client"

import Link from "next/link"
import { ShoppingCart, User, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import { useAuth } from "@/hooks/use-auth"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function Header() {
  const { cartItemCount, wishlist } = useCart()
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background shadow-sm animate-fade-in">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-primary hover:text-primary/90 transition-colors"
          prefetch={false}
        >
          <span className="text-2xl font-extrabold tracking-tight">Perfumebox</span>
          <span className="sr-only">Perfumebox Home</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className="text-foreground hover:text-primary transition-colors underline-offset-4"
            prefetch={false}
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-foreground hover:text-primary transition-colors underline-offset-4"
            prefetch={false}
          >
            Products
          </Link>
          <Link
            href="/about"
            className="text-foreground hover:text-primary transition-colors underline-offset-4"
            prefetch={false}
          >
            About
          </Link>
          <Link
            href=""
            className="text-foreground hover:text-primary transition-colors underline-offset-4"
            prefetch={false}
          >
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" size="icon" className="relative hover:bg-accent/10 transition-colors" asChild>
            <Link href="/wishlist">
              <Heart className="h-5 w-5 text-primary" />
              <span className="sr-only">Wishlist</span>
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs text-accent-foreground animate-bounce">
                  {wishlist.length}
                </span>
              )}
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="relative hover:bg-accent/10 transition-colors" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5 text-primary" />
              <span className="sr-only">Shopping Cart</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs text-accent-foreground animate-bounce">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </Button>
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-accent/10 transition-colors">
                  <User className="h-5 w-5 text-primary" />
                  <span className="sr-only">User Account</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Link href="/profile" className="w-full">
                    Profile ({user?.name || user?.email})
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="ghost" size="icon" className="hover:bg-accent/10 transition-colors" asChild>
              <Link href="/auth/login">
                <User className="h-5 w-5 text-primary" />
                <span className="sr-only">Login</span>
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
