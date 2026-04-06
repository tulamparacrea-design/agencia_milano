"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const galleryImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-zdeNJSol3POhpBuouUbrjhNvMR7LUz.jpg",
    alt: "Desfile de moda",
    category: "Pasarela",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-Yr4MMLiFe2ERILAAl6v33BETD5Ih8Z.jpg",
    alt: "Modelo vestido azul",
    category: "Editorial",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MARTIN-z3I2KhHw8o5oyfyUCL0y667kiW1ynf.jpeg",
    alt: "Martin - Chile Fashion Week",
    category: "Fashion Week",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/29-poAeI3GxjbuZyOs5KqavLPGXXvlywx.jpg",
    alt: "Modelo pasarela",
    category: "Pasarela",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/11-krae722ckhVB7RNAa8iRTiKAVqbm01.jpg",
    alt: "Modelo vestido rojo",
    category: "Editorial",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/28-cNjvJ45PaNhH4pE5QWxnV8zdHFPbTk.jpg",
    alt: "Modelo artístico",
    category: "Arte",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%282%29%20%281%29-73l1ANuPY4czwDxM60Vry1lQTKO9JY.jpg",
    alt: "Modelos casuales",
    category: "Comercial",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MIIS%20ESCOLAR%201%20ER%20LUGAR%20%281%29-zmT3x1sFPJztGrLrbZxX1hwBEehMlR.jpg",
    alt: "Miss Escolar",
    category: "Concursos",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%284%29-ZrDJJXdlxetuqMj7KhDDyPhjTNpxq9.jpg",
    alt: "Grupo de modelos",
    category: "Comercial",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-YdGq17fCvPaSSoUpukQ8h1qz7D28QZ.png",
    alt: "Martin Fashion Week Chile",
    category: "Fashion Week",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/academia%20italiana-6YyijtHrgX0OBRKvj21Vhq462LDxXZ.jpeg",
    alt: "Premio Academia Italiana",
    category: "Premios",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DIEGO%20-QuhBtnmbzlXdOjBqRISXrHLiA23f5R.jpg",
    alt: "Premios Sanremo",
    category: "Premios",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FER_5859.JPG-QakXdvA1TpE4lPAQfBuXOPzUFVWBXI.jpeg",
    alt: "Entrega de premios",
    category: "Eventos",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/12.JPG-4iDIQfxCT0zPYZ9bmEq1O5iDD0IvUw.jpeg",
    alt: "Premio Milano Models",
    category: "Premios",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HENRRY-K9rAXPk90mGn6EK4kxf7nfVmGgLO1s.jpeg",
    alt: "Director Henrry Lohse",
    category: "Dirección",
  },
]

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [visibleImages, setVisibleImages] = useState(9)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".scroll-animate")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [visibleImages])

  const openLightbox = (index: number) => setSelectedImage(index)
  const closeLightbox = () => setSelectedImage(null)
  const nextImage = () =>
    setSelectedImage((prev) =>
      prev !== null ? (prev + 1) % galleryImages.length : null
    )
  const prevImage = () =>
    setSelectedImage((prev) =>
      prev !== null
        ? (prev - 1 + galleryImages.length) % galleryImages.length
        : null
    )

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowRight") nextImage()
      if (e.key === "ArrowLeft") prevImage()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedImage])

  const loadMore = () => {
    setVisibleImages((prev) => Math.min(prev + 6, galleryImages.length))
  }

  return (
    <section
      id="galeria"
      ref={sectionRef}
      className="relative py-16 md:py-24 lg:py-32 bg-gradient-to-b from-white via-gray-50 to-white"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red to-transparent" />
      <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-gold to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-32 bg-gradient-to-b from-gold to-transparent" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 scroll-animate">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-8 md:w-12 bg-gold" />
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">
              Galería
            </span>
            <div className="h-[1px] w-8 md:w-12 bg-gold" />
          </div>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-black mb-4 md:mb-6">
            Nuestros <span className="text-gold italic">Talentos</span>
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base px-4">
            Una selección de nuestros modelos y talentos destacados en pasarelas,
            editoriales y campañas publicitarias.
          </p>
        </div>

        {/* Gallery grid - responsive */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-6">
          {galleryImages.slice(0, visibleImages).map((image, index) => (
            <div
              key={index}
              className="scroll-animate group relative aspect-[3/4] overflow-hidden cursor-pointer rounded-lg shadow-lg hover:shadow-2xl hover:shadow-gold/30 transition-all duration-500 hover:-translate-y-2 md:hover:-translate-y-4 hover:z-10"
              style={{ 
                transitionDelay: `${(index % 6) * 0.05}s`,
                animation: `float ${3 + (index % 3) * 0.5}s ease-in-out infinite`,
                animationDelay: `${index * 0.15}s`
              }}
              onClick={() => openLightbox(index)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 50vw, 33vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Floating border effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold transition-all duration-300 rounded-lg" />
              
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              
              {/* Category tag */}
              <div className="absolute bottom-2 md:bottom-4 left-2 md:left-4 right-2 md:right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block bg-red px-2 md:px-4 py-1 md:py-2 text-white text-[10px] md:text-xs tracking-wider uppercase rounded shadow-lg">
                  {image.category}
                </span>
              </div>
              
              {/* View icon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gold/90 flex items-center justify-center">
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load more button */}
        {visibleImages < galleryImages.length && (
          <div className="text-center mt-8 md:mt-12 scroll-animate">
            <button
              onClick={loadMore}
              className="group relative inline-flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 bg-black text-white text-sm tracking-widest hover:bg-gold hover:text-black transition-all duration-300 rounded-full overflow-hidden"
            >
              <span className="relative z-10">VER MÁS TALENTOS</span>
              <svg className="w-4 h-4 relative z-10 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-gold to-gold-light translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </div>
        )}

        {/* Animated marquee of categories */}
        <div className="mt-12 md:mt-16 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {["PASARELA", "EDITORIAL", "COMERCIAL", "FASHION WEEK", "PREMIOS", "EVENTOS", "ARTE", "CONCURSOS"].map((cat, i) => (
              <span key={i} className="mx-4 md:mx-8 text-xl md:text-2xl lg:text-3xl font-serif text-gold/20 tracking-widest">
                {cat} •
              </span>
            ))}
            {["PASARELA", "EDITORIAL", "COMERCIAL", "FASHION WEEK", "PREMIOS", "EVENTOS", "ARTE", "CONCURSOS"].map((cat, i) => (
              <span key={`dup-${i}`} className="mx-4 md:mx-8 text-xl md:text-2xl lg:text-3xl font-serif text-gold/20 tracking-widest">
                {cat} •
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/98 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white/60 hover:text-white transition-colors z-50"
            aria-label="Close"
          >
            <X size={28} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              prevImage()
            }}
            className="absolute left-2 md:left-8 text-white/60 hover:text-gold transition-colors z-50"
            aria-label="Previous"
          >
            <ChevronLeft size={36} className="md:w-12 md:h-12" />
          </button>

          <div
            className="relative w-full max-w-5xl h-[70vh] md:h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              fill
              className="object-contain"
              sizes="100vw"
            />
            
            {/* Image info */}
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white font-serif text-lg md:text-xl">{galleryImages[selectedImage].alt}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-gold text-black text-xs tracking-wider rounded">
                {galleryImages[selectedImage].category}
              </span>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation()
              nextImage()
            }}
            className="absolute right-2 md:right-8 text-white/60 hover:text-gold transition-colors z-50"
            aria-label="Next"
          >
            <ChevronRight size={36} className="md:w-12 md:h-12" />
          </button>

          {/* Image counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-xs md:text-sm tracking-widest">
            {selectedImage + 1} / {galleryImages.length}
          </div>
          
          {/* Thumbnails */}
          <div className="absolute bottom-12 md:bottom-16 left-1/2 -translate-x-1/2 flex gap-1 md:gap-2 max-w-[90vw] overflow-x-auto pb-2">
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImage(idx)
                }}
                className={`flex-shrink-0 w-10 h-12 md:w-12 md:h-16 relative rounded overflow-hidden transition-all duration-300 ${
                  selectedImage === idx ? "ring-2 ring-gold scale-110" : "opacity-50 hover:opacity-100"
                }`}
              >
                <Image src={img.src} alt="" fill className="object-cover" sizes="48px" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
