import { Metadata } from "next"
import MissingPetForm from "@/components/forms/missing-pet-form"

export const metadata: Metadata = {
  title: "Report Missing Pet - PawSama",
  description: "Report your missing pet and get instant alerts when found. Secure, fast, and nationwide coverage.",
}

export default function ReportMissingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Report Missing Pet
            </h1>
            <p className="text-xl text-gray-600">
              Your pet is looking for you. Let&apos;s bring them home together.
            </p>
          </div>
          <MissingPetForm />
        </div>
      </div>
    </div>
  )
}
