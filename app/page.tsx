import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import ProductCard from "@/components/product-card"
import { products } from "@/lib/data"

export default function HomePage() {
  const featuredProducts = products.slice(0, 3) // Show first 3 products as featured

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center justify-center text-center bg-gradient-to-r from-primary to-accent text-primary-foreground overflow-hidden animate-fade-in">
        <Image
          src="/placeholder.svg?height=500&width=1920"
          alt="Hero Background"
          fill
          style={{ objectFit: "cover" }}
          className="absolute inset-0 z-0 opacity-20"
          priority
        />
        <div className="relative z-10 space-y-4 px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight animate-slide-in-right">
            Discover Your Signature Scent
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto animate-fade-in delay-200">
            Explore our exquisite collection of perfumes and find the perfect fragrance for every occasion.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-all duration-300 hover:scale-105 animate-fade-in delay-400"
          >
            <Link href="/products" prefetch={false}>
              Shop Now
            </Link>
          </Button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
         
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>













        </div>
        
      </section>

      {/* About Us / Call to Action Section */}
      
    </div>
  )
}
