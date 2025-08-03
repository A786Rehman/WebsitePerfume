export interface Product {
  id: string
  name: string
  brand: string
  description: string
  longDescription: string
  rating: number
  reviews: number
  images: string[]
  sizes: { label: string; price: number }[]
}

export interface CartItem {
  product: Product
  selectedSize: string
  quantity: number
}

export interface Review {
  id: string
  productId: string
  author: string
  rating: number
  comment: string
  date: string
}

export interface User {
  id: string
  email: string
  name?: string
}
