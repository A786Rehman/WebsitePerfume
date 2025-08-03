"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { Star, ShoppingCart } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useCart } from "@/context/cart-context"
import type { Product } from "@/types/ecommerce"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const lowestPrice = Math.min(...product.sizes.map((s) => s.price))

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault() // Prevent navigating to product page
    e.stopPropagation() // Stop event propagation
    addToCart(product, product.sizes[0].label, 1) // Add default size and quantity
  }

  return (
    <Card className="w-full max-w-sm overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105 animate-fade-in">
      <Link href={`/products/${product.id}`} className="block" prefetch={false}>
        <div className="relative h-60 w-full">
          <Image
            src={product.images[0] || "/placeholder.svg"}
            alt={product.name}
            fill
            style={{ objectFit: "cover" }}
            className="transition-opacity duration-300 hover:opacity-90"
          />
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/products/${product.id}`} prefetch={false}>
          <h3 className="text-lg font-semibold text-foreground line-clamp-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-1">{product.brand}</p>
        </Link>
        <div className="flex items-center gap-0.5 mt-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "w-4 h-4",
                i < Math.floor(product.rating) ? "fill-primary text-primary" : "fill-muted stroke-muted-foreground",
              )}
              aria-hidden="true"
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.reviews})</span>
        </div>
        <p className="text-xl font-bold text-foreground mt-2">${lowestPrice.toFixed(2)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full transition-all duration-300 hover:scale-[1.02]" onClick={handleAddToCart}>
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
