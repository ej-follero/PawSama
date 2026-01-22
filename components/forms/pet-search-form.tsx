"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"

const searchSchema = z.object({
  petName: z.string().optional(),
  breed: z.string().optional(),
  color: z.string().optional(),
  microchipNumber: z.string().optional(),
  location: z.string().optional(),
})

type SearchFormData = z.infer<typeof searchSchema>

export default function PetSearchForm() {
  const router = useRouter()
  const [isSearching, setIsSearching] = useState(false)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
  })

  const onSubmit = async (data: SearchFormData) => {
    setIsSearching(true)
    // Build search query
    const params = new URLSearchParams()
    if (data.petName) params.append("name", data.petName)
    if (data.breed) params.append("breed", data.breed)
    if (data.color) params.append("color", data.color)
    if (data.microchipNumber) params.append("microchip", data.microchipNumber)
    if (data.location) params.append("location", data.location)
    
    router.push(`/search?${params.toString()}`)
    setIsSearching(false)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 md:space-y-6 lg:space-y-6">
      <div className="grid md:grid-cols-2 gap-5 md:gap-6 lg:gap-6">
        <div className="space-y-2">
          <Label htmlFor="petName" className="text-sm md:text-base font-medium text-gray-700">
            Pet Name (Optional)
          </Label>
          <Input
            id="petName"
            placeholder="e.g., Milo"
            className="h-11 md:h-12 text-base"
            {...register("petName")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="breed" className="text-sm md:text-base font-medium text-gray-700">
            Breed (Optional)
          </Label>
          <Input
            id="breed"
            placeholder="e.g., Shih Tzu, Aspin"
            className="h-11 md:h-12 text-base"
            {...register("breed")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="color" className="text-sm md:text-base font-medium text-gray-700">
            Color/Markings (Optional)
          </Label>
          <Input
            id="color"
            placeholder="e.g., Brown and white"
            className="h-11 md:h-12 text-base"
            {...register("color")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="microchipNumber" className="text-sm md:text-base font-medium text-gray-700">
            Microchip Number (Optional)
          </Label>
          <Input
            id="microchipNumber"
            placeholder="e.g., 123456789012345"
            className="h-11 md:h-12 text-base"
            {...register("microchipNumber")}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="location" className="text-sm md:text-base font-medium text-gray-700">
          Location (Optional)
        </Label>
        <Input
          id="location"
          placeholder="e.g., Manila, Quezon City"
          className="h-11 md:h-12 text-base"
          {...register("location")}
        />
      </div>
      <div className="pt-2">
        <Button 
          type="submit" 
          className="w-full h-12 md:h-14 text-base md:text-lg font-semibold bg-gradient-to-r from-[#F4A261] to-[#E76F51] hover:from-[#E76F51] hover:to-[#F4A261] shadow-lg hover:shadow-xl transition-all duration-300" 
          disabled={isSearching}
        >
          <Search className="mr-2 h-5 w-5" />
          {isSearching ? "Searching..." : "Search for Pet"}
        </Button>
      </div>
    </form>
  )
}
