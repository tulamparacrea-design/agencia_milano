"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"

const carouselImages = [
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-zdeNJSol3POhpBuouUbrjhNvMR7LUz.jpg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-Yr4MMLiFe2ERILAAl6v33BETD5Ih8Z.jpg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/29-poAeI3GxjbuZyOs5KqavLPGXXvlywx.jpg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/11-krae722ckhVB7RNAa8iRTiKAVqbm01.jpg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/28-cNjvJ45PaNhH4pE5QWxnV8zdHFPbTk.jpg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MARTIN-z3I2KhHw8o5oyfyUCL0y667kiW1ynf.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%284%29-ZrDJJXdlxetuqMj7KhDDyPhjTNpxq9.jpg",
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Carousel auto-rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  const navItems = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Galería", href: "#galeria" },
    { label: "Casting", href: "#casting" },
    { label: "Contacto", href: "#contacto" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top carousel strip - visible when not scrolled */}
      <div 
        className={`bg-black overflow-hidden transition-all duration-500 ${
          isScrolled ? "h-0 opacity-0" : "h-20 md:h-24 opacity-100"
        }`}
      >
        <div className="relative h-full w-full flex items-center justify-center overflow-hidden">
          {/* Infinite scrolling carousel */}
          <div 
            className="flex gap-2 md:gap-3 transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(${-currentImage * 72}px)`,
            }}
          >
            {[...carouselImages, ...carouselImages, ...carouselImages].map((img, index) => (
              <div
                key={index}
                className={`flex-shrink-0 w-14 h-16 md:w-16 md:h-20 relative rounded-md overflow-hidden transition-all duration-500 ${
                  index % carouselImages.length === currentImage 
                    ? "ring-2 ring-gold scale-110 z-10" 
                    : "opacity-60 scale-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`Model ${(index % carouselImages.length) + 1}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
            ))}
          </div>
          
          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black to-transparent z-10" />
        </div>
        
        {/* Gold line separator */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>

      {/* Main header bar */}
      <div
        className={`transition-all duration-500 ${
          isScrolled 
            ? "bg-black/95 backdrop-blur-md py-2" 
            : "bg-black/90 backdrop-blur-sm py-3 md:py-4"
        }`}
      >
        {/* Gold accent lines */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-80" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gold animate-lightning" />

        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo with lightning effect */}
          <Link href="#inicio" className="relative group">
            <div className="flex flex-col items-center animate-float relative">
              {/* Lightning glow effect */}
              <div className="absolute -inset-4 bg-gold/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300" />
              
              <span className="font-serif text-xl md:text-2xl lg:text-3xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold animate-shimmer relative z-10">
                MILANO
              </span>
              <span className="font-serif text-base md:text-lg lg:text-xl tracking-[0.3em] text-white relative z-10">
                TALENTO
              </span>
              <span className="text-[8px] md:text-[10px] tracking-[0.2em] text-gold/80 mt-0.5 relative z-10">
                AGENCIA INTERNACIONAL
              </span>
            </div>
            <div className="absolute -inset-2 bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-xs xl:text-sm tracking-widest text-white/80 hover:text-gold transition-colors duration-300 py-2 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-gold to-red group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-black/98 backdrop-blur-md border-t border-gold/20 transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white/80 hover:text-gold transition-colors py-3 tracking-widest text-sm border-b border-gold/20 flex items-center justify-between"
            >
              {item.label}
              <span className="text-gold/50">&#8594;</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
