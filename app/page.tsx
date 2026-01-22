"use client"

import { Suspense, useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Search, MapPin, Heart, Shield, Users, TrendingUp, Clock, CheckCircle2, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"
import PetSearchForm from "@/components/forms/pet-search-form"
import LiveMap from "@/components/map/live-map"
import SuccessStoriesCarousel from "@/components/ui/success-stories-carousel"
import Navbar from "@/components/layout/navbar"

// Rescue Pets Data (constant, defined outside component)
// Images from: public/images/rescue-pets/
const rescuePets = [
  {
    src: "/images/rescue-pets/pexels-janmesh-shah-2054521694-30704240.jpg",
    alt: "Rescue pet waiting for reunion",
    message: "Every search brings hope",
  },
  {
    src: "/images/rescue-pets/pexels-hanifi-sarikaya-2146429225-29457624.jpg",
    alt: "Pet looking for home",
    message: "They're waiting for you",
  },
  {
    src: "/images/rescue-pets/pexels-enginakyurt-18418977.jpg",
    alt: "Rescue dog hoping to be found",
    message: "Don't give up hope",
  },
  {
    src: "/images/rescue-pets/pexels-berkayak-12903259.jpg",
    alt: "Pet searching for family",
    message: "Your pet needs you",
  },
  {
    src: "/images/rescue-pets/pexels-sims1217-12195433.jpg",
    alt: "Happy reunion moment",
    message: "Reunions happen every day",
  },
]

// Rescue Pets Carousel Component
function RescuePetsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % rescuePets.length)
    }, 4000) // Change image every 4 seconds
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + rescuePets.length) % rescuePets.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % rescuePets.length)
  }

  return (
    <div className="relative h-full min-h-[500px] lg:min-h-[600px] rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none overflow-hidden group">
      {/* Images */}
      <div className="absolute inset-0">
        {rescuePets.map((pet, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={pet.src}
              alt={pet.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
              <div className="w-full">
                <p className="text-white text-lg md:text-xl font-semibold mb-2">
                  {pet.message}
                </p>
                <div className="flex gap-2 justify-center">
                  {rescuePets.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentIndex
                          ? "w-8 bg-white"
                          : "w-1.5 bg-white/50 hover:bg-white/75"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        aria-label="Previous image"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        aria-label="Next image"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Heart Icon Overlay */}
      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
        <Heart className="h-5 w-5 text-white fill-white" />
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#F4A261] via-[#E76F51] to-[#2A9D8F] text-white pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1920&h=1080&fit=crop&q=80"
            alt="Happy pet reunion"
            fill
            className="object-cover opacity-20"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#F4A261]/90 via-[#E76F51]/90 to-[#2A9D8F]/90"></div>
        </div>
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10 z-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        {/* Floating Paw Prints */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
          <div className="absolute top-20 left-10 text-6xl opacity-20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}>🐾</div>
          <div className="absolute top-40 right-20 text-4xl opacity-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}>🐾</div>
          <div className="absolute bottom-20 left-1/4 text-5xl opacity-20 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }}>🐾</div>
        </div>
        
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Trusted by 15,000+ pet parents</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in">
              They&apos;re scared.
              <br />
              <span className="text-yellow-200">They&apos;re looking for you.</span>
              <br />
              <span className="text-4xl md:text-6xl">Let&apos;s bring them home.</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto">
              82,000 pets waiting for their forever reunion across all 17 regions of the Philippines
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button asChild size="lg" className="bg-white text-[#E76F51] hover:bg-white/90 text-lg px-8 py-7 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
                <Link href="/report-missing" className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Find My Pet NOW
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-transparent hover:text-white text-lg px-8 py-7 backdrop-blur-sm hover:border-white/80 transition-all transform hover:scale-105">
                <Link href="/found-pet" className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  I Found a Pet
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {[
                { value: "15,247", label: "Pets Reunited", icon: CheckCircle2 },
                { value: "98.7%", label: "Match Accuracy", icon: TrendingUp },
                { value: "127", label: "Partner Shelters", icon: Users },
                { value: "17", label: "Regions Covered", icon: MapPin },
              ].map((stat, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all transform hover:scale-105 border border-white/20"
                >
                  <stat.icon className="h-6 w-6 mx-auto mb-2 opacity-80" />
                  <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm md:text-base opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#F4A261] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#2A9D8F] rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                Search for Your Missing Pet
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Use our powerful search to find your pet across all regions of the Philippines. Every moment counts.
              </p>
            </div>

            {/* Combined Carousel and Search Form - Single Section */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white">
              <div className="grid lg:grid-cols-2 gap-0 min-h-[500px] lg:min-h-[650px] xl:min-h-[700px]">
                {/* Rescue Pets Carousel - Left Side */}
                <div className="relative">
                  <RescuePetsCarousel />
                </div>

                {/* Search Form - Right Side - Seamlessly Connected */}
                <div className="bg-white flex flex-col rounded-b-2xl lg:rounded-r-2xl lg:rounded-bl-none">
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-[#F4A261] to-[#E76F51] p-6 md:p-8 lg:p-10 text-white">
                    <div className="flex items-start gap-4 mb-3">
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 md:p-3.5 flex-shrink-0">
                        <Search className="h-7 w-7 md:h-8 md:w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold mb-2">Start Your Search</h3>
                        <p className="text-white/90 text-xs md:text-sm leading-relaxed">
                          Fill in any details you remember. Even partial information helps!
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 md:p-8 lg:p-10 xl:p-12 flex-1 flex flex-col justify-center">
                    <div className="max-w-full">
                      <PetSearchForm />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Map Section */}
      <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Missing Pets Near You
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See real-time locations of missing and found pets in your area
            </p>
          </div>
          <Suspense fallback={
            <div className="h-96 bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse rounded-xl flex items-center justify-center shadow-lg">
              <div className="text-center">
                <div className="text-6xl mb-4 animate-bounce">🐾</div>
                <p className="text-gray-600 font-medium">Loading map...</p>
                <p className="text-sm text-gray-500 mt-2">Finding pets near you</p>
              </div>
            </div>
          }>
            <LiveMap />
          </Suspense>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-br from-[#2A9D8F] via-[#2A9D8F] to-[#F4A261] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Success Stories That Give Hope
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Real reunions from real pet parents across the Philippines
            </p>
          </div>
          <SuccessStoriesCarousel />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-white via-gray-50/50 to-white relative overflow-hidden">
        {/* Enhanced Decorative background elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#F4A261] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#2A9D8F] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E76F51] rounded-full blur-3xl opacity-30"></div>
        </div>
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23000' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Enhanced Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 leading-tight">
              Why Choose <span className="bg-gradient-to-r from-[#F4A261] via-[#E76F51] to-[#2A9D8F] bg-clip-text text-transparent">PawSama?</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need to reunite with your missing pet. Built with love, powered by technology, supported by community.
            </p>
          </div>

          {/* Enhanced Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {[
              {
                icon: Heart,
                title: "Emotional Support",
                description: "We understand your pain. Our platform is designed with love and empathy for pet parents.",
                color: "text-[#E76F51]",
                bgColor: "bg-gradient-to-br from-[#E76F51]/10 to-[#E76F51]/5",
                iconBg: "bg-gradient-to-br from-[#E76F51] to-[#E76F51]/80",
                gradient: "from-[#E76F51]/20 via-[#E76F51]/10 to-transparent",
                borderGradient: "from-[#E76F51] via-[#E76F51]/50 to-transparent",
                image: "/images/why-choose/pexels-andres-ayrton-6578491.jpg",
                badge: "Most Trusted",
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description: "Your data is protected. Mutual verification ensures safe reunions without exposing personal info.",
                color: "text-[#2A9D8F]",
                bgColor: "bg-gradient-to-br from-[#2A9D8F]/10 to-[#2A9D8F]/5",
                iconBg: "bg-gradient-to-br from-[#2A9D8F] to-[#2A9D8F]/80",
                gradient: "from-[#2A9D8F]/20 via-[#2A9D8F]/10 to-transparent",
                borderGradient: "from-[#2A9D8F] via-[#2A9D8F]/50 to-transparent",
                image: "/images/why-choose/pexels-helenalopes-2055231.jpg",
                badge: "Secure",
              },
              {
                icon: MapPin,
                title: "Nationwide Coverage",
                description: "All 17 regions, 82 provinces. Real-time alerts within 50km radius.",
                color: "text-[#F4A261]",
                bgColor: "bg-gradient-to-br from-[#F4A261]/10 to-[#F4A261]/5",
                iconBg: "bg-gradient-to-br from-[#F4A261] to-[#F4A261]/80",
                gradient: "from-[#F4A261]/20 via-[#F4A261]/10 to-transparent",
                borderGradient: "from-[#F4A261] via-[#F4A261]/50 to-transparent",
                image: "/images/why-choose/pexels-mikhail-nilov-7474854.jpg",
                badge: "Nationwide",
              },
              {
                icon: Users,
                title: "Community Driven",
                description: "Partnered with 127 shelters and thousands of volunteers across the Philippines.",
                color: "text-[#E76F51]",
                bgColor: "bg-gradient-to-br from-[#E76F51]/10 to-[#E76F51]/5",
                iconBg: "bg-gradient-to-br from-[#E76F51] to-[#E76F51]/80",
                gradient: "from-[#E76F51]/20 via-[#E76F51]/10 to-transparent",
                borderGradient: "from-[#E76F51] via-[#E76F51]/50 to-transparent",
                image: "/images/why-choose/pexels-gustavo-fring-7155806.jpg",
                badge: "Community",
              },
              {
                icon: TrendingUp,
                title: "AI-Powered Matching",
                description: "98.7% accuracy with breed detection and smart matching algorithms.",
                color: "text-[#2A9D8F]",
                bgColor: "bg-gradient-to-br from-[#2A9D8F]/10 to-[#2A9D8F]/5",
                iconBg: "bg-gradient-to-br from-[#2A9D8F] to-[#2A9D8F]/80",
                gradient: "from-[#2A9D8F]/20 via-[#2A9D8F]/10 to-transparent",
                borderGradient: "from-[#2A9D8F] via-[#2A9D8F]/50 to-transparent",
                image: "/images/why-choose/pexels-anastasia-shuraeva-5495141.jpg",
                badge: "AI Powered",
              },
              {
                icon: Clock,
                title: "Instant Alerts",
                description: "Get notified via SMS, email, or push when a potential match is found nearby.",
                color: "text-[#F4A261]",
                bgColor: "bg-gradient-to-br from-[#F4A261]/10 to-[#F4A261]/5",
                iconBg: "bg-gradient-to-br from-[#F4A261] to-[#F4A261]/80",
                gradient: "from-[#F4A261]/20 via-[#F4A261]/10 to-transparent",
                borderGradient: "from-[#F4A261] via-[#F4A261]/50 to-transparent",
                image: "/images/why-choose/pexels-silverkblack-20897122.jpg",
                badge: "Instant",
              },
            ].map((feature, index) => (
              <Card 
                key={index}
                className="relative p-0 hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-4 border-2 border-gray-100 shadow-xl group overflow-hidden bg-white cursor-pointer"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Animated border gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.borderGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-lg -z-10 blur-sm`}></div>
                
                {/* Feature Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover group-hover:scale-115 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${feature.gradient} opacity-70 group-hover:opacity-90 transition-opacity duration-700`}></div>
                  
                  {/* Badge */}
                  {feature.badge && (
                    <div className="absolute top-4 left-4">
                      <div className={`${feature.iconBg} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-transform duration-500`}>
                        {feature.badge}
                      </div>
                    </div>
                  )}
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-4 right-4">
                    <div className={`${feature.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 backdrop-blur-sm border border-white/20`}>
                      <feature.icon className="h-7 w-7 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-7 relative z-10 bg-white">
                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed text-[15px] group-hover:text-gray-700 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
                
                {/* Bottom accent line with animation */}
                <div className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${feature.borderGradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}></div>
                
                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to reunite with your pet
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { step: "1", title: "Report Missing Pet", description: "Upload photos and details about your missing pet. Our AI will start matching immediately." },
              { step: "2", title: "Get Instant Alerts", description: "Receive notifications when potential matches are found within your alert radius." },
              { step: "3", title: "Verify & Reunite", description: "Securely verify ownership and arrange a safe reunion with your pet." },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-[#F4A261] to-[#E76F51] rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emotional Pet Photos Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Every Pet Deserves to Come Home
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These are just a few of the thousands of pets waiting to be reunited with their families
            </p>
          </div>
          
          {/* Pet Photo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { src: "/images/rescue-pets/antonio-zarza-L5lo42eYzCM-unsplash.jpg", alt: "Pet waiting for reunion" },
              { src: "/images/rescue-pets/pexels-aleson-padilha-945919991-33336298.jpg", alt: "Pet looking for home" },
              { src: "/images/rescue-pets/pexels-alinluna-4697570.jpg", alt: "Dog hoping to be found" },
              { src: "/images/rescue-pets/pexels-betusmusum-5519503.jpg", alt: "Pet searching for family" },
              { src: "/images/rescue-pets/pexels-daka-13350775.jpg", alt: "Happy reunion moment" },
              { src: "/images/rescue-pets/pexels-deepak-ramesha-294760-15432302.jpg", alt: "Pet in need of help" },
              { src: "/images/rescue-pets/pexels-gryziu-30556343.jpg", alt: "Dog searching for family" },
              { src: "/images/rescue-pets/pexels-hossamashoor-14913190.jpg", alt: "Pet waiting to be reunited" },
            ].map((pet, index) => (
              <div
                key={index}
                className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <Image
                  src={pet.src}
                  alt={pet.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <Heart className="h-5 w-5 text-white fill-white" />
                </div>
              </div>
            ))}
          </div>
          
          {/* Emotional Quote */}
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-[#F4A261]/10 via-[#E76F51]/10 to-[#2A9D8F]/10 rounded-2xl p-8 md:p-12 border border-gray-200">
              <Heart className="h-12 w-12 text-[#E76F51] mx-auto mb-6 fill-current" />
              <blockquote className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 italic">
                &quot;They&apos;re not just pets. They&apos;re family. And family always finds their way home.&quot;
              </blockquote>
              <p className="text-lg text-gray-600">— PawSama Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#F4A261] via-[#E76F51] to-[#2A9D8F] text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1920&h=1080&fit=crop&q=80"
            alt="Pet reunion"
            fill
            className="object-cover opacity-20"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F4A261]/95 via-[#E76F51]/95 to-[#2A9D8F]/95"></div>
        </div>
        
        <div className="absolute inset-0 opacity-10 z-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Your fur baby is waiting
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto">
            Join thousands of pet parents who found their missing pets. Start your search today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-[#E76F51] hover:bg-white/90 text-lg px-10 py-7 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
              <Link href="/register-petparent">
                Get Started Now
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-10 py-7 backdrop-blur-sm">
              <Link href="/report-missing">
                Report Missing Pet
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image
                  src="/logo.png"
                  alt="PawSama Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
                <span className="text-xl font-bold text-white">PawSama</span>
              </div>
              <p className="text-sm">
                Reuniting pets with their families across the Philippines, one match at a time.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/report-missing" className="hover:text-[#F4A261] transition-colors">Report Missing Pet</Link></li>
                <li><Link href="/found-pet" className="hover:text-[#F4A261] transition-colors">Found a Pet</Link></li>
                <li><Link href="/dashboard/pets" className="hover:text-[#F4A261] transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/login-phone" className="hover:text-[#F4A261] transition-colors">Sign In</Link></li>
                <li><Link href="/register-petparent" className="hover:text-[#F4A261] transition-colors">Create Account</Link></li>
                <li><a href="mailto:support@pawsama.ph" className="hover:text-[#F4A261] transition-colors">Contact Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li>Email: support@pawsama.ph</li>
                <li>Coverage: All 17 Regions</li>
                <li>24/7 Support Available</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} PawSama. All rights reserved. Made with ❤️ for pet parents across the Philippines.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
