import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Heart, Shield } from "lucide-react"
import { formatDate } from "@/lib/utils"
import Link from "next/link"

export default async function PetProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const pet = await prisma.pet.findUnique({
    where: { id },
    include: {
      owner: {
        select: {
          name: true,
        },
      },
      vetClinic: true,
      sightings: {
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
      },
    },
  })

  if (!pet) {
    notFound()
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Photos */}
        <div>
          {pet.photos.length > 0 ? (
            <div className="space-y-4">
              <div className="relative w-full h-96 rounded-lg overflow-hidden">
                <img
                  src={pet.photos[0]}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {pet.photos.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {pet.photos.slice(1).map((photo, index) => (
                    <div
                      key={index}
                      className="relative w-full h-24 rounded-lg overflow-hidden"
                    >
                      <img
                        src={photo}
                        alt={`${pet.name} ${index + 2}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-6xl">🐾</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{pet.name}</h1>
            <div className="flex items-center gap-2 text-gray-600 mb-4">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  pet.status === "MISSING"
                    ? "bg-red-100 text-red-800"
                    : pet.status === "FOUND"
                    ? "bg-green-100 text-green-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {pet.status}
              </span>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Pet Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Breed</p>
                  <p className="font-semibold">{pet.breed}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Color</p>
                  <p className="font-semibold">{pet.color}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Size</p>
                  <p className="font-semibold capitalize">{pet.size}</p>
                </div>
                {pet.age && (
                  <div>
                    <p className="text-sm text-gray-600">Age</p>
                    <p className="font-semibold">{pet.age} years</p>
                  </div>
                )}
                {pet.gender && (
                  <div>
                    <p className="text-sm text-gray-600">Gender</p>
                    <p className="font-semibold capitalize">{pet.gender}</p>
                  </div>
                )}
                {pet.microchipNumber && (
                  <div>
                    <p className="text-sm text-gray-600">Microchip</p>
                    <p className="font-semibold">{pet.microchipNumber}</p>
                  </div>
                )}
              </div>

              {pet.specialMarkings && (
                <div>
                  <p className="text-sm text-gray-600">Special Markings</p>
                  <p className="font-semibold">{pet.specialMarkings}</p>
                </div>
              )}

              {pet.description && (
                <div>
                  <p className="text-sm text-gray-600">Description</p>
                  <p>{pet.description}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Last Seen Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold mb-2">{pet.lastSeenAddress}</p>
              <p className="text-sm text-gray-600">
                {pet.barangay && `${pet.barangay}, `}
                {pet.city}, {pet.province}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Alert radius: {pet.safeZoneRadius}km
              </p>
            </CardContent>
          </Card>

          {pet.status === "MISSING" && (
            <Card className="border-[#E76F51]">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Heart className="h-8 w-8 text-[#E76F51] animate-pulse-heart" />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Think you found this pet?</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Click the button below to securely contact the owner. Your information will be protected.
                    </p>
                    <Button className="w-full">
                      I Found This Pet
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>Reported {formatDate(pet.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Recent Sightings */}
      {pet.sightings.length > 0 && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Sightings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pet.sightings.map((sighting) => (
                <div key={sighting.id} className="flex gap-4 p-4 border rounded-lg">
                  {sighting.photo && (
                    <img
                      src={sighting.photo}
                      alt="Sighting"
                      className="w-24 h-24 object-cover rounded"
                    />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold">{sighting.address}</p>
                    <p className="text-sm text-gray-600">
                      {sighting.description || "No description"}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(sighting.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
