"use client"

import { useEffect, useRef } from "react"
import { Users, Camera, Sparkles, Handshake } from "lucide-react"

const services = [
  {
    icon: Users,
    title: "Representación de Modelos",
    description:
      "Gestión profesional de modelos para campañas, editoriales, desfiles y proyectos audiovisuales.",
  },
  {
    icon: Camera,
    title: "Casting para Marcas y Productoras",
    description:
      "Seleccionamos el talento ideal para campañas publicitarias, contenido digital y eventos.",
  },
  {
    icon: Sparkles,
    title: "Producciones y Eventos de Moda",
    description:
      "Participación en desfiles, activaciones de marca y experiencias vinculadas a la industria.",
  },
  {
    icon: Handshake,
    title: "Colaboraciones con Marcas",
    description:
      "Conectamos talentos con marcas para campañas, contenido y proyectos comerciales.",
  },
]

export function Services() {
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
      id="servicios"
      ref={sectionRef}
      className="relative py-16 md:py-24 lg:py-32 bg-black"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(212,175,55,0.1) 10px,
            rgba(212,175,55,0.1) 20px
          )`
        }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16 scroll-animate">
          <div className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-6">
            <div className="h-[1px] w-8 md:w-12 bg-gold" />
            <span className="text-gold uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs font-medium">
              Nuestros Servicios
            </span>
            <div className="h-[1px] w-8 md:w-12 bg-gold" />
          </div>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white mb-4 md:mb-6">
            Lo Que <span className="text-gold italic">Hacemos</span>
          </h2>

          <p className="max-w-3xl mx-auto text-white/70 leading-relaxed text-sm md:text-base px-2">
            En Agencia Milano Talento representamos y gestionamos talentos para
            proyectos en la industria de la moda, la publicidad y el
            entretenimiento, trabajando junto a marcas, productoras y agencias
            creativas.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="scroll-animate group relative bg-secondary/50 p-5 md:p-8 border border-gold/20 hover:border-gold/50 transition-all duration-500 hover:-translate-y-2 md:hover:-translate-y-4 hover:shadow-2xl hover:shadow-gold/20 rounded-lg"
              style={{ 
                transitionDelay: `${index * 0.1}s`,
                animation: `float ${3 + (index % 2) * 0.5}s ease-in-out infinite`,
                animationDelay: `${index * 0.2}s`
              }}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />

              {/* Icon */}
              <div className="relative mb-4 md:mb-6">
                <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center border border-gold/30 group-hover:border-red transition-colors duration-300 rounded">
                  <service.icon className="w-6 h-6 md:w-8 md:h-8 text-gold group-hover:text-red transition-colors duration-300" />
                </div>
              </div>

              {/* Content */}
              <h3 className="relative font-serif text-lg md:text-xl text-white mb-2 md:mb-4 group-hover:text-gold transition-colors duration-300">
                {service.title}
              </h3>

              <p className="relative text-white/60 text-xs md:text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          ))}
        </div>

        {/* Red line accent */}
        <div className="mt-16 flex justify-center">
          <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-red to-transparent" />
        </div>
      </div>
    </section>
  )
}
