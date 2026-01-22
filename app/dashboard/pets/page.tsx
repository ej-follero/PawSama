import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, MapPin, Calendar } from "lucide-react"
import { formatRelativeTime } from "@/lib/utils"

export default async function MyPetsPage() {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login-phone")
  }

  const pets = await prisma.pet.findMany({
    where: {
      ownerId: session.user.id,
      deletedAt: null,
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Missing Pets</h1>
        <Button asChild>
          <Link href="/report-missing">
            <Plus className="mr-2 h-4 w-4" />
            Report Missing Pet
          </Link>
        </Button>
      </div>

      {pets.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500 mb-4">You haven&apos;t reported any missing pets yet.</p>
            <Button asChild>
              <Link href="/report-missing">Report Your First Missing Pet</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <Card key={pet.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle>{pet.name}</CardTitle>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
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
              </CardHeader>
              <CardContent>
                {pet.photos.length > 0 && (
                  <div className="mb-4">
                    <img
                      src={pet.photos[0]}
                      alt={pet.name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{pet.city}, {pet.province}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>Reported {formatRelativeTime(pet.createdAt)}</span>
                  </div>
                  <div className="pt-4">
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/pet/${pet.id}`}>View Details</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
