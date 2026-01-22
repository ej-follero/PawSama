import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, MapPin } from "lucide-react"
import Link from "next/link"

export default async function MatchesPage() {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login-phone")
  }

  const matches = await prisma.match.findMany({
    where: {
      ownerId: session.user.id,
      status: "PENDING",
    },
    include: {
      pet: true,
    },
    orderBy: {
      matchScore: "desc",
    },
  })

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Potential Matches</h1>

      {matches.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Heart className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500">No potential matches found yet.</p>
            <p className="text-sm text-gray-400 mt-2">
              We&apos;ll notify you when we find a potential match for your pets.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {matches.map((match) => (
            <Card key={match.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-[#E76F51] animate-pulse-heart" />
                    Match Found for {match.pet.name}
                  </CardTitle>
                  <div className="text-2xl font-bold text-[#2A9D8F]">
                    {match.matchScore.toFixed(1)}%
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    {match.pet.photos.length > 0 && (
                      <img
                        src={match.pet.photos[0]}
                        alt={match.pet.name}
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                    )}
                    <div className="space-y-2 text-sm">
                      <p><strong>Breed:</strong> {match.pet.breed}</p>
                      <p><strong>Color:</strong> {match.pet.color}</p>
                      <p><strong>Size:</strong> {match.pet.size}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Match Details</h3>
                      <p className="text-sm text-gray-600">{match.matchReason}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{match.pet.city}, {match.pet.province}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button asChild className="flex-1">
                        <Link href={`/pet/${match.pet.id}`}>View Details</Link>
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Accept Match
                      </Button>
                    </div>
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
