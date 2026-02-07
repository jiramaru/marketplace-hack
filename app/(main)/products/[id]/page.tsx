"use client"

import { use, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Minus, Plus, ShoppingBag, Store } from "lucide-react"
import { mockProducts } from "@/lib/mock-data"
import { addToCart } from "@/lib/cart-store"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ProductCard } from "@/components/product-card"
import { toast } from "sonner"

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const product = mockProducts.find((p) => p.id === id)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <p className="text-lg font-medium text-foreground">Product not found</p>
        <Button variant="outline" className="mt-4 bg-transparent" asChild>
          <Link href="/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </Button>
      </div>
    )
  }

  const relatedProducts = mockProducts
    .filter((p) => p.vendor_id === product.vendor_id && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <Link
        href="/products"
        className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="mr-1 h-3 w-3" />
        Back to Products
      </Link>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:gap-16">
        {/* Image */}
        <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-secondary lg:max-w-lg">
          <ShoppingBag className="h-20 w-20 text-muted-foreground/20" />
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-3">
            <Badge variant="secondary">{product.category}</Badge>
            {product.stock > 0 ? (
              <Badge variant="secondary" className="bg-accent/15 text-accent">
                In Stock
              </Badge>
            ) : (
              <Badge variant="secondary" className="bg-destructive/15 text-destructive">
                Out of Stock
              </Badge>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            {product.name}
          </h1>

          {product.vendor && (
            <Link
              href={`/vendors/${product.vendor.id}`}
              className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Store className="h-3.5 w-3.5" />
              {product.vendor.name}
            </Link>
          )}

          <p className="mt-4 text-3xl font-bold text-foreground">
            ${product.price.toFixed(2)}
          </p>

          <Separator className="my-6" />

          <p className="leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-md border border-border">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-r-none"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="flex h-10 w-12 items-center justify-center text-sm font-medium text-foreground">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-l-none"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button
              className="flex-1"
              onClick={() => {
                addToCart(product, quantity)
                toast.success(`${product.name} added to cart`)
              }}
              disabled={product.stock === 0}
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </div>

          <div className="mt-6 text-xs text-muted-foreground">
            {product.stock} items in stock
          </div>
        </div>
      </div>

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            More from {product.vendor?.name}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
