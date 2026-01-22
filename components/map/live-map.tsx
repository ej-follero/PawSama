"use client"

import { useEffect, useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, AlertCircle, CheckCircle2, Eye, AlertTriangle } from "lucide-react"

declare global {
  interface Window {
    google: any
  }
}

interface PetLocation {
  name: string
  type: "missing" | "found" | "sighting"
  distance: string
  time: string
}

export default function LiveMap() {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapError, setMapError] = useState<string | null>(null)
  const [mapInstance, setMapInstance] = useState<any>(null)
  const mapRef = useRef<HTMLDivElement>(null)

  // Sample pet locations for fallback
  const samplePets: PetLocation[] = [
    { name: "Golden Retriever", type: "missing", distance: "2.3 km", time: "2 hours ago" },
    { name: "Persian Cat", type: "found", distance: "1.8 km", time: "5 hours ago" },
    { name: "Beagle", type: "sighting", distance: "3.1 km", time: "1 day ago" },
    { name: "Siamese Cat", type: "missing", distance: "4.5 km", time: "2 days ago" },
    { name: "Labrador", type: "found", distance: "1.2 km", time: "3 hours ago" },
    { name: "Shih Tzu", type: "sighting", distance: "2.7 km", time: "6 hours ago" },
  ]

  useEffect(() => {
    // Request user location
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

  useEffect(() => {
    if (userLocation && typeof window !== "undefined" && !mapLoaded && !mapError) {
      // Check if script already exists
      if (document.querySelector(`script[src*="maps.googleapis.com"]`)) {
        if (window.google) {
          setMapLoaded(true)
        }
        return
      }

      // Check if API key exists
      if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
        setMapError("Google Maps API key not configured")
        return
      }

      // Store original console methods
      const originalConsoleError = console.error
      const originalConsoleWarn = console.warn

      // Set up comprehensive error suppression BEFORE loading script
      const suppressGoogleMapsErrors = () => {
        // Override console.error
        console.error = (...args: any[]) => {
          const errorMsg = String(args[0] || "")
          if (
            errorMsg.includes("BillingNotEnabled") ||
            errorMsg.includes("billing") ||
            errorMsg.includes("Google Maps JavaScript API error") ||
            errorMsg.includes("BillingNotEnabledMapError") ||
            errorMsg.includes("maps.googleapis.com")
          ) {
            setMapError("Google Maps billing not enabled")
            return // Suppress console error
          }
          originalConsoleError.apply(console, args)
        }

        // Override console.warn as well
        console.warn = (...args: any[]) => {
          const warnMsg = String(args[0] || "")
          if (
            warnMsg.includes("BillingNotEnabled") ||
            warnMsg.includes("billing") ||
            warnMsg.includes("Google Maps")
          ) {
            return // Suppress console warning
          }
          originalConsoleWarn.apply(console, args)
        }
      }

      // Apply error suppression immediately
      suppressGoogleMapsErrors()

      // Set up error handler for window errors
      const errorHandler = (e: ErrorEvent) => {
        const errorMsg = e.message || e.error?.message || String(e.error || "")
        if (
          errorMsg.includes("BillingNotEnabled") || 
          errorMsg.includes("billing") ||
          errorMsg.includes("BillingNotEnabledMapError") ||
          errorMsg.includes("maps.googleapis.com")
        ) {
          setMapError("Google Maps billing not enabled")
          e.preventDefault()
          e.stopPropagation()
          return true
        } else if (errorMsg.includes("Google Maps") || errorMsg.includes("maps.googleapis.com")) {
          setMapError("Google Maps error occurred")
          e.preventDefault()
          e.stopPropagation()
          return true
        }
        return false
      }

      // Set up unhandled rejection handler
      const rejectionHandler = (e: PromiseRejectionEvent) => {
        const errorMsg = String(e.reason?.message || e.reason || "")
        if (
          errorMsg.includes("BillingNotEnabled") ||
          errorMsg.includes("billing") ||
          errorMsg.includes("Google Maps")
        ) {
          setMapError("Google Maps billing not enabled")
          e.preventDefault()
          return true
        }
        return false
      }

      // Set up Google Maps error callback
      ;(window as any).gm_authFailure = () => {
        setMapError("Google Maps authentication failed")
      }

      // Add event listeners
      window.addEventListener("error", errorHandler, true) // Use capture phase
      window.addEventListener("unhandledrejection", rejectionHandler)

      const script = document.createElement("script")
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`
      script.async = true
      script.defer = true
      
      script.onload = () => {
        // Check for errors after a delay
        setTimeout(() => {
          if (window.google && window.google.maps) {
            setMapLoaded(true)
          } else {
            setMapError("Failed to load Google Maps")
          }
          // Keep error suppression active for a bit longer to catch late errors
          setTimeout(() => {
            console.error = originalConsoleError
            console.warn = originalConsoleWarn
          }, 500)
        }, 200)
      }
      
      script.onerror = () => {
        setMapError("Failed to load Google Maps. Please check your API key and billing settings.")
        console.error = originalConsoleError
        console.warn = originalConsoleWarn
      }
      
      document.head.appendChild(script)
      
      return () => {
        window.removeEventListener("error", errorHandler, true)
        window.removeEventListener("unhandledrejection", rejectionHandler)
        console.error = originalConsoleError
        console.warn = originalConsoleWarn
        delete (window as any).initMap
        delete (window as any).gm_authFailure
      }
    }
  }, [userLocation, mapLoaded, mapError])

  useEffect(() => {
    if (mapLoaded && userLocation && mapRef.current && !mapInstance && !mapError && window.google) {
      try {
        // Check if Google Maps is actually available (not just window.google exists)
        if (!window.google.maps || !window.google.maps.Map) {
          throw new Error("Google Maps API not fully loaded")
        }

        const map = new window.google.maps.Map(mapRef.current, {
          center: { lat: userLocation.lat, lng: userLocation.lng },
          zoom: 12,
          styles: [
            {
              featureType: "poi",
              elementType: "labels",
              stylers: [{ visibility: "off" }],
            },
          ],
          mapTypeControl: false,
          fullscreenControl: true,
          streetViewControl: false,
        })

      // Add sample markers
      const sampleMarkers = [
        { lat: userLocation.lat + 0.01, lng: userLocation.lng + 0.01, type: "missing", name: "Golden Retriever" },
        { lat: userLocation.lat - 0.008, lng: userLocation.lng + 0.015, type: "found", name: "Persian Cat" },
        { lat: userLocation.lat + 0.012, lng: userLocation.lng - 0.01, type: "sighting", name: "Beagle" },
        { lat: userLocation.lat - 0.015, lng: userLocation.lng - 0.008, type: "missing", name: "Siamese Cat" },
      ]

      sampleMarkers.forEach((markerData) => {
        const iconColor =
          markerData.type === "missing"
            ? "#ef4444"
            : markerData.type === "found"
            ? "#22c55e"
            : "#3b82f6"

        const marker = new window.google.maps.Marker({
          position: { lat: markerData.lat, lng: markerData.lng },
          map: map,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: iconColor,
            fillOpacity: 1,
            strokeColor: "#ffffff",
            strokeWeight: 2,
          },
          title: markerData.name,
        })

        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div style="padding: 8px; font-family: system-ui;">
              <strong style="color: ${iconColor};">${markerData.name}</strong>
              <p style="margin: 4px 0; font-size: 12px; color: #666;">
                ${markerData.type === "missing" ? "Missing Pet" : markerData.type === "found" ? "Found Pet" : "Recent Sighting"}
              </p>
            </div>
          `,
        })

        marker.addListener("click", () => {
          infoWindow.open(map, marker)
        })
      })

      // Add user location marker
      new window.google.maps.Marker({
        position: { lat: userLocation.lat, lng: userLocation.lng },
        map: map,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 6,
          fillColor: "#F4A261",
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 3,
        },
        title: "Your Location",
      })

        setMapInstance(map)
      } catch (error: any) {
        // Suppress billing errors from console
        const errorMsg = String(error?.message || error || "")
        if (
          errorMsg.includes("BillingNotEnabled") ||
          errorMsg.includes("billing") ||
          errorMsg.includes("BillingNotEnabledMapError")
        ) {
          setMapError("Google Maps billing not enabled. Please enable billing in Google Cloud Console.")
        } else if (!errorMsg.includes("Google Maps")) {
          // Only log non-Google Maps errors
          console.error("Error initializing map:", error)
          setMapError("Failed to initialize map")
        } else {
          setMapError("Google Maps error occurred")
        }
      }
    }
  }, [mapLoaded, userLocation, mapInstance])

  const getTypeColor = (type: string) => {
    switch (type) {
      case "missing":
        return "bg-red-500"
      case "found":
        return "bg-green-500"
      case "sighting":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "missing":
        return <AlertCircle className="w-4 h-4 text-white" />
      case "found":
        return <CheckCircle2 className="w-4 h-4 text-white" />
      case "sighting":
        return <Eye className="w-4 h-4 text-white" />
      default:
        return <MapPin className="w-4 h-4 text-white" />
    }
  }

  return (
    <Card className="overflow-hidden shadow-2xl border-0">
      <CardContent className="p-0">
        {mapError ? (
          // Fallback UI when map fails to load
          <div className="w-full min-h-[600px] bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 p-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-r-lg">
                <div className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3" />
                  <div>
                    <h3 className="text-sm font-semibold text-yellow-800 mb-1">
                      Map temporarily unavailable
                    </h3>
                    <p className="text-sm text-yellow-700">
                      {mapError}. Showing nearby pets in list view instead.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {samplePets.map((pet, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 ${getTypeColor(pet.type)} rounded-full flex items-center justify-center`}>
                          {getTypeIcon(pet.type)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{pet.name}</h4>
                          <p className="text-xs text-gray-500 capitalize">{pet.type} Pet</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin className="w-4 h-4 text-[#F4A261]" />
                        <span>{pet.distance} away</span>
                      </div>
                      <span className="text-gray-500">{pet.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            ref={mapRef}
            className="w-full h-96 md:h-[600px] bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 relative rounded-t-lg"
          >
            {!mapLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="text-center">
                  <div className="text-6xl mb-4 animate-bounce">🐾</div>
                  <p className="text-gray-600 font-medium">Loading map...</p>
                  <p className="text-sm text-gray-500 mt-2">Finding pets near you</p>
                </div>
              </div>
            )}
          </div>
        )}
        <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-t border-gray-200">
          <div className="flex flex-wrap gap-6 justify-center items-center">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-5 h-5 bg-red-500 rounded-full shadow-sm flex items-center justify-center">
                <AlertCircle className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">Missing Pets</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-5 h-5 bg-green-500 rounded-full shadow-sm flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">Found Pets</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-5 h-5 bg-blue-500 rounded-full shadow-sm flex items-center justify-center">
                <Eye className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">Recent Sightings</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
