"use client" // This component uses client-side hooks like useState

import { useState } from "react"
import Image from "next/image"
import { Heart, Star } from "lucide-react"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils" // Utility for conditionally joining class names

// Dummy product data - replace with actual data from your backend
const product = {
  name: "MC Despice",
  brand: "Maison Crivelli",
  description:
    "A captivating fragrance with notes of spice and warmth, perfect for those who appreciate depth and character.",
  longDescription:
    "MC Despice is an intriguing and complex fragrance that opens with a burst of vibrant spices, leading into a heart of rich, warm accords. Its unique blend creates a memorable and sophisticated scent experience, perfect for those who appreciate depth and character in their perfume. The base notes linger, leaving a lasting impression of elegance and allure. This fragrance is designed to evoke a sense of mystery and allure, making it an ideal choice for evening wear or special occasions. Crafted with high-quality ingredients, it offers excellent longevity and sillage.",
  rating: 4.5,
  reviews: 120,
  images: [
    "/placeholder.svg?height=600&width=600",
    "/placeholder.svg?height=600&width=600",
    "/placeholder.svg?height=600&width=600",
    "/placeholder.svg?height=600&width=600",
  ],
  sizes: [
    { label: "2ml", price: 15.0 },
    { label: "5ml", price: 30.0 },
    { label: "10ml", price: 55.0 },
  ],
}

export default function ProductDetailPage() {
  const [mainImage, setMainImage] = useState(product.images[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[0].label)

  const currentPrice = product.sizes.find((size) => size.label === selectedSize)?.price || product.sizes[0].price

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border">
            <Image
              src={mainImage || "/placeholder.svg"}
              alt="Product main image"
              fill
              style={{ objectFit: "cover" }}
              className="transition-opacity duration-300"
              priority // Prioritize loading the main image
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {product.images.map((image, index) => (
              <button
                key={index}
                className={cn(
                  "relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                  mainImage === image ? "border-primary" : "border-transparent hover:border-gray-300",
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
            <h1 className="text-3xl font-bold">{product.name}</h1>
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
                    aria-hidden="true" // Decorative stars
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>
            <p className="text-2xl font-semibold mt-4">${currentPrice.toFixed(2)}</p>
          </div>

          <Separator />

          <div className="grid gap-4">
            <p className="text-muted-foreground">{product.description}</p>

            {/* Size Selection */}
            <div className="grid gap-2">
              <Label htmlFor="size" className="text-base">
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
                    className="border cursor-pointer rounded-md p-3 flex items-center gap-2 [&:has(:checked)]:bg-muted [&:has(:checked)]:border-primary transition-colors duration-200"
                  >
                    <RadioGroupItem id={`size-${size.label}`} value={size.label} className="sr-only" />
                    <span className="font-medium">{size.label}</span>
                    <span className="text-muted-foreground">(${size.price.toFixed(2)})</span>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            {/* Quantity Selector */}
            <div className="grid gap-2">
              <Label htmlFor="quantity" className="text-base">
                Quantity
              </Label>
              <Select defaultValue="1">
                <SelectTrigger className="w-24">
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
              <Button size="lg" className="flex-1">
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" className="flex-1 bg-transparent">
                <Heart className="w-4 h-4 mr-2" />
                Add to Wishlist
              </Button>
            </div>
          </div>

          <Separator />

          {/* Long Description */}
          <div className="grid gap-4 text-sm leading-relaxed">
            <h2 className="text-xl font-bold">Product Details</h2>
            <p>{product.longDescription}</p>
          </div>
        </div>
        
      </div>
    </div>
    
  )
}
