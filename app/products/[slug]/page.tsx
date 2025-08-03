import ProductDetails from "@/components/product-details"
import { products } from "@/lib/data"
import { notFound } from "next/navigation"

interface ProductPageProps {
  params: {
    slug: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.id === params.slug)

  if (!product) {
    notFound() // Render a 404 page if product is not found
  }

  return <ProductDetails product={product} />
}
