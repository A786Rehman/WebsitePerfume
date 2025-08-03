"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Heart, Star, ShoppingCart } from "lucide-react"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import type { Product, Review } from "@/types/ecommerce"
import { useCart } from "@/context/cart-context"

interface ProductDetailsProps {
  product: Product
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { addToCart, addToWishlist, isProductInWishlist, removeFromWishlist } = useCart()
  const [mainImage, setMainImage] = useState(product.images[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[0].label)
  const [quantity, setQuantity] = useState("1")
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "r1",
      productId: product.id,
      author: "Alice Smith",
      rating: 5,
      comment: "Absolutely love this scent! It lasts all day and I get so many compliments.",
      date: "2023-10-26",
    },
    {
      id: "r2",
      productId: product.id,
      author: "Bob Johnson",
      rating: 4,
      comment: "Great fragrance, a bit strong at first but settles nicely. Good value for the price.",
      date: "2023-11-15",
    },
  ])
  const [newReviewText, setNewReviewText] = useState("")
  const [newReviewRating, setNewReviewRating] = useState(0)

  const currentPrice = product.sizes.find((size) => size.label === selectedSize)?.price || product.sizes[0].price
  const isInWishlist = isProductInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product, selectedSize, Number.parseInt(quantity))
  }

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newReviewText.trim() && newReviewRating > 0) {
      const newReview: Review = {
        id: `r${Date.now()}`,
        productId: product.id,
        author: "You", // In a real app, this would be the logged-in user's name
        rating: newReviewRating,
        comment: newReviewText.trim(),
        date: new Date().toISOString().split("T")[0],
      }
      setReviews((prev) => [...prev, newReview])
      setNewReviewText("")
      setNewReviewRating(0)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 animate-fade-in">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border shadow-md">
            <Image
              src={mainImage || "/placeholder.svg"}
              alt="Product main image"
              fill
              style={{ objectFit: "cover" }}
              className="transition-opacity duration-300"
              priority
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {product.images.map((image, index) => (
              <button
                key={index}
                className={cn(
                  "relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                  mainImage === image ? "border-primary shadow-md" : "border-transparent hover:border-gray-300",
                )}
                onClick={() => setMainImage(image)}
                aria-label={`View product image ${index + 1}`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`Product thumbnail ${index + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                  className="opacity-70 hover:opacity-100 transition-opacity"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details and Options */}
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
            <p className="text-lg text-muted-foreground">{product.brand}</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-5 h-5",
                      i < Math.floor(product.rating)
                        ? "fill-primary text-primary"
                        : "fill-muted stroke-muted-foreground",
                    )}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>
            <p className="text-2xl font-semibold mt-4 text-primary">${currentPrice.toFixed(2)}</p>
          </div>

          <Separator className="bg-border" />

          <div className="grid gap-4">
            <p className="text-muted-foreground">{product.description}</p>

            {/* Size Selection */}
            <div className="grid gap-2">
              <Label htmlFor="size" className="text-base font-semibold text-foreground">
                Size
              </Label>
              <RadioGroup
                id="size"
                defaultValue={product.sizes[0].label}
                className="flex items-center gap-2 flex-wrap"
                onValueChange={setSelectedSize}
              >
                {product.sizes.map((size) => (
                  <Label
                    key={size.label}
                    htmlFor={`size-${size.label}`}
                    className="border cursor-pointer rounded-md p-3 flex items-center gap-2 [&:has(:checked)]:bg-primary [&:has(:checked)]:text-primary-foreground [&:has(:checked)]:border-primary transition-colors duration-200 hover:bg-muted/50"
                  >
                    <RadioGroupItem id={`size-${size.label}`} value={size.label} className="sr-only" />
                    <span className="font-medium">{size.label}</span>
                    <span className="text-muted-foreground [&:has(input:checked)]:text-primary-foreground/80">
                      (${size.price.toFixed(2)})
                    </span>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            {/* Quantity Selector */}
            <div className="grid gap-2">
              <Label htmlFor="quantity" className="text-base font-semibold text-foreground">
                Quantity
              </Label>
              <Select defaultValue="1" onValueChange={setQuantity}>
                <SelectTrigger className="w-24 transition-all duration-200 hover:border-primary">
                  <SelectValue placeholder="1" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 sm:flex-row mt-4">
              <Button
                size="lg"
                className="flex-1 bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02]"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                className={cn(
                  "flex-1 bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-[1.02]",
                  isInWishlist && "bg-primary text-primary-foreground",
                )}
                onClick={handleToggleWishlist}
              >
                <Heart className="w-4 h-4 mr-2" />
                {isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
              </Button>
            </div>
          </div>

          <Separator className="bg-border" />

          {/* Long Description */}
          <div className="grid gap-4 text-sm leading-relaxed text-foreground">
            <h2 className="text-xl font-bold">Product Details</h2>
            <p>{product.longDescription}</p>
          </div>

          <Separator className="bg-border" />

          {/* Customer Reviews Section */}
          <div className="grid gap-6">
            <h2 className="text-xl font-bold text-foreground">Customer Reviews ({reviews.length})</h2>
            <div className="grid gap-4">
              {reviews.map((review) => (
                <div key={review.id} className="border rounded-lg p-4 bg-card shadow-sm animate-fade-in">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "w-4 h-4",
                            i < review.rating ? "fill-primary text-primary" : "fill-muted stroke-muted-foreground",
                          )}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-foreground">{review.author}</span>
                    <span className="text-xs text-muted-foreground"> - {review.date}</span>
                  </div>
                  <p className="text-sm text-foreground">{review.comment}</p>
                </div>
              ))}
            </div>

            {/* Add a Review Form */}
            <div className="border rounded-lg p-4 bg-card shadow-sm">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Write a Review</h3>
              <form onSubmit={handleReviewSubmit} className="grid gap-4">
                <div className="flex items-center gap-1">
                  <Label htmlFor="rating" className="sr-only">
                    Rating
                  </Label>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-6 h-6 cursor-pointer transition-colors duration-200",
                        i < newReviewRating
                          ? "fill-primary text-primary"
                          : "fill-muted stroke-muted-foreground hover:fill-primary/50",
                      )}
                      onClick={() => setNewReviewRating(i + 1)}
                      aria-label={`Rate ${i + 1} stars`}
                    />
                  ))}
                </div>
                <Textarea
                  id="review-comment"
                  placeholder="Share your thoughts on this product..."
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  rows={4}
                  className="transition-all duration-200 focus:border-primary focus:ring-primary"
                />
                <Button
                  type="submit"
                  className="bg-accent hover:bg-accent/90 transition-all duration-300 hover:scale-[1.02]"
                >
                  Submit Review
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
