"use client"

import { useState, Suspense } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { signIn } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { validatePhilippinePhone, normalizePhilippinePhone } from "@/lib/phone"
import toast from "react-hot-toast"

const loginSchema = z.object({
  phone: z.string().min(1, "Phone number is required"),
  code: z.string().min(6, "Verification code is required"),
})

type LoginFormData = z.infer<typeof loginSchema>

function LoginPhoneContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [step, setStep] = useState<"phone" | "code">("phone")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [isSendingCode, setIsSendingCode] = useState(false)
  
  // Get redirect parameter from URL
  const redirectTo = searchParams?.get('redirect') || '/dashboard/pets'

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const handleSendCode = async (phone: string | null) => {
    // Validate phone is not null/undefined/empty
    if (!phone || phone.trim() === '') {
      toast.error("Please enter a phone number")
      return
    }

    if (!validatePhilippinePhone(phone)) {
      toast.error("Please enter a valid Philippine phone number (+63XXXXXXXXXX or 09XXXXXXXXX)")
      return
    }

    setIsSendingCode(true)
    const normalizedPhone = normalizePhilippinePhone(phone)

    try {
      const response = await fetch("/api/auth/send-sms-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const errorMessage = errorData.error || "Failed to send verification code"
        throw new Error(errorMessage)
      }

      setPhoneNumber(normalizedPhone)
      setStep("code")
      toast.success("Verification code sent!")
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to send verification code. Please try again."
      toast.error(errorMessage)
    } finally {
      setIsSendingCode(false)
    }
  }

  const onSubmit = async (data: LoginFormData) => {
    try {
      const phoneToUse = phoneNumber || data.phone
      
      if (!phoneToUse) {
        toast.error("Phone number is required")
        return
      }

      const result = await signIn("credentials", {
        phone: phoneToUse,
        code: data.code,
        redirect: false,
      })

      if (result?.error) {
        // Check if it's an expired code
        toast.error("Invalid or expired verification code. Please request a new code.")
        return
      }

      toast.success("Logged in successfully!")
      router.push(redirectTo)
    } catch (error) {
      console.error("Login error:", error)
      toast.error("Login failed. Please try again.")
    }
  }

  if (step === "phone") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F4A261] to-[#E76F51] p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl flex items-center justify-center gap-2">
              <Image
                src="/logo.png"
                alt="PawSama Logo"
                width={32}
                height={32}
                className="object-contain"
              />
              PawSama
            </CardTitle>
            <CardDescription>Sign in with your phone number</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const formData = new FormData(e.currentTarget)
                const phone = formData.get("phone") as string | null
                if (!phone) {
                  toast.error("Please enter a phone number")
                  return
                }
                handleSendCode(phone)
              }}
              className="space-y-4"
            >
              <div>
                <Label htmlFor="phone">Philippine Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+63XXXXXXXXXX or 09XXXXXXXXX"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  We&apos;ll send a verification code via SMS
                </p>
              </div>
              <Button type="submit" className="w-full" disabled={isSendingCode}>
                {isSendingCode ? "Sending..." : "Send Verification Code"}
              </Button>
            </form>
            <div className="mt-4 text-center text-sm">
              <a href="/register-petparent" className="text-[#F4A261] hover:underline">
                Don&apos;t have an account? Sign up
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F4A261] to-[#E76F51] p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Enter Verification Code</CardTitle>
          <CardDescription>
            Code sent to {phoneNumber}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="code">6-digit Code</Label>
              <Input
                id="code"
                type="text"
                placeholder="000000"
                maxLength={6}
                {...register("code")}
              />
              {errors.code && (
                <p className="text-sm text-red-500 mt-1">{errors.code.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Verifying..." : "Verify & Sign In"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => {
                setStep("phone")
                handleSendCode(phoneNumber)
              }}
            >
              Resend Code
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default function LoginPhonePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F4A261] to-[#E76F51] p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl flex items-center justify-center gap-2">
              <Image
                src="/logo.png"
                alt="PawSama Logo"
                width={32}
                height={32}
                className="object-contain"
              />
              PawSama
            </CardTitle>
            <CardDescription>Loading...</CardDescription>
          </CardHeader>
        </Card>
      </div>
    }>
      <LoginPhoneContent />
    </Suspense>
  )
}
