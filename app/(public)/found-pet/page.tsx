import { Metadata } from "next"
import FoundPetForm from "@/components/forms/found-pet-form"

export const metadata: Metadata = {
  title: "Report Found Pet - PawSama",
  description: "Found a pet? Report it here and help reunite them with their family. Secure matching system.",
}

export default function FoundPetPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              I Found a Pet
            </h1>
            <p className="text-xl text-gray-600">
              Help reunite this pet with their worried family.
            </p>
          </div>
          <FoundPetForm />
        </div>
      </div>
    </div>
  )
}
