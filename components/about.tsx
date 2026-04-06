"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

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
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      {/* Gold decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-gold/30" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-gold/30" />

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="scroll-animate relative group animate-float">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-2xl hover:shadow-gold/30 transition-all duration-500 hover:-translate-y-2">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HENRRY-K9rAXPk90mGn6EK4kxf7nfVmGgLO1s.jpeg"
                alt="Director Milano Talento"
                fill
                className="object-cover transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold/40 -z-10 rounded-lg" />
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-red/30 -z-10 rounded-lg" />
          </div>

          {/* Content */}
          <div className="scroll-animate" style={{ transitionDelay: "0.2s" }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-gold" />
              <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">
                Quiénes Somos
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-black mb-8 leading-tight">
              Creando{" "}
              <span className="text-gold-gradient italic">Estrellas</span>
              <br />
              Desde 1998
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Milano Talento es una agencia internacional con más de 25 años de
              experiencia formando y representando talentos en la industria de
              la moda, la publicidad y el entretenimiento.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Nuestra misión es descubrir, desarrollar y proyectar el potencial
              de cada persona, brindando formación profesional de alto nivel y
              conectándolos con las mejores oportunidades en Chile y el
              extranjero.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <span className="block font-serif text-4xl text-gold">25+</span>
                <span className="text-sm text-gray-500 tracking-wider">
                  Años
                </span>
              </div>
              <div className="text-center">
                <span className="block font-serif text-4xl text-gold">
                  1000+
                </span>
                <span className="text-sm text-gray-500 tracking-wider">
                  Talentos
                </span>
              </div>
              <div className="text-center">
                <span className="block font-serif text-4xl text-gold">50+</span>
                <span className="text-sm text-gray-500 tracking-wider">
                  Premios
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Awards section */}
        <div className="mt-24 scroll-animate" style={{ transitionDelay: "0.3s" }}>
          <div className="text-center mb-12">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">
              Reconocimientos Internacionales
            </span>
            <h3 className="font-serif text-3xl md:text-4xl text-black mt-4">
              Excelencia Reconocida
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/academia%20italiana-6YyijtHrgX0OBRKvj21Vhq462LDxXZ.jpeg",
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DIEGO%20-QuhBtnmbzlXdOjBqRISXrHLiA23f5R.jpg",
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FER_5859.JPG-QakXdvA1TpE4lPAQfBuXOPzUFVWBXI.jpeg",
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/12.JPG-4iDIQfxCT0zPYZ9bmEq1O5iDD0IvUw.jpeg",
            ].map((src, index) => (
              <div
                key={index}
                className="relative aspect-square overflow-hidden group rounded-lg shadow-lg hover:shadow-2xl hover:shadow-gold/20 transition-all duration-500 hover:-translate-y-3"
                style={{
                  animation: `float ${3 + (index % 2) * 0.5}s ease-in-out infinite`,
                  animationDelay: `${index * 0.3}s`
                }}
              >
                <Image
                  src={src}
                  alt={`Premio ${index + 1}`}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold transition-colors duration-300 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Red accent line */}
      <div className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-red to-transparent" />
    </section>
  )
}
