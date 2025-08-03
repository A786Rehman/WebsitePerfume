"use client"

import type React from "react"

import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface CheckoutLayoutProps {
  children: React.ReactNode
}

const checkoutSteps = [
  { name: "Cart", path: "/cart" },
  { name: "Shipping", path: "/checkout/shipping" },
  { name: "Payment", path: "/checkout/payment" },
  { name: "Review", path: "/checkout/review" },
]

export default function CheckoutLayout({ children }: CheckoutLayoutProps) {
  const pathname = usePathname()

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 animate-fade-in">
      <h1 className="text-4xl font-bold text-center mb-10 text-primary">Checkout</h1>
      <div className="flex justify-center mb-8">
        <nav className="flex space-x-4">
          {checkoutSteps.map((step, index) => (
            <Link
              key={step.path}
              href={step.path}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200",
                pathname === step.path
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
              prefetch={false}
            >
              {step.name}
            </Link>
          ))}
        </nav>
      </div>
      <Separator className="mb-8 bg-border" />
      {children}
    </div>
  )
}
