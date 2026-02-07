"use client"

import { useSyncExternalStore, useCallback } from "react"
import type { CartItem, Product } from "./types"

// Simple in-memory cart store (client-side only, syncs across components)
let cartItems: CartItem[] = []
let listeners: Array<() => void> = []

function emitChange() {
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: () => void) {
  listeners = [...listeners, listener]
  return () => {
    listeners = listeners.filter((l) => l !== listener)
  }
}

function getSnapshot() {
  return cartItems
}

export function addToCart(product: Product, quantity = 1) {
  const existing = cartItems.find((item) => item.product.id === product.id)
  if (existing) {
    cartItems = cartItems.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    )
  } else {
    cartItems = [...cartItems, { product, quantity }]
  }
  emitChange()
}

export function removeFromCart(productId: string) {
  cartItems = cartItems.filter((item) => item.product.id !== productId)
  emitChange()
}

export function updateCartQuantity(productId: string, quantity: number) {
  if (quantity <= 0) {
    removeFromCart(productId)
    return
  }
  cartItems = cartItems.map((item) =>
    item.product.id === productId ? { ...item, quantity } : item
  )
  emitChange()
}

export function clearCart() {
  cartItems = []
  emitChange()
}

export function getCartTotal() {
  return cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  )
}

export function getCartCount() {
  return cartItems.reduce((count, item) => count + item.quantity, 0)
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, () => [])

  const total = items.reduce(
    (t, item) => t + item.product.price * item.quantity,
    0
  )
  const count = items.reduce((c, item) => c + item.quantity, 0)

  const add = useCallback(
    (product: Product, quantity = 1) => addToCart(product, quantity),
    []
  )
  const remove = useCallback(
    (productId: string) => removeFromCart(productId),
    []
  )
  const updateQuantity = useCallback(
    (productId: string, quantity: number) =>
      updateCartQuantity(productId, quantity),
    []
  )
  const clear = useCallback(() => clearCart(), [])

  return { items, total, count, add, remove, updateQuantity, clear }
}
