"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, MapPin, Camera } from "lucide-react"
import { philippineRegions } from "@/lib/philippines-regions"
import { breeds, getBreedsByCategory } from "@/lib/breed-list"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

const missingPetSchema = z.object({
  name: z.string().min(1, "Pet name is required"),
  type: z.enum(["dog", "cat"]),
  breed: z.string().min(1, "Breed is required"),
  color: z.string().min(1, "Color is required"),
  size: z.enum(["small", "medium", "large"]),
  age: z.number().int().min(0).max(30).optional(),
  gender: z.enum(["male", "female", "unknown"]).optional(),
  microchipNumber: z.string().optional(),
  specialMarkings: z.string().optional(),
  description: z.string().optional(),
  lastSeenLat: z.number(),
  lastSeenLng: z.number(),
  lastSeenAddress: z.string().min(1, "Address is required"),
  region: z.string().min(1, "Region is required"),
  province: z.string().min(1, "Province is required"),
  city: z.string().min(1, "City is required"),
  barangay: z.string().optional(),
  safeZoneRadius: z.number().int().min(1).max(500).default(50),
  vetClinicId: z.string().optional(),
})

type MissingPetFormData = z.infer<typeof missingPetSchema>

export default function MissingPetForm() {
  const { data: session } = useSession()
  const router = useRouter()
  const [selectedRegion, setSelectedRegion] = useState("")
  const [selectedProvince, setSelectedProvince] = useState("")
  const [petType, setPetType] = useState<"dog" | "cat">("dog")
  const [photos, setPhotos] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null)
  const [geocodeTimeout, setGeocodeTimeout] = useState<NodeJS.Timeout | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<MissingPetFormData>({
    resolver: zodResolver(missingPetSchema),
    defaultValues: {
      type: "dog",
      size: "medium",
      safeZoneRadius: 50,
    },
  })

  const selectedRegionData = philippineRegions.find((r) => r.id === selectedRegion)
  const selectedProvinceData = selectedRegionData?.provinces.find((p) => p.id === selectedProvince)
  const availableBreeds = getBreedsByCategory(petType)

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (geocodeTimeout) {
        clearTimeout(geocodeTimeout)
      }
    }
  }, [geocodeTimeout])

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length + photos.length > 5) {
      toast.error("Maximum 5 photos allowed")
      return
    }
    setPhotos((prev) => [...prev, ...files])
  }

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser. Please enter address manually.")
      return
    }

    setLocationLoading(true)
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude
          const lng = position.coords.longitude
          setCoordinates({ lat, lng })
          setValue("lastSeenLat", lat)
          setValue("lastSeenLng", lng)
          
          // Reverse geocode to get address
          const response = await fetch(`/api/geocode?lat=${lat}&lng=${lng}`)
          if (response.ok) {
            const data = await response.json()
            if (data.address) {
              setValue("lastSeenAddress", data.address)
              toast.success("Location set successfully!")
            } else {
              toast.success("Coordinates set. Please enter address manually.")
            }
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.error("Reverse geocoding error:", errorData)
            toast.success("Coordinates set. Please enter address manually.")
          }
        } catch (error) {
          console.error("Error processing location:", error)
          toast.error("Could not process location. Please try again.")
        } finally {
          setLocationLoading(false)
        }
      },
      (error: unknown) => {
        let errorMessage = "Could not get your location. Please enter address manually."
        let errorCode: number | undefined
        
        // Safely check if it's a GeolocationPositionError
        try {
          if (error && typeof error === 'object') {
            // Check if error has code property
            const errorObj = error as Record<string, unknown>
            if ('code' in errorObj && typeof errorObj.code === 'number') {
              errorCode = errorObj.code
            }
          }
          
          // Handle specific error codes
          if (errorCode !== undefined) {
            switch (errorCode) {
              case 1: // PERMISSION_DENIED
                errorMessage = "Location permission denied. Please enable location access in your browser settings or enter address manually."
                break
              case 2: // POSITION_UNAVAILABLE
                errorMessage = "Location information unavailable. Please enter address manually."
                break
              case 3: // TIMEOUT
                errorMessage = "Location request timed out. Please try again or enter address manually."
                break
              default:
                errorMessage = "Could not get your location. Please enter address manually."
            }
            
            // Log error details safely
            const errorMessageText = (error && typeof error === 'object' && 'message' in error && typeof (error as { message: unknown }).message === 'string')
              ? (error as { message: string }).message
              : 'Unknown error'
            
            console.error("Geolocation error:", {
              code: errorCode,
              message: errorMessageText,
            })
          } else {
            // No error code available - log what we can
            if (error instanceof Error) {
              console.error("Geolocation error:", error.message || 'Unknown error')
            } else if (error && typeof error === 'object') {
              // Try to stringify if possible
              try {
                const errorStr = JSON.stringify(error)
                if (errorStr !== '{}') {
                  console.error("Geolocation error:", errorStr)
                }
              } catch {
                // If stringify fails, just log a generic message
                console.error("Geolocation error: Unable to get location")
              }
            }
          }
        } catch (logError) {
          // If error handling itself fails, just show user message
          console.error("Error handling geolocation error:", logError)
        }
        
        toast.error(errorMessage)
        setLocationLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    )
  }

  const handleGeocodeAddress = async (address: string) => {
    if (!address || address.length < 5) {
      return
    }

    try {
      const response = await fetch(`/api/geocode?address=${encodeURIComponent(address)}`)
      if (response.ok) {
        const data = await response.json()
        if (data.lat && data.lng) {
          setCoordinates({ lat: data.lat, lng: data.lng })
          setValue("lastSeenLat", data.lat)
          setValue("lastSeenLng", data.lng)
        }
      }
    } catch (error) {
      console.error("Geocoding error:", error)
    }
  }

  const onSubmit = async (data: MissingPetFormData) => {
    if (!session) {
      toast.error("Please log in to report a missing pet")
      router.push("/login-phone?redirect=/report-missing")
      return
    }

    if (photos.length === 0) {
      toast.error("Please upload at least one photo")
      return
    }

    // If coordinates not set, try to geocode the address
    if (!data.lastSeenLat || !data.lastSeenLng || data.lastSeenLat === 0 || data.lastSeenLng === 0) {
      if (data.lastSeenAddress && data.lastSeenAddress.length > 5) {
        toast.loading("Geocoding address...", { id: "geocoding" })
        try {
          const geocodeResponse = await fetch(`/api/geocode?address=${encodeURIComponent(data.lastSeenAddress)}`)
          if (geocodeResponse.ok) {
            const geocodeData = await geocodeResponse.json()
            if (geocodeData.lat && geocodeData.lng) {
              data.lastSeenLat = geocodeData.lat
              data.lastSeenLng = geocodeData.lng
              setValue("lastSeenLat", geocodeData.lat)
              setValue("lastSeenLng", geocodeData.lng)
              toast.success("Address geocoded successfully!", { id: "geocoding" })
            } else {
              toast.error("Could not determine location coordinates. Please use 'Use Current Location' or enter a more specific address.", { id: "geocoding" })
              setIsSubmitting(false)
              return
            }
          } else {
            toast.error("Could not geocode address. Please use 'Use Current Location' button.", { id: "geocoding" })
            setIsSubmitting(false)
            return
          }
        } catch (error) {
          toast.error("Geocoding failed. Please use 'Use Current Location' button.", { id: "geocoding" })
          setIsSubmitting(false)
          return
        }
      } else {
        toast.error("Please set location coordinates using 'Use Current Location' or enter a complete address")
        setIsSubmitting(false)
        return
      }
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

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.error || "Failed to upload photo")
        }

        const result = await response.json()
        if (result.url) {
          photoUrls.push(result.url)
        } else {
          throw new Error("No URL returned from upload")
        }
      }

      if (photoUrls.length === 0) {
        throw new Error("No photos were uploaded successfully")
      }

      // Ensure coordinates are set (should be set by now from geocoding above)
      const finalData = {
        ...data,
        photos: photoUrls,
        status: "MISSING" as const,
      }

      // Final validation of coordinates
      if (!finalData.lastSeenLat || !finalData.lastSeenLng || finalData.lastSeenLat === 0 || finalData.lastSeenLng === 0) {
        throw new Error("Location coordinates are required. Please use 'Use Current Location' or enter a complete address.")
      }

      // Create pet record
      const response = await fetch("/api/pets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        if (response.status === 429) {
          toast.error(errorData.error || "Rate limit exceeded. Maximum 3 posts per day.")
        } else if (response.status === 401) {
          toast.error("Please log in to report a missing pet")
          router.push("/login-phone?redirect=/report-missing")
          return
        } else {
          throw new Error(errorData.error || "Failed to create pet report")
        }
        return
      }

      const result = await response.json()
      toast.success("Pet report created successfully! We'll notify you of any matches.")
      router.push("/dashboard/pets")
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to create pet report. Please try again."
      toast.error(errorMessage)
      console.error("Error creating pet report:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pet Information</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Pet Name *</Label>
              <Input id="name" {...register("name")} />
              {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>}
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
              <Label htmlFor="age">Age (years, optional)</Label>
              <Input
                id="age"
                type="number"
                {...register("age", { valueAsNumber: true })}
              />
            </div>
            <div>
              <Label htmlFor="gender">Gender</Label>
              <select
                id="gender"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                {...register("gender")}
              >
                <option value="unknown">Unknown</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <Label htmlFor="microchipNumber">Microchip Number</Label>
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
            <Label htmlFor="description">Additional Description</Label>
            <textarea
              id="description"
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...register("description")}
              placeholder="Any additional information that might help identify your pet..."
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
            <h3 className="text-lg font-semibold mb-4">Last Seen Location</h3>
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
              <div>
                <Label htmlFor="safeZoneRadius">Alert Radius (km) *</Label>
                <Input
                  id="safeZoneRadius"
                  type="number"
                  min="1"
                  max="500"
                  {...register("safeZoneRadius", { valueAsNumber: true })}
                />
              </div>
            </div>
            <div className="mt-4">
              <Label htmlFor="lastSeenAddress">Full Address *</Label>
              <Input
                id="lastSeenAddress"
                placeholder="Street, Barangay, City"
                {...register("lastSeenAddress", {
                  onChange: (e) => {
                    // Auto-geocode when address changes (debounced)
                    const address = e.target.value
                    if (geocodeTimeout) {
                      clearTimeout(geocodeTimeout)
                    }
                    if (address.length > 10) {
                      const timeout = setTimeout(() => {
                        handleGeocodeAddress(address)
                      }, 1500)
                      setGeocodeTimeout(timeout)
                    } else {
                      // Clear coordinates if address is too short
                      setCoordinates(null)
                      setValue("lastSeenLat", 0)
                      setValue("lastSeenLng", 0)
                    }
                  }
                })}
              />
              {errors.lastSeenAddress && (
                <p className="text-sm text-red-500 mt-1">{errors.lastSeenAddress.message}</p>
              )}
              {coordinates && (
                <p className="text-sm text-green-600 mt-1">
                  ✓ Location set: {coordinates.lat.toFixed(6)}, {coordinates.lng.toFixed(6)}
                </p>
              )}
            </div>
            <div className="mt-4">
              <Button 
                type="button" 
                variant="outline" 
                className="w-full"
                onClick={handleUseCurrentLocation}
                disabled={locationLoading}
              >
                <MapPin className="mr-2 h-4 w-4" />
                {locationLoading ? "Getting location..." : "Use Current Location"}
              </Button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Or enter address manually above
              </p>
            </div>
            {/* Hidden inputs for coordinates */}
            <input type="hidden" {...register("lastSeenLat", { valueAsNumber: true })} />
            <input type="hidden" {...register("lastSeenLng", { valueAsNumber: true })} />
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Report Missing Pet"}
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
