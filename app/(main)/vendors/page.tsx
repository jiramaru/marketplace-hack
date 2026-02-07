import { mockVendors } from "@/lib/mock-data"
import { VendorCard } from "@/components/vendor-card"

export default function VendorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Vendors</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Browse our trusted marketplace vendors
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {mockVendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </div>
  )
}
