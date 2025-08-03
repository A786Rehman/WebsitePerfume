"use client"

import Link from "next/link"
import Image from "next/image"
import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, cartTotal } = useCart()

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center animate-fade-in">
        <ShoppingCart className="w-24 h-24 mx-auto text-muted-foreground mb-6" />
        <h1 className="text-3xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Button asChild className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105">
          <Link href="/products">Start Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 animate-fade-in">
      <h1 className="text-4xl font-bold text-center mb-10 text-primary">Your Shopping Cart</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {cart.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedSize}`}
              className="flex items-center gap-4 border rounded-lg p-4 bg-card shadow-sm animate-fade-in"
            >
              <div className="relative w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src={item.product.images[0] || "/placeholder.svg"}
                  alt={item.product.name}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="flex-1 grid gap-1">
                <Link
                  href={`/products/${item.product.id}`}
                  className="font-semibold text-lg hover:text-primary transition-colors"
                  prefetch={false}
                >
                  {item.product.name}
                </Link>
                <p className="text-sm text-muted-foreground">{item.product.brand}</p>
                <p className="text-sm text-muted-foreground">Size: {item.selectedSize}</p>
                <p className="text-lg font-semibold text-foreground">
                  ${(item.product.sizes.find((s) => s.label === item.selectedSize)?.price || 0).toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 transition-all duration-200 hover:bg-muted bg-transparent"
                  onClick={() => updateCartQuantity(item.product.id, item.selectedSize, Math.max(1, item.quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    updateCartQuantity(item.product.id, item.selectedSize, Number.parseInt(e.target.value) || 1)
                  }
                  className="w-16 text-center"
                  min="1"
                />
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 transition-all duration-200 hover:bg-muted bg-transparent"
                  onClick={() => updateCartQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive hover:bg-destructive/10 transition-all duration-200"
                onClick={() => removeFromCart(item.product.id, item.selectedSize)}
              >
                <Trash2 className="h-5 w-5" />
                <span className="sr-only">Remove item</span>
              </Button>
            </div>
          ))}
        </div>

        <div className="md:col-span-1 border rounded-lg p-6 bg-card shadow-lg sticky top-24 animate-fade-in delay-200">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Order Summary</h2>
          <div className="space-y-2 text-muted-foreground">
            <div className="flex justify-between">
              <span>Subtotal ({cart.length} items)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>$0.00</span> {/* Placeholder */}
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>$0.00</span> {/* Placeholder */}
            </div>
            <Separator className="my-4 bg-border" />
            <div className="flex justify-between font-bold text-xl text-foreground">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
          <Button
            asChild
            className="w-full mt-6 bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02]"
          >
            <Link href="/checkout">Proceed to Checkout</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
