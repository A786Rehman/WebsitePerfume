"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import Image from "next/image"
import { Separator } from "@/components/ui/separator"
import { CheckCircle } from "lucide-react"

export default function ReviewPage() {
  const { cart, cartTotal, clearCart } = useCart()
  const router = useRouter()

  const handlePlaceOrder = () => {
    // In a real app, send order to backend, process payment, etc.
    console.log("Placing order...")
    clearCart() // Clear cart after successful order
    router.push("/order-confirmation") // Redirect to a confirmation page
  }

  return (
    <div className="max-w-3xl mx-auto bg-card p-8 rounded-lg shadow-lg animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Review Your Order</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Order Summary */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-foreground">Items in Order</h3>
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={`${item.product.id}-${item.selectedSize}`} className="flex items-center gap-4">
                <div className="relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden">
                  <Image
                    src={item.product.images[0] || "/placeholder.svg"}
                    alt={item.product.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{item.product.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Size: {item.selectedSize}, Qty: {item.quantity}
                  </p>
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
          <Separator className="my-6 bg-border" />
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
        </div>

        {/* Shipping & Payment Details */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-foreground">Shipping Details</h3>
          <div className="border rounded-lg p-4 bg-muted/50 text-muted-foreground mb-6">
            <p>John Doe</p>
            <p>123 Main St</p>
            <p>Apt 4B</p>
            <p>Springfield, IL 62704</p>
            <p>United States</p>
          </div>

          <h3 className="text-xl font-semibold mb-4 text-foreground">Payment Method</h3>
          <div className="border rounded-lg p-4 bg-muted/50 text-muted-foreground">
            <p>Credit Card ending in **** 1234</p>
            <p>Expires 12/25</p>
          </div>
        </div>
      </div>

      <Separator className="my-8 bg-border" />

      <div className="flex justify-between mt-4">
        <Button
          variant="outline"
          onClick={() => router.back()}
          className="border-primary text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-[1.02]"
        >
          Back to Payment
        </Button>
        <Button
          onClick={handlePlaceOrder}
          className="bg-accent hover:bg-accent/90 transition-all duration-300 hover:scale-[1.02]"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Place Order
        </Button>
      </div>
    </div>
  )
}
