import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { normalizePhilippinePhone } from "@/lib/phone"

export async function POST(request: NextRequest) {
  try {
    const { phone, code } = await request.json()

    if (!phone || typeof phone !== 'string') {
      return NextResponse.json({ error: "Phone number required" }, { status: 400 })
    }

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: "Verification code required" }, { status: 400 })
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

    // Find the verification token
    const verificationToken = await prisma.verificationToken.findFirst({
      where: {
        identifier: normalizedPhone,
        token: code,
        expires: {
          gt: new Date(), // Token must not be expired
        },
      },
      include: {
        user: true,
      },
    })

    if (!verificationToken) {
      return NextResponse.json(
        { error: "Invalid or expired verification code" },
        { status: 400 }
      )
    }

    // Mark phone as verified
    await prisma.user.update({
      where: { id: verificationToken.userId! },
      data: {
        phoneVerified: true,
        phoneVerifiedAt: new Date(),
      },
    })

    // Delete the used verification token
    await prisma.verificationToken.delete({
      where: { id: verificationToken.id },
    })

    return NextResponse.json({ 
      success: true,
      userId: verificationToken.userId 
    })
  } catch (error) {
    console.error("Error verifying code:", error)
    return NextResponse.json(
      { error: "Failed to verify code" },
      { status: 500 }
    )
  }
}
