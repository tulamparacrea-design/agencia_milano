"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-zdeNJSol3POhpBuouUbrjhNvMR7LUz.jpg",
    text: "Tu talento merece un escenario.",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%284%29-ZrDJJXdlxetuqMj7KhDDyPhjTNpxq9.jpg",
    text: "Formación profesional desde los 7 años.",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MARTIN-z3I2KhHw8o5oyfyUCL0y667kiW1ynf.jpeg",
    text: "Representación internacional.",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-Yr4MMLiFe2ERILAAl6v33BETD5Ih8Z.jpg",
    text: "Conectamos talentos con marcas.",
  },
]

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)
    return () => clearInterval(interval)
  }, [currentSlide])

  const nextSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setTimeout(() => setIsTransitioning(false), 600)
  }

  const prevSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setTimeout(() => setIsTransitioning(false), 600)
  }

  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden pt-28 md:pt-32 lg:pt-36">
      {/* Background slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={`Slide ${index + 1}`}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 min-h-[calc(100vh-7rem)] md:min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center text-center px-4 md:px-6 py-8">
        {/* Logo */}
        <div className="mb-6 md:mb-8 animate-fade-in-up">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%207.23.13%20AM-FfbpxxeQnqKbVRdFhEjWM8IKcojqRB.jpeg"
            alt="Milano Talento Logo"
            width={160}
            height={160}
            className="mx-auto md:w-[200px] md:h-[200px] animate-float"
          />
        </div>

        {/* Slide text */}
        <div className="overflow-hidden min-h-[60px] md:min-h-[80px] mb-6 md:mb-8 flex items-center justify-center">
          {slides.map((slide, index) => (
            <p
              key={index}
              className={`font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white tracking-wide transition-all duration-700 ${
                index === currentSlide
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-full absolute"
              }`}
            >
              {slide.text}
            </p>
          ))}
        </div>

        {/* Main description */}
        <p className="max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl text-white/80 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed animate-fade-in-up font-light tracking-wide px-2">
          Desde los 7 años (sin especificaciones en altura y medidas).
          Representamos modelos y talentos seleccionados, conectándolos con
          marcas, productoras y proyectos de alto nivel en la industria de la
          moda, la publicidad y el entretenimiento en Chile y el extranjero.
        </p>

        {/* CTA Button */}
        <a
          href="#casting"
          className="mt-8 md:mt-10 px-6 md:px-10 py-3 md:py-4 bg-red text-white font-medium tracking-widest text-xs md:text-sm border border-gold/50 hover:bg-red-dark hover:border-gold transition-all duration-300 animate-glow rounded"
        >
          INSCRÍBETE AHORA
        </a>

        {/* Slide indicators */}
        <div className="absolute bottom-6 md:bottom-10 flex gap-2 md:gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-gold w-6 md:w-8"
                  : "bg-white/40 hover:bg-white/60 w-2"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 md:left-4 lg:left-8 top-1/2 -translate-y-1/2 p-2 md:p-3 text-white/60 hover:text-gold transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 md:right-4 lg:right-8 top-1/2 -translate-y-1/2 p-2 md:p-3 text-white/60 hover:text-gold transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
        </button>
      </div>

      {/* Red line accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red to-transparent" />
      
      {/* Scroll indicator */}
      <div className="absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-subtle">
        <span className="text-white/40 text-[10px] md:text-xs tracking-widest">SCROLL</span>
        <div className="w-[1px] h-6 md:h-8 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  )
}
