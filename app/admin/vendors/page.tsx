"use client"

import React from "react"

import { useState } from "react"
import { Plus, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { mockVendors } from "@/lib/mock-data"
import { toast } from "sonner"

export default function AdminVendorsPage() {
  const [open, setOpen] = useState(false)

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO: Replace with Supabase insert
    toast.success("Vendor created (demo)")
    setOpen(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Vendors</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {mockVendors.length} vendors
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Vendor
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Vendor</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="vname">Name</Label>
                <Input id="vname" placeholder="Vendor name" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="vdesc">Description</Label>
                <Textarea id="vdesc" placeholder="Short description..." rows={3} />
              </div>
              <Button type="submit" className="w-full">
                Create Vendor
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Vendor</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Description</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Created</th>
              </tr>
            </thead>
            <tbody>
              {mockVendors.map((vendor) => (
                <tr key={vendor.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                        <Store className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                      <span className="font-medium text-card-foreground">{vendor.name}</span>
                    </div>
                  </td>
                  <td className="max-w-xs px-4 py-3 truncate text-muted-foreground">
                    {vendor.description}
                  </td>
                  <td className="px-4 py-3 text-right text-muted-foreground">
                    {new Date(vendor.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
