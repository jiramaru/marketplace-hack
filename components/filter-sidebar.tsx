"use client"

import { categories } from "@/lib/mock-data"
import { mockVendors } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

interface FilterSidebarProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  selectedVendor: string
  onVendorChange: (vendorId: string) => void
  priceRange: [number, number]
  onPriceRangeChange: (range: [number, number]) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  selectedVendor,
  onVendorChange,
  priceRange,
  onPriceRangeChange,
  searchQuery,
  onSearchChange,
}: FilterSidebarProps) {
  return (
    <aside className="flex w-full flex-col gap-6 lg:w-64">
      <div>
        <Label htmlFor="search" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Search
        </Label>
        <Input
          id="search"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="mt-2"
        />
      </div>

      <Separator />

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</p>
        <div className="mt-3 flex flex-col gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat === "All" ? "" : cat)}
              className={cn(
                "rounded-md px-3 py-1.5 text-left text-sm transition-colors",
                (cat === "All" && !selectedCategory) || selectedCategory === cat
                  ? "bg-primary font-medium text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Vendor</p>
        <div className="mt-3 flex flex-col gap-1">
          <button
            onClick={() => onVendorChange("")}
            className={cn(
              "rounded-md px-3 py-1.5 text-left text-sm transition-colors",
              !selectedVendor
                ? "bg-primary font-medium text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            All Vendors
          </button>
          {mockVendors.map((vendor) => (
            <button
              key={vendor.id}
              onClick={() => onVendorChange(vendor.id)}
              className={cn(
                "rounded-md px-3 py-1.5 text-left text-sm transition-colors",
                selectedVendor === vendor.id
                  ? "bg-primary font-medium text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {vendor.name}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price Range</p>
        <div className="mt-3 flex items-center gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={priceRange[0] || ""}
            onChange={(e) =>
              onPriceRangeChange([Number(e.target.value), priceRange[1]])
            }
            className="w-full"
          />
          <span className="text-muted-foreground">-</span>
          <Input
            type="number"
            placeholder="Max"
            value={priceRange[1] || ""}
            onChange={(e) =>
              onPriceRangeChange([priceRange[0], Number(e.target.value)])
            }
            className="w-full"
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-2 w-full text-xs bg-transparent"
          onClick={() => {
            onCategoryChange("")
            onVendorChange("")
            onPriceRangeChange([0, 0])
            onSearchChange("")
          }}
        >
          Reset Filters
        </Button>
      </div>
    </aside>
  )
}
