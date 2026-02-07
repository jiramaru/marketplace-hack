import Link from "next/link"
import { ArrowLeft, Store } from "lucide-react"
import { mockVendors, mockProducts } from "@/lib/mock-data"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"

export default async function VendorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const vendor = mockVendors.find((v) => v.id === id)

  if (!vendor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <p className="text-lg font-medium text-foreground">Vendor not found</p>
        <Button variant="outline" className="mt-4 bg-transparent" asChild>
          <Link href="/vendors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Vendors
          </Link>
        </Button>
      </div>
    )
  }

  const vendorProducts = mockProducts.filter((p) => p.vendor_id === vendor.id)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <Link
        href="/vendors"
        className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="mr-1 h-3 w-3" />
        Back to Vendors
      </Link>

      <div className="mt-8 flex items-start gap-6">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-secondary">
          <Store className="h-8 w-8 text-muted-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{vendor.name}</h1>
          <p className="mt-2 max-w-lg leading-relaxed text-muted-foreground">
            {vendor.description}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {vendorProducts.length} {vendorProducts.length === 1 ? "product" : "products"}
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-bold tracking-tight text-foreground">Products</h2>
        {vendorProducts.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-20">
            <p className="text-sm text-muted-foreground">No products from this vendor yet</p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {vendorProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
