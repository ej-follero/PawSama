"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, MapPin } from "lucide-react"
import { philippineRegions } from "@/lib/philippines-regions"
import { breeds, getBreedsByCategory } from "@/lib/breed-list"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import Link from "next/link"

const foundPetSchema = z.object({
  name: z.string().optional(),
  type: z.enum(["dog", "cat"]),
  breed: z.string().min(1, "Breed is required"),
  color: z.string().min(1, "Color is required"),
  size: z.enum(["small", "medium", "large"]),
  age: z.number().int().min(0).max(30).optional(),
  gender: z.enum(["male", "female", "unknown"]).optional(),
  microchipNumber: z.string().optional(),
  specialMarkings: z.string().optional(),
  description: z.string().optional(),
  foundLat: z.number(),
  foundLng: z.number(),
  foundAddress: z.string().min(1, "Address is required"),
  region: z.string().min(1, "Region is required"),
  province: z.string().min(1, "Province is required"),
  city: z.string().min(1, "City is required"),
  barangay: z.string().optional(),
})

type FoundPetFormData = z.infer<typeof foundPetSchema>

export default function FoundPetForm() {
  const { data: session } = useSession()
  const router = useRouter()
  const [selectedRegion, setSelectedRegion] = useState("")
  const [selectedProvince, setSelectedProvince] = useState("")
  const [petType, setPetType] = useState<"dog" | "cat">("dog")
  const [photos, setPhotos] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FoundPetFormData>({
    resolver: zodResolver(foundPetSchema),
    defaultValues: {
      type: "dog",
      size: "medium",
    },
  })

  const selectedRegionData = philippineRegions.find((r) => r.id === selectedRegion)
  const selectedProvinceData = selectedRegionData?.provinces.find((p) => p.id === selectedProvince)
  const availableBreeds = getBreedsByCategory(petType)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length + photos.length > 5) {
      toast.error("Maximum 5 photos allowed")
      return
    }
    setPhotos((prev) => [...prev, ...files])
  }

  const onSubmit = async (data: FoundPetFormData) => {
    if (!session) {
      toast.error("Please log in to report a found pet")
      router.push("/login-phone?redirect=/found-pet")
      return
    }

    if (photos.length === 0) {
      toast.error("Please upload at least one photo")
      return
    }

    setIsSubmitting(true)

    try {
      // Upload photos to Cloudinary
      const photoUrls: string[] = []
      for (const photo of photos) {
        const formData = new FormData()
        formData.append("file", photo)
        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })
        const result = await response.json()
        if (result.url) {
          photoUrls.push(result.url)
        }
      }

      // Create found pet record
      const response = await fetch("/api/pets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          photos: photoUrls,
          status: "FOUND",
          lastSeenLat: data.foundLat,
          lastSeenLng: data.foundLng,
          lastSeenAddress: data.foundAddress,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create found pet report")
      }

      toast.success("Found pet report created! We'll match it with missing pets.")
      router.push("/dashboard/pets")
    } catch (error) {
      toast.error("Failed to create found pet report. Please try again.")
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Found Pet Information</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Info - Similar to missing pet form */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Pet Name (if known)</Label>
              <Input id="name" {...register("name")} />
            </div>
            <div>
              <Label htmlFor="type">Pet Type *</Label>
              <select
                id="type"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                {...register("type")}
                onChange={(e) => {
                  setPetType(e.target.value as "dog" | "cat")
                  register("type").onChange(e)
                }}
              >
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
              </select>
            </div>
            <div>
              <Label htmlFor="breed">Breed *</Label>
              <select
                id="breed"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                {...register("breed")}
              >
                <option value="">Select breed</option>
                {availableBreeds.map((breed) => (
                  <option key={breed.id} value={breed.id}>
                    {breed.name}
                  </option>
                ))}
              </select>
              {errors.breed && <p className="text-sm text-red-500 mt-1">{errors.breed.message}</p>}
            </div>
            <div>
              <Label htmlFor="color">Color/Markings *</Label>
              <Input id="color" placeholder="e.g., Brown and white" {...register("color")} />
              {errors.color && <p className="text-sm text-red-500 mt-1">{errors.color.message}</p>}
            </div>
            <div>
              <Label htmlFor="size">Size *</Label>
              <select
                id="size"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                {...register("size")}
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </div>
            <div>
              <Label htmlFor="microchipNumber">Microchip Number (if scanned)</Label>
              <Input id="microchipNumber" {...register("microchipNumber")} />
            </div>
          </div>

          <div>
            <Label htmlFor="specialMarkings">Special Markings</Label>
            <Input
              id="specialMarkings"
              placeholder="e.g., White patch on chest, scar on left ear"
              {...register("specialMarkings")}
            />
          </div>

          <div>
            <Label htmlFor="description">Condition & Additional Notes</Label>
            <textarea
              id="description"
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...register("description")}
              placeholder="Describe the pet's condition, behavior, and any other details..."
            />
          </div>

          {/* Photos */}
          <div>
            <Label>Photos * (Up to 5)</Label>
            <div className="mt-2 flex flex-wrap gap-4">
              {photos.map((photo, index) => (
                <div key={index} className="relative w-24 h-24 rounded-lg overflow-hidden border">
                  <img
                    src={URL.createObjectURL(photo)}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setPhotos(photos.filter((_, i) => i !== index))}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}
              {photos.length < 5 && (
                <label className="w-24 h-24 border-2 border-dashed rounded-lg flex items-center justify-center cursor-pointer hover:border-primary">
                  <Camera className="h-8 w-8 text-gray-400" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                    multiple
                  />
                </label>
              )}
            </div>
            {photos.length === 0 && (
              <p className="text-sm text-red-500 mt-1">At least one photo is required</p>
            )}
          </div>

          {/* Location */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Found Location</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="region">Region *</Label>
                <select
                  id="region"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  {...register("region")}
                  onChange={(e) => {
                    setSelectedRegion(e.target.value)
                    setSelectedProvince("")
                    register("region").onChange(e)
                  }}
                >
                  <option value="">Select region</option>
                  {philippineRegions.map((region) => (
                    <option key={region.id} value={region.id}>
                      {region.name}
                    </option>
                  ))}
                </select>
                {errors.region && <p className="text-sm text-red-500 mt-1">{errors.region.message}</p>}
              </div>
              <div>
                <Label htmlFor="province">Province *</Label>
                <select
                  id="province"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  {...register("province")}
                  disabled={!selectedRegion}
                  onChange={(e) => {
                    setSelectedProvince(e.target.value)
                    register("province").onChange(e)
                  }}
                >
                  <option value="">Select province</option>
                  {selectedRegionData?.provinces.map((province) => (
                    <option key={province.id} value={province.id}>
                      {province.name}
                    </option>
                  ))}
                </select>
                {errors.province && <p className="text-sm text-red-500 mt-1">{errors.province.message}</p>}
              </div>
              <div>
                <Label htmlFor="city">City *</Label>
                <select
                  id="city"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  {...register("city")}
                  disabled={!selectedProvince}
                >
                  <option value="">Select city</option>
                  {selectedProvinceData?.cities.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.name}
                    </option>
                  ))}
                </select>
                {errors.city && <p className="text-sm text-red-500 mt-1">{errors.city.message}</p>}
              </div>
            </div>
            <div className="mt-4">
              <Label htmlFor="foundAddress">Full Address *</Label>
              <Input
                id="foundAddress"
                placeholder="Street, Barangay, City"
                {...register("foundAddress")}
              />
              {errors.foundAddress && (
                <p className="text-sm text-red-500 mt-1">{errors.foundAddress.message}</p>
              )}
            </div>
            <div className="mt-4">
              <Button type="button" variant="outline" className="w-full">
                <MapPin className="mr-2 h-4 w-4" />
                Use Current Location
              </Button>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> After submitting, our AI matching system will automatically compare this pet with missing pet reports. If a match is found, both parties will be notified securely.
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Report Found Pet"}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
