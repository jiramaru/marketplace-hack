"use client"

import Link from "next/link"
import type { Product } from "@/lib/types"
import { addToCart } from "@/lib/cart-store"
import { Button } from "@/components/ui/button"
import { ShoppingBag } from "lucide-react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:shadow-md">
      <Link href={`/products/${product.id}`} className="relative aspect-square overflow-hidden bg-muted">
        <div className="flex h-full w-full items-center justify-center bg-secondary text-muted-foreground transition-transform group-hover:scale-105">
          <ShoppingBag className="h-10 w-10 opacity-20" />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        {product.vendor && (
          <p className="mb-1 text-xs font-medium text-muted-foreground">{product.vendor.name}</p>
        )}
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-semibold text-card-foreground transition-colors hover:text-accent">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground leading-relaxed">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-sm font-bold text-card-foreground">
            ${product.price.toFixed(2)}
          </span>
          <Button
            size="sm"
            variant="outline"
            className="h-8 text-xs bg-transparent"
            onClick={(e) => {
              e.preventDefault()
              addToCart(product)
            }}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="aspect-square animate-pulse bg-muted" />
      <div className="flex flex-col gap-2 p-4">
        <div className="h-3 w-16 animate-pulse rounded bg-muted" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-3 w-full animate-pulse rounded bg-muted" />
        <div className="mt-4 flex items-center justify-between">
          <div className="h-4 w-12 animate-pulse rounded bg-muted" />
          <div className="h-8 w-20 animate-pulse rounded bg-muted" />
        </div>
      </div>
    </div>
  )
}
