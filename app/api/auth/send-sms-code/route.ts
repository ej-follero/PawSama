import { NextRequest, NextResponse } from "next/server"
import { sendVerificationSMS } from "@/lib/notifications"
import { prisma } from "@/lib/prisma"
import { normalizePhilippinePhone } from "@/lib/phone"

export async function POST(request: NextRequest) {
  try {
    const { phone } = await request.json()

    if (!phone || typeof phone !== 'string') {
      return NextResponse.json({ error: "Phone number required" }, { status: 400 })
    }

    let normalizedPhone: string
    try {
      normalizedPhone = normalizePhilippinePhone(phone)
    } catch (error) {
      return NextResponse.json(
        { error: "Invalid phone number format" },
        { status: 400 }
      )
    }

    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString()

    // Find or create user
    const user = await prisma.user.upsert({
      where: { phone: normalizedPhone },
      update: {},
      create: {
        phone: normalizedPhone,
        phoneVerified: false,
      },
    })

    // Delete any existing verification tokens for this phone
    await prisma.verificationToken.deleteMany({
      where: {
        identifier: normalizedPhone,
      },
    })

    // Store code in VerificationToken table with 10 minute expiration
    const expiresAt = new Date()
    expiresAt.setMinutes(expiresAt.getMinutes() + 10)

    await prisma.verificationToken.create({
      data: {
        identifier: normalizedPhone,
        token: code,
        expires: expiresAt,
        userId: user.id,
      },
    })

    // Send SMS
    await sendVerificationSMS(normalizedPhone, code)

    // Log code in development (remove in production!)
    console.log(`[DEV] Verification code for ${normalizedPhone}: ${code}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending SMS code:", error)
    return NextResponse.json(
      { error: "Failed to send verification code" },
      { status: 500 }
    )
  }
}
