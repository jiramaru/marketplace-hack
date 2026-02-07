import Link from "next/link"
import { DollarSign, Package, Store, ClipboardList } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockProducts, mockVendors, mockOrders } from "@/lib/mock-data"
import { StatusBadge } from "@/components/status-badge"

const stats = [
  {
    title: "Total Revenue",
    value: `$${mockOrders.reduce((s, o) => s + o.total_price, 0).toFixed(2)}`,
    icon: DollarSign,
  },
  {
    title: "Products",
    value: mockProducts.length.toString(),
    icon: Package,
  },
  {
    title: "Vendors",
    value: mockVendors.length.toString(),
    icon: Store,
  },
  {
    title: "Orders",
    value: mockOrders.length.toString(),
    icon: ClipboardList,
  },
]

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">Overview of your marketplace</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ title, value, icon: Icon }) => (
          <Card key={title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-card-foreground">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
        <div className="mt-4 rounded-lg border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Order</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Customer</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Total</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/orders`}
                        className="font-medium text-card-foreground hover:underline"
                      >
                        #{order.id.toUpperCase()}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {order.user?.name || "Unknown"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-card-foreground">
                      ${order.total_price.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
