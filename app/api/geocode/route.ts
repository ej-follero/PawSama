import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const address = searchParams.get("address")
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")

    if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
      return NextResponse.json(
        { error: "Google Maps API key not configured" },
        { status: 500 }
      )
    }

    let url: string
    if (address) {
      // Geocode address to coordinates
      url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
    } else if (lat && lng) {
      // Reverse geocode coordinates to address
      url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
    } else {
      return NextResponse.json(
        { error: "Either address or lat/lng required" },
        { status: 400 }
      )
    }

    const response = await fetch(url)
    const data = await response.json()

    // Handle billing errors specifically
    if (data.error_message && (
      data.error_message.includes("BillingNotEnabled") ||
      data.error_message.includes("billing") ||
      data.status === "REQUEST_DENIED"
    )) {
      return NextResponse.json(
        { 
          error: "Google Maps billing not enabled", 
          details: "Please enable billing in Google Cloud Console to use geocoding services",
          status: data.status 
        },
        { status: 402 } // Payment Required
      )
    }

    if (data.status === "OK" && data.results && data.results[0]) {
      const result = data.results[0]
      const location = result.geometry.location
      
      return NextResponse.json({
        lat: location.lat,
        lng: location.lng,
        address: result.formatted_address,
        placeId: result.place_id,
      })
    }

    return NextResponse.json(
      { error: "Geocoding failed", details: data.status, errorMessage: data.error_message },
      { status: 400 }
    )
  } catch (error) {
    console.error("Geocoding error:", error)
    return NextResponse.json(
      { error: "Failed to geocode address" },
      { status: 500 }
    )
  }
}
