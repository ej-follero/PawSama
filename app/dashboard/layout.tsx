import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Home, Heart, Bell, User, LogOut } from "lucide-react"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session) {
    redirect("/login-phone")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="PawSama"
                width={32}
                height={32}
                priority
              />
              <span className="text-2xl font-bold text-[#F4A261]">PawSama</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/dashboard/pets">
                <Button variant="ghost">
                  <Heart className="mr-2 h-4 w-4" />
                  My Pets
                </Button>
              </Link>
              <Link href="/dashboard/matches">
                <Button variant="ghost">
                  <Bell className="mr-2 h-4 w-4" />
                  Matches
                </Button>
              </Link>
              <Link href="/dashboard/alerts">
                <Button variant="ghost">
                  <Bell className="mr-2 h-4 w-4" />
                  Alerts
                </Button>
              </Link>
              <Link href="/dashboard/profile">
                <Button variant="ghost">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </Button>
              </Link>
              <form action="/api/auth/signout" method="POST">
                <Button type="submit" variant="ghost">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </form>
            </div>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  )
}
