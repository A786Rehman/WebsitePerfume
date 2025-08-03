"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

export default function ShippingPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    fullName: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, save shipping info to state/backend
    console.log("Shipping Info:", formData)
    router.push("/checkout/payment")
  }

  return (
    <div className="max-w-2xl mx-auto bg-card p-8 rounded-lg shadow-lg animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Shipping Information</h2>
      <form onSubmit={handleSubmit} className="grid gap-6">
        <div className="grid gap-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={handleChange}
            className="transition-all duration-200 focus:border-primary focus:ring-primary"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="address1">Address Line 1</Label>
          <Input
            id="address1"
            type="text"
            required
            value={formData.address1}
            onChange={handleChange}
            className="transition-all duration-200 focus:border-primary focus:ring-primary"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="address2">Address Line 2 (Optional)</Label>
          <Input
            id="address2"
            type="text"
            value={formData.address2}
            onChange={handleChange}
            className="transition-all duration-200 focus:border-primary focus:ring-primary"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              type="text"
              required
              value={formData.city}
              onChange={handleChange}
              className="transition-all duration-200 focus:border-primary focus:ring-primary"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="state">State/Province</Label>
            <Input
              id="state"
              type="text"
              required
              value={formData.state}
              onChange={handleChange}
              className="transition-all duration-200 focus:border-primary focus:ring-primary"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="zip">Zip/Postal Code</Label>
            <Input
              id="zip"
              type="text"
              required
              value={formData.zip}
              onChange={handleChange}
              className="transition-all duration-200 focus:border-primary focus:ring-primary"
            />
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="country">Country</Label>
          <Select
            onValueChange={(value) => setFormData((prev) => ({ ...prev, country: value }))}
            defaultValue={formData.country}
          >
            <SelectTrigger id="country" className="transition-all duration-200 focus:border-primary focus:ring-primary">
              <SelectValue placeholder="Select a country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="USA">United States</SelectItem>
              <SelectItem value="CAN">Canada</SelectItem>
              <SelectItem value="GBR">United Kingdom</SelectItem>
              <SelectItem value="AUS">Australia</SelectItem>
              {/* Add more countries as needed */}
            </SelectContent>
          </Select>
        </div>
        <div className="flex justify-between mt-4">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="border-primary text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-[1.02]"
          >
            Back to Cart
          </Button>
          <Button
            type="submit"
            className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02]"
          >
            Continue to Payment
          </Button>
        </div>
      </form>
    </div>
  )
}
