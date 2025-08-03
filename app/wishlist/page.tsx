"use client"

import Link from "next/link"
import Image from "next/image"
import { HeartCrack, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useCart()

  const handleAddToCartFromWishlist = (product: any) => {
    addToCart(product, product.sizes[0].label, 1) // Add default size and quantity
    removeFromWishlist(product.id) // Optionally remove from wishlist after adding to cart
  }

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center animate-fade-in">
        <HeartCrack className="w-24 h-24 mx-auto text-muted-foreground mb-6" />
        <h1 className="text-3xl font-bold text-foreground mb-4">Your Wishlist is Empty</h1>
        <p className="text-muted-foreground mb-8">Start adding your favorite perfumes to your wishlist!</p>
        <Button asChild className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105">
          <Link href="/products">Explore Products</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 animate-fade-in">
      <h1 className="text-4xl font-bold text-center mb-10 text-primary">Your Wishlist</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {wishlist.map((product) => (
          <Card
            key={product.id}
            className="w-full max-w-sm overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105 animate-fade-in"
          >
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
              <p className="text-xl font-bold text-foreground mt-2">
                ${Math.min(...product.sizes.map((s) => s.price)).toFixed(2)}
              </p>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex flex-col gap-2">
              <Button
                className="w-full bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02]"
                onClick={() => handleAddToCartFromWishlist(product)}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                className="w-full border-destructive text-destructive hover:bg-destructive/10 transition-all duration-300 hover:scale-[1.02] bg-transparent"
                onClick={() => removeFromWishlist(product.id)}
              >
                Remove
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
