"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import Image from "next/image"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart } from "lucide-react"

export default function CheckoutSummaryPage() {
  const { cart, cartTotal } = useCart()
  const router = useRouter()

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <ShoppingCart className="w-24 h-24 mx-auto text-muted-foreground mb-6" />
        <h2 className="text-2xl font-bold text-foreground mb-4">Your cart is empty!</h2>
        <p className="text-muted-foreground mb-8">Please add items to your cart before checking out.</p>
        <Button asChild className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105">
          <Link href="/products">Go to Products</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-bold mb-6 text-foreground">Order Summary</h2>
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedSize}`}
              className="flex items-center gap-4 border rounded-lg p-3 bg-card shadow-sm"
            >
              <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src={item.product.images[0] || "/placeholder.svg"}
                  alt={item.product.name}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">{item.product.name}</p>
                <p className="text-sm text-muted-foreground">Size: {item.selectedSize}</p>
                <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                <p className="font-semibold text-primary">
                  $
                  {(
                    (item.product.sizes.find((s) => s.label === item.selectedSize)?.price || 0) * item.quantity
                  ).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border rounded-lg p-6 bg-card shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-foreground">Order Total</h2>
        <div className="space-y-2 text-muted-foreground">
          <div className="flex justify-between">
            <span>Subtotal ({cart.length} items)</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>$0.00</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>$0.00</span>
          </div>
          <Separator className="my-4 bg-border" />
          <div className="flex justify-between font-bold text-xl text-foreground">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
        <Button
          onClick={() => router.push("/checkout/shipping")}
          className="w-full mt-6 bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02]"
        >
          Proceed to Shipping
        </Button>
      </div>
    </div>
  )
}
