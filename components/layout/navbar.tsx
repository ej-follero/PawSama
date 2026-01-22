"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { useSession } from "next-auth/react"

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { data: session } = useSession()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/logo.png"
              alt="PawSama"
              width={40}
              height={40}
              className="group-hover:scale-110 transition-transform"
              priority
            />
            <span className="text-2xl font-bold text-[#E76F51]">PawSama</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-[#E76F51] transition-colors font-medium">
              Home
            </Link>
            <Link href="/report-missing" className="text-gray-700 hover:text-[#E76F51] transition-colors font-medium">
              Report Missing
            </Link>
            <Link href="/found-pet" className="text-gray-700 hover:text-[#E76F51] transition-colors font-medium">
              Found a Pet
            </Link>
            {session ? (
              <Button asChild className="bg-[#F4A261] hover:bg-[#E76F51] text-white">
                <Link href="/dashboard/pets">Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost">
                  <Link href="/login-phone">Sign In</Link>
                </Button>
                <Button asChild className="bg-[#F4A261] hover:bg-[#E76F51] text-white">
                  <Link href="/register-petparent">Get Started</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block py-2 text-gray-700 hover:text-[#E76F51] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/report-missing"
              className="block py-2 text-gray-700 hover:text-[#E76F51] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Report Missing
            </Link>
            <Link
              href="/found-pet"
              className="block py-2 text-gray-700 hover:text-[#E76F51] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Found a Pet
            </Link>
            {session ? (
              <Button asChild className="w-full mt-2 bg-[#F4A261] hover:bg-[#E76F51] text-white">
                <Link href="/dashboard/pets" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
              </Button>
            ) : (
              <div className="flex flex-col gap-2 mt-2">
                <Button asChild variant="outline" className="w-full">
                  <Link href="/login-phone" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                </Button>
                <Button asChild className="w-full bg-[#F4A261] hover:bg-[#E76F51] text-white">
                  <Link href="/register-petparent" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
