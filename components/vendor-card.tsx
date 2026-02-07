import Link from "next/link"
import type { Vendor } from "@/lib/types"
import { Store } from "lucide-react"

interface VendorCardProps {
  vendor: Vendor
}

export function VendorCard({ vendor }: VendorCardProps) {
  return (
    <Link
      href={`/vendors/${vendor.id}`}
      className="group flex flex-col items-center rounded-lg border border-border bg-card p-6 text-center transition-all hover:shadow-md"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
        <Store className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-card-foreground">{vendor.name}</h3>
      <p className="mt-2 line-clamp-2 text-xs text-muted-foreground leading-relaxed">
        {vendor.description}
      </p>
    </Link>
  )
}
