import Link from "next/link"
import { ArrowLeft, ShoppingBag } from "lucide-react"
import { mockOrders } from "@/lib/mock-data"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const order = mockOrders.find((o) => o.id === id)

  if (!order) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <p className="text-lg font-medium text-foreground">Order not found</p>
        <Button variant="outline" className="mt-4 bg-transparent" asChild>
          <Link href="/orders">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Orders
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8 lg:py-12">
      <Link
        href="/orders"
        className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="mr-1 h-3 w-3" />
        Back to Orders
      </Link>

      <div className="mt-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Order #{order.id.toUpperCase()}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Placed on{" "}
              {new Date(order.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <div className="mt-8 rounded-lg border border-border bg-card">
          {order.items?.map((item, i) => (
            <div key={item.id}>
              {i > 0 && <Separator />}
              <div className="flex gap-4 p-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-secondary">
                  <ShoppingBag className="h-5 w-5 text-muted-foreground/30" />
                </div>
                <div className="flex flex-1 items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {item.product?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold text-card-foreground">
                    ${(item.unit_price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
          <Separator />
          <div className="flex justify-between p-4">
            <span className="font-semibold text-card-foreground">Total</span>
            <span className="text-lg font-bold text-card-foreground">
              ${order.total_price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
