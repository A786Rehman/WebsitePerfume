"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { CreditCard, Banknote } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export default function PaymentPage() {
  const router = useRouter()
  const [paymentMethod, setPaymentMethod] = useState("credit-card")
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  })

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setCardDetails((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, process payment
    console.log("Payment Method:", paymentMethod)
    if (paymentMethod === "credit-card") {
      console.log("Card Details:", cardDetails)
    }
    router.push("/checkout/review")
  }

  return (
    <div className="max-w-2xl mx-auto bg-card p-8 rounded-lg shadow-lg animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Payment Information</h2>
      <form onSubmit={handleSubmit} className="grid gap-6">
        <RadioGroup defaultValue="credit-card" onValueChange={setPaymentMethod} className="grid gap-4">
          <Label
            htmlFor="credit-card"
            className="flex items-center gap-3 rounded-md border p-4 cursor-pointer transition-colors duration-200 [&:has(:checked)]:bg-primary [&:has(:checked)]:text-primary-foreground [&:has(:checked)]:border-primary hover:bg-muted/50"
          >
            <RadioGroupItem id="credit-card" value="credit-card" className="sr-only" />
            <CreditCard className="w-6 h-6" />
            <span className="font-medium">Credit Card</span>
          </Label>
          <Label
            htmlFor="paypal"
            className="flex items-center gap-3 rounded-md border p-4 cursor-pointer transition-colors duration-200 [&:has(:checked)]:bg-primary [&:has(:checked)]:text-primary-foreground [&:has(:checked)]:border-primary hover:bg-muted/50"
          >
            <RadioGroupItem id="paypal" value="paypal" className="sr-only" />
            <Banknote className="w-6 h-6" />
            <span className="font-medium">PayPal</span>
          </Label>
        </RadioGroup>

        {paymentMethod === "credit-card" && (
          <div className="grid gap-4 mt-4">
            <div className="grid gap-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                type="text"
                placeholder="XXXX XXXX XXXX XXXX"
                required
                value={cardDetails.cardNumber}
                onChange={handleCardChange}
                className="transition-all duration-200 focus:border-primary focus:ring-primary"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cardName">Name on Card</Label>
              <Input
                id="cardName"
                type="text"
                placeholder="John Doe"
                required
                value={cardDetails.cardName}
                onChange={handleCardChange}
                className="transition-all duration-200 focus:border-primary focus:ring-primary"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="expiryDate">Expiry Date (MM/YY)</Label>
                <Input
                  id="expiryDate"
                  type="text"
                  placeholder="MM/YY"
                  required
                  value={cardDetails.expiryDate}
                  onChange={handleCardChange}
                  className="transition-all duration-200 focus:border-primary focus:ring-primary"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  type="text"
                  placeholder="XXX"
                  required
                  value={cardDetails.cvv}
                  onChange={handleCardChange}
                  className="transition-all duration-200 focus:border-primary focus:ring-primary"
                />
              </div>
            </div>
          </div>
        )}

        <Separator className="my-4 bg-border" />

        <div className="flex justify-between mt-4">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="border-primary text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-[1.02]"
          >
            Back to Shipping
          </Button>
          <Button
            type="submit"
            className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02]"
          >
            Continue to Review
          </Button>
        </div>
      </form>
    </div>
  )
}
