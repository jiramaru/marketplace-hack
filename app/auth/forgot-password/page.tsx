"use client"

import React from "react"

import Link from "next/link"
import { useState } from "react"
import { ArrowLeft, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) {
      toast.error("Please enter your email")
      return
    }
    setLoading(true)
    // TODO: Replace with Supabase auth
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      toast.success("Reset link sent! Check your email.")
    }, 1000)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <Link href="/" className="text-xl font-semibold tracking-tight text-foreground">
            Marketplace
          </Link>
          <h1 className="mt-6 text-2xl font-bold tracking-tight text-foreground">
            Reset your password
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {"We'll send you a link to reset your password"}
          </p>
        </div>

        {sent ? (
          <div className="mt-8 rounded-lg border border-border bg-card p-6 text-center">
            <p className="text-sm text-card-foreground">
              Check your inbox for a reset link. If you {"don't"} see it, check your spam folder.
            </p>
            <Button variant="outline" className="mt-4 bg-transparent" asChild>
              <Link href="/auth/sign-in">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to sign in
              </Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Send Reset Link
            </Button>
            <Link
              href="/auth/sign-in"
              className="text-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="mr-1 inline h-3 w-3" />
              Back to sign in
            </Link>
          </form>
        )}
      </div>
    </div>
  )
}
