"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-12 text-center min-h-[calc(100vh-64px)] flex flex-col items-center justify-center animate-fade-in">
      <CheckCircle className="w-24 h-24 mx-auto text-primary mb-6 animate-bounce" />
      <h1 className="text-4xl font-bold text-foreground mb-4">Order Confirmed!</h1>
      <p className="text-lg text-muted-foreground mb-8 max-w-md">
        Thank you for your purchase. Your order has been placed successfully and will be processed shortly.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button asChild className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105">
          <Link href="/products">Continue Shopping</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="border-secondary text-secondary hover:bg-secondary/10 transition-all duration-300 hover:scale-105 bg-transparent"
        >
          <Link href="/profile/orders">View Order Details</Link>
        </Button>
      </div>
    </div>
  )
}
