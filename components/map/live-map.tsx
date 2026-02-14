"use client"

import { useEffect, useState, useRef } from "react"
import dynamic from "next/dynamic"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, AlertCircle, CheckCircle2, Eye, AlertTriangle } from "lucide-react"
import { useMap } from "react-leaflet/hooks"

// Dynamic import to avoid SSR issues with Leaflet
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
)
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
)
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
)
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
)

interface PetLocation {
  name: string
  type: "missing" | "found" | "sighting"
  distance: string
  time: string
}

export default function LiveMap() {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [mapError, setMapError] = useState<string | null>(null)

  const samplePets: PetLocation[] = [
    { name: "Golden Retriever", type: "missing", distance: "2.3 km", time: "2 hours ago" },
    { name: "Persian Cat", type: "found", distance: "1.8 km", time: "5 hours ago" },
    { name: "Beagle", type: "sighting", distance: "3.1 km", time: "1 day ago" },
    { name: "Siamese Cat", type: "missing", distance: "4.5 km", time: "2 days ago" },
    { name: "Labrador", type: "found", distance: "1.2 km", time: "3 hours ago" },
    { name: "Shih Tzu", type: "sighting", distance: "2.7 km", time: "6 hours ago" },
  ]

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        () => {
          // Default to Manila if location denied
          setUserLocation({ lat: 14.5995, lng: 120.9842 })
        }
      )
    } else {
      setUserLocation({ lat: 14.5995, lng: 120.9842 })
    }
  }, [])

  if (mapError) {
    return (
      <Card className="w-full bg-red-50">
        <CardContent className="flex items-center gap-2 py-4 text-red-600">
          <AlertCircle size={20} />
          <span>{mapError}</span>
        </CardContent>
      </Card>
    )
  }

  if (!userLocation) {
    return (
      <Card className="w-full bg-gray-100">
        <CardContent className="flex items-center justify-center py-20">
          <span className="text-gray-600">Loading map...</span>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="w-full space-y-4">
      <MapContainer
        center={[userLocation.lat, userLocation.lng]}
        zoom={13}
        style={{ height: "400px", borderRadius: "0.5rem" }}
        className="rounded-lg border"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* User location marker */}
        <Marker position={[userLocation.lat, userLocation.lng]}>
          <Popup>Your Location</Popup>
        </Marker>

        {/* Sample pet locations */}
        {samplePets.map((pet, index) => {
          // Generate slight variations around user location for demo
          const offset = (index - samplePets.length / 2) * 0.02
          return (
            <Marker
              key={index}
              position={[userLocation.lat + offset, userLocation.lng + offset * 0.8]}
            >
              <Popup>
                <div className="text-sm font-semibold">{pet.name}</div>
                <div className="text-xs text-gray-600">
                  {pet.type}: {pet.distance} away • {pet.time}
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>

      {/* Pet list */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-3">Recent Activity</h3>
          <div className="space-y-2">
            {samplePets.map((pet, index) => (
              <div key={index} className="flex items-center justify-between pb-2 border-b last:border-b-0">
                <div className="flex items-center gap-2">
                  {pet.type === "missing" && <AlertTriangle size={16} className="text-red-500" />}
                  {pet.type === "found" && <CheckCircle2 size={16} className="text-green-500" />}
                  {pet.type === "sighting" && <Eye size={16} className="text-blue-500" />}
                  <div>
                    <p className="text-sm font-medium">{pet.name}</p>
                    <p className="text-xs text-gray-500">{pet.time}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-600">{pet.distance}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}