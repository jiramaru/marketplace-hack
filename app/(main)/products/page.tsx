"use client"

import { useState, useMemo } from "react"
import { mockProducts } from "@/lib/mock-data"
import { ProductCard } from "@/components/product-card"
import { FilterSidebar } from "@/components/filter-sidebar"
import { Button } from "@/components/ui/button"

const ITEMS_PER_PAGE = 8

export default function ProductsPage() {
  const [category, setCategory] = useState("")
  const [vendor, setVendor] = useState("")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0])
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return mockProducts.filter((p) => {
      if (category && p.category !== category) return false
      if (vendor && p.vendor_id !== vendor) return false
      if (priceRange[0] && p.price < priceRange[0]) return false
      if (priceRange[1] && p.price > priceRange[1]) return false
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [category, vendor, priceRange, search])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Products</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "product" : "products"} found
      </p>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <FilterSidebar
          selectedCategory={category}
          onCategoryChange={(c) => { setCategory(c); setPage(1) }}
          selectedVendor={vendor}
          onVendorChange={(v) => { setVendor(v); setPage(1) }}
          priceRange={priceRange}
          onPriceRangeChange={(r) => { setPriceRange(r); setPage(1) }}
          searchQuery={search}
          onSearchChange={(q) => { setSearch(q); setPage(1) }}
        />

        <div className="flex-1">
          {paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-20">
              <p className="text-sm text-muted-foreground">No products match your filters</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4 bg-transparent"
                onClick={() => {
                  setCategory("")
                  setVendor("")
                  setPriceRange([0, 0])
                  setSearch("")
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                  >
                    Previous
                  </Button>
                  <span className="px-4 text-sm text-muted-foreground">
                    Page {page} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
