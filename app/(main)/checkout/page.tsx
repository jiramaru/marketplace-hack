"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Loader2, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-store"
import { toast } from "sonner"

export default function CheckoutPage() {
  const { items, total, clear } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-8">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="mt-4 text-xl font-bold text-foreground">Nothing to checkout</h1>
        <p className="mt-2 text-sm text-muted-foreground">Add items to your cart first</p>
        <Button className="mt-6" asChild>
          <Link href="/products">Browse Products</Link>
        </Button>
      </div>
    )
  }

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // TODO: Replace with Supabase order creation
    setTimeout(() => {
      clear()
      setLoading(false)
      toast.success("Order placed successfully!")
      router.push("/orders")
    }, 1500)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="mt-8 flex flex-col gap-8 lg:flex-row">
        {/* Form */}
        <div className="flex-1">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">Shipping Information</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="Jane" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Doe" required />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="123 Main St" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="San Francisco" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="zip">ZIP Code</Label>
                <Input id="zip" placeholder="94102" required />
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">Payment</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Payment integration coming soon. This is a demo checkout.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="card">Card Number</Label>
                <Input id="card" placeholder="4242 4242 4242 4242" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="expiry">Expiry</Label>
                <Input id="expiry" placeholder="MM/YY" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="cvc">CVC</Label>
                <Input id="cvc" placeholder="123" />
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="w-full lg:w-80">
          <div className="sticky top-24 rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">Order Summary</h2>
            <Separator className="my-4" />
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.product.name} x{item.quantity}
                  </span>
                  <span className="text-card-foreground">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <Separator className="my-4" />
            <div className="flex justify-between">
              <span className="font-semibold text-card-foreground">Total</span>
              <span className="text-lg font-bold text-card-foreground">${total.toFixed(2)}</span>
            </div>
            <Button type="submit" className="mt-6 w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Place Order
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
