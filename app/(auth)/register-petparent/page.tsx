"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { validatePhilippinePhone, normalizePhilippinePhone } from "@/lib/phone"
import toast from "react-hot-toast"
import Link from "next/link"

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  code: z.string().min(6, "Verification code is required"),
})

type RegisterFormData = z.infer<typeof registerSchema>

export default function RegisterPetParentPage() {
  const router = useRouter()
  const [step, setStep] = useState<"info" | "code">("info")
  const [formData, setFormData] = useState<Partial<RegisterFormData>>({})
  const [isSendingCode, setIsSendingCode] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const handleSendCode = async (data: Partial<RegisterFormData>) => {
    if (!data.phone || data.phone.trim() === '') {
      toast.error("Please enter a phone number")
      return
    }

    if (!validatePhilippinePhone(data.phone)) {
      toast.error("Please enter a valid Philippine phone number (+63XXXXXXXXXX or 09XXXXXXXXX)")
      return
    }

    setIsSendingCode(true)
    const normalizedPhone = normalizePhilippinePhone(data.phone)

    try {
      // Create user account
      const createResponse = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: normalizedPhone,
        }),
      })

      if (!createResponse.ok) {
        const errorData = await createResponse.json().catch(() => ({}))
        const errorMessage = errorData.error || "Failed to create account"
        
        // Handle specific error cases
        if (createResponse.status === 409) {
          toast.error("An account with this email or phone number already exists. Please sign in instead.")
          router.push("/login-phone")
          return
        }
        
        throw new Error(errorMessage)
      }

      // Send verification code
      const codeResponse = await fetch("/api/auth/send-sms-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone }),
      })

      if (!codeResponse.ok) {
        const errorData = await codeResponse.json().catch(() => ({}))
        const errorMessage = errorData.error || "Failed to send verification code"
        throw new Error(errorMessage)
      }

      setFormData({ ...data, phone: normalizedPhone })
      setStep("code")
      toast.success("Verification code sent!")
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to create account. Please try again."
      toast.error(errorMessage)
    } finally {
      setIsSendingCode(false)
    }
  }

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const phoneToUse = formData.phone || data.phone
      
      if (!phoneToUse) {
        toast.error("Phone number is required")
        return
      }

      // Sign in - the authorize function will verify the code and mark phone as verified
      const result = await signIn("credentials", {
        phone: phoneToUse,
        code: data.code,
        redirect: false,
      })

      if (result?.error) {
        toast.error("Invalid or expired verification code. Please request a new code.")
        return
      }

      toast.success("Account created successfully!")
      router.push("/dashboard/pets")
    } catch (error) {
      console.error("Registration error:", error)
      toast.error("Registration failed. Please try again.")
    }
  }

  if (step === "info") {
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
            <CardDescription>Create your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit((data) => handleSendCode(data))}
              className="space-y-4"
            >
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" {...register("name")} />
                {errors.name && (
                  <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" {...register("email")} />
                {errors.email && (
                  <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="phone">Philippine Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+63XXXXXXXXXX or 09XXXXXXXXX"
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  We&apos;ll send a verification code via SMS
                </p>
              </div>
              <Button type="submit" className="w-full" disabled={isSendingCode}>
                {isSendingCode ? "Creating Account..." : "Create Account & Send Code"}
              </Button>
            </form>
            <div className="mt-4 text-center text-sm">
              <Link href="/login-phone" className="text-[#F4A261] hover:underline">
                Already have an account? Sign in
              </Link>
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
            Code sent to {formData.phone}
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
              {isSubmitting ? "Verifying..." : "Verify & Complete Registration"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => {
                setStep("info")
                if (formData.phone) {
                  fetch("/api/auth/send-sms-code", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ phone: formData.phone }),
                  })
                }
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
