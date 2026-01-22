import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const createPetSchema = z.object({
  name: z.string().min(1),
  type: z.enum(["dog", "cat"]),
  breed: z.string().min(1),
  color: z.string().min(1),
  size: z.enum(["small", "medium", "large"]),
  age: z.number().int().optional(),
  gender: z.enum(["male", "female", "unknown"]).optional(),
  microchipNumber: z.string().optional(),
  specialMarkings: z.string().optional(),
  description: z.string().optional(),
  photos: z.array(z.string()),
  lastSeenLat: z.number(),
  lastSeenLng: z.number(),
  lastSeenAddress: z.string().min(1),
  region: z.string().min(1),
  province: z.string().min(1),
  city: z.string().min(1),
  barangay: z.string().optional(),
  safeZoneRadius: z.number().int().default(50),
  vetClinicId: z.string().optional(),
  status: z.enum(["MISSING", "FOUND"]),
})

export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check rate limiting (3 posts per day)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const petCount = await prisma.pet.count({
      where: {
        ownerId: session.user.id,
        createdAt: {
          gte: today,
        },
      },
    })

    if (petCount >= 3) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Maximum 3 posts per day." },
        { status: 429 }
      )
    }

    const body = await request.json()
    const data = createPetSchema.parse(body)

    const pet = await prisma.pet.create({
      data: {
        ...data,
        ownerId: session.user.id,
      },
    })

    // Trigger matching algorithm
    // This would be done in a background job in production
    // For now, we'll do a simple match check
    if (data.status === "FOUND") {
      // Find missing pets that might match
      const potentialMatches = await prisma.pet.findMany({
        where: {
          status: "MISSING",
          type: data.type,
          breed: data.breed,
          deletedAt: null,
        },
      })

      // Calculate match scores and create match records
      for (const missingPet of potentialMatches) {
        const distance = calculateDistance(
          data.lastSeenLat,
          data.lastSeenLng,
          missingPet.lastSeenLat,
          missingPet.lastSeenLng
        )

        if (distance <= missingPet.safeZoneRadius) {
          let matchScore = 50 // Base score
          if (missingPet.breed === data.breed) matchScore += 20
          if (missingPet.color.toLowerCase() === data.color.toLowerCase()) matchScore += 20
          if (distance < 10) matchScore += 10

          await prisma.match.create({
            data: {
              petId: missingPet.id,
              matchedSightingId: pet.id,
              matchScore,
              matchReason: `Found pet matches ${missingPet.name} - ${distance.toFixed(1)}km away`,
              ownerId: missingPet.ownerId,
              status: "PENDING",
            },
          })
        }
      }
    }

    return NextResponse.json(pet, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    console.error("Error creating pet:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Radius of the Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")
    const radius = searchParams.get("radius") || "50"

    if (!lat || !lng) {
      return NextResponse.json({ error: "Latitude and longitude required" }, { status: 400 })
    }

    const pets = await prisma.pet.findMany({
      where: {
        deletedAt: null,
        status: {
          in: ["MISSING", "FOUND"],
        },
      },
      take: 100,
    })

    // Filter by radius (simplified - in production, use PostGIS)
    const filteredPets = pets.filter((pet) => {
      const distance = calculateDistance(
        parseFloat(lat),
        parseFloat(lng),
        pet.lastSeenLat,
        pet.lastSeenLng
      )
      return distance <= parseFloat(radius)
    })

    return NextResponse.json(filteredPets)
  } catch (error) {
    console.error("Error fetching pets:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
