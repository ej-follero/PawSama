"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Heart, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface SuccessStory {
  id: string
  petName: string
  ownerName: string
  daysMissing: number
  location: string
  beforePhoto: string
  afterPhoto: string
  quote: string
}

const stories: SuccessStory[] = [
  {
    id: "1",
    petName: "Milo",
    ownerName: "Maria",
    daysMissing: 17,
    location: "Manila",
    beforePhoto: "/images/rescue-pets/pexels-gryziu-30556343.jpg",
    afterPhoto: "/images/rescue-pets/pexels-sims1217-12195433.jpg",
    quote: "Milo came home after 17 days! I thought I'd never see him again. PawSama saved our family.",
  },
  {
    id: "2",
    petName: "Luna",
    ownerName: "John",
    daysMissing: 5,
    location: "Cebu",
    beforePhoto: "/images/rescue-pets/pexels-berkayak-12903259.jpg",
    afterPhoto: "/images/rescue-pets/pexels-hamzaurann-12917058.jpg",
    quote: "The alerts worked perfectly! Someone found Luna just 2km away. Thank you PawSama!",
  },
  {
    id: "3",
    petName: "Max",
    ownerName: "Sarah",
    daysMissing: 32,
    location: "Davao",
    beforePhoto: "/images/rescue-pets/pexels-enginakyurt-18418977.jpg",
    afterPhoto: "/images/rescue-pets/pexels-guilherme-stecanella-173739360-16583180.jpg",
    quote: "After a month, we had lost hope. But PawSama's community never gave up. Max is home!",
  },
]

export default function SuccessStoriesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % stories.length)
      setSliderPosition(50) // Reset slider on story change
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    setSliderPosition(50) // Reset slider when story changes
  }, [currentIndex])

  const nextStory = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length)
  }

  const prevStory = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length)
  }

  const handleMouseDown = () => {
    setIsDragging(true)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return
    const rect = sliderRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !sliderRef.current) return
    const rect = sliderRef.current.getBoundingClientRect()
    const x = e.touches[0].clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const story = stories[currentIndex]

  return (
    <div className="relative max-w-5xl mx-auto">
      <Card className="overflow-hidden shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
        <CardContent className="p-0">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Before/After Slider */}
            <div
              ref={sliderRef}
              className="relative h-64 md:h-[500px] bg-gray-900 cursor-col-resize overflow-hidden"
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseUp}
            >
              {/* Before Image */}
              <div className="absolute inset-0">
                <Image
                  src={stories[currentIndex].beforePhoto}
                  alt={`${stories[currentIndex].petName} missing`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700/60 via-gray-600/60 to-gray-800/60"></div>
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1.5 text-xs font-semibold rounded-full flex items-center gap-1.5 z-10">
                  <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
                  Missing
                </div>
              </div>

              {/* After Image */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <Image
                  src={stories[currentIndex].afterPhoto}
                  alt={`${stories[currentIndex].petName} reunited`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 via-emerald-500/20 to-teal-600/20"></div>
                <div className="absolute top-3 right-3 bg-green-600/90 backdrop-blur-sm text-white px-3 py-1.5 text-xs font-semibold rounded-full flex items-center gap-1.5 z-10">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Reunited
                </div>
              </div>

              {/* Slider Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-20 cursor-col-resize"
                style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
                onMouseDown={handleMouseDown}
                onTouchStart={handleMouseDown}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-gray-200">
                  <div className="flex gap-1">
                    <div className="w-1 h-4 bg-gray-400 rounded"></div>
                    <div className="w-1 h-4 bg-gray-400 rounded"></div>
                  </div>
                </div>
              </div>

              {/* Instruction Text */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white text-xs px-4 py-2 rounded-full z-10">
                Drag to compare
              </div>
            </div>

            {/* Story Content */}
            <div className="p-8 md:p-10 flex flex-col justify-center bg-gradient-to-br from-white to-gray-50">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 bg-[#F4A261]/10 text-[#E76F51] px-3 py-1 rounded-full text-xs font-semibold mb-4">
                  <Heart className="h-3 w-3 fill-current" />
                  Success Story
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                  {story.petName} came home after{" "}
                  <span className="text-[#E76F51]">{story.daysMissing} days</span>!
                </h3>
                <div className="flex items-center gap-2 text-gray-600 mb-6">
                  <MapPin className="h-4 w-4 text-[#F4A261]" />
                  <span className="font-medium">{story.ownerName}</span>
                  <span>•</span>
                  <span>{story.location}</span>
                </div>
              </div>

              <blockquote className="text-lg md:text-xl text-gray-700 italic mb-8 leading-relaxed border-l-4 border-[#F4A261] pl-6">
                &quot;{story.quote}&quot;
              </blockquote>

              {/* Story Indicators */}
              <div className="flex gap-2 justify-center items-center">
                {stories.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-10 bg-[#E76F51] shadow-md"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to story ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 md:-translate-x-16 bg-white/95 hover:bg-white shadow-lg border border-gray-200 h-12 w-12 rounded-full"
        onClick={prevStory}
        aria-label="Previous story"
      >
        <ChevronLeft className="h-6 w-6 text-gray-700" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 md:translate-x-16 bg-white/95 hover:bg-white shadow-lg border border-gray-200 h-12 w-12 rounded-full"
        onClick={nextStory}
        aria-label="Next story"
      >
        <ChevronRight className="h-6 w-6 text-gray-700" />
      </Button>
    </div>
  )
}
