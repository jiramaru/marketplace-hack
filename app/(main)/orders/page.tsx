import Link from "next/link"
import { Package } from "lucide-react"
import { mockOrders } from "@/lib/mock-data"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"

export default function OrdersPage() {
  const orders = mockOrders

  if (orders.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-8">
        <Package className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="mt-4 text-xl font-bold text-foreground">No orders yet</h1>
        <p className="mt-2 text-sm text-muted-foreground">Start shopping to see your orders here</p>
        <Button className="mt-6" asChild>
          <Link href="/products">Browse Products</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Your Orders</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {orders.length} {orders.length === 1 ? "order" : "orders"}
      </p>

      <div className="mt-8 flex flex-col gap-4">
        {orders.map((order) => (
          <Link
            key={order.id}
            href={`/orders/${order.id}`}
            className="group rounded-lg border border-border bg-card p-4 transition-all hover:shadow-md sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-card-foreground">
                  Order #{order.id.toUpperCase()}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(order.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge status={order.status} />
                <span className="text-sm font-bold text-card-foreground">
                  ${order.total_price.toFixed(2)}
                </span>
              </div>
            </div>
            {order.items && (
              <div className="mt-3 flex flex-wrap gap-1">
                {order.items.map((item) => (
                  <span
                    key={item.id}
                    className="rounded bg-secondary px-2 py-0.5 text-xs text-muted-foreground"
                  >
                    {item.product?.name} x{item.quantity}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  )
}
