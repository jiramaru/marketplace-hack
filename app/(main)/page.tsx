import Link from "next/link"
import { ArrowRight, Package, Store, Truck, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { VendorCard } from "@/components/vendor-card"
import { mockProducts, mockVendors, categories } from "@/lib/mock-data"

export default function HomePage() {
  const featuredProducts = mockProducts.slice(0, 4)
  const featuredVendors = mockVendors.slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center lg:px-8 lg:py-32">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest opacity-60">
            Curated marketplace
          </p>
          <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Discover products from independent makers
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed opacity-70">
            Browse a curated selection of premium goods from the best independent vendors. Quality craftsmanship, delivered to your door.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/products">
                Browse Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link href="/vendors">View Vendors</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border md:grid-cols-4">
          {[
            { icon: Package, title: "Curated Selection", desc: "Hand-picked products" },
            { icon: Store, title: "Trusted Vendors", desc: "Verified sellers" },
            { icon: Truck, title: "Fast Shipping", desc: "Quick delivery" },
            { icon: Shield, title: "Secure Checkout", desc: "Protected payments" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-2 bg-background p-6 text-center md:p-8">
              <Icon className="h-6 w-6 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Shop by Category</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {categories.filter((c) => c !== "All").map((cat) => (
              <Link
                key={cat}
                href={`/products?category=${cat}`}
                className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="border-t border-border bg-secondary/30 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Featured Products</h2>
            <Link
              href="/products"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              View all <ArrowRight className="ml-1 inline h-3 w-3" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors */}
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Top Vendors</h2>
            <Link
              href="/vendors"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              View all <ArrowRight className="ml-1 inline h-3 w-3" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-primary py-16 text-primary-foreground lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 text-center lg:px-8">
          <h2 className="text-balance text-3xl font-bold tracking-tight">Ready to start selling?</h2>
          <p className="mt-4 max-w-md text-pretty leading-relaxed opacity-70">
            Join our marketplace and reach thousands of customers looking for quality products.
          </p>
          <Button size="lg" variant="secondary" className="mt-8" asChild>
            <Link href="/auth/sign-up">Get Started</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
