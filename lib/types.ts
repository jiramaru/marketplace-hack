export type UserRole = "USER" | "ADMIN" | "VENDOR"

export interface Profile {
  id: string
  name: string
  email: string
  role: UserRole
  created_at: string
}

export interface Vendor {
  id: string
  name: string
  description: string
  image_url: string
  created_at: string
}

export interface Product {
  id: string
  vendor_id: string
  name: string
  description: string
  price: number
  stock: number
  image_url: string
  category: string
  created_at: string
  vendor?: Vendor
}

export interface Order {
  id: string
  user_id: string
  total_price: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  created_at: string
  items?: OrderItem[]
  user?: Profile
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  unit_price: number
  product?: Product
}

export interface CartItem {
  product: Product
  quantity: number
}
