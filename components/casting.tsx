"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Send, CheckCircle, Sparkles } from "lucide-react"

const talentImages = [
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-YdGq17fCvPaSSoUpukQ8h1qz7D28QZ.png",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%282%29%20%281%29-73l1ANuPY4czwDxM60Vry1lQTKO9JY.jpg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MIIS%20ESCOLAR%201%20ER%20LUGAR%20%281%29-zmT3x1sFPJztGrLrbZxX1hwBEehMlR.jpg",
]

export function Casting() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [currentTalent, setCurrentTalent] = useState(0)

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

  // Carousel rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTalent((prev) => (prev + 1) % talentImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <section
      id="casting"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      {/* Fashion Magazine Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gold/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gold/10 to-transparent" />
      </div>

      {/* Decorative Gold Corners - Elite Style */}
      <div className="absolute top-8 left-8 w-32 h-32 border-l-2 border-t-2 border-gold/50" />
      <div className="absolute top-8 right-8 w-32 h-32 border-r-2 border-t-2 border-gold/50" />
      <div className="absolute bottom-8 left-8 w-32 h-32 border-l-2 border-b-2 border-gold/50" />
      <div className="absolute bottom-8 right-8 w-32 h-32 border-r-2 border-b-2 border-gold/50" />

      {/* Floating Logo with Lightning Effect */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 animate-float z-20">
        <div className="relative">
          <div className="absolute -inset-8 bg-gold/30 blur-2xl animate-pulse rounded-full" />
          <div className="absolute -inset-4 bg-gold/20 blur-xl animate-lightning rounded-full" />
          <div className="relative bg-black/80 backdrop-blur-sm px-8 py-4 border-2 border-gold">
            <div className="flex flex-col items-center">
              <Sparkles className="w-6 h-6 text-gold mb-2 animate-pulse" />
              <span className="font-serif text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold">
                CASTING
              </span>
              <span className="text-[10px] tracking-[0.3em] text-gold/80 mt-1">
                MILANO TALENTO
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 pt-24">
        {/* Elite Magazine Header */}
        <div className="text-center mb-16 scroll-animate">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-medium px-4 py-2 border border-gold/30">
              Elite Talent
            </span>
            <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-gold" />
          </div>

          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-4 leading-tight">
            Únete a la{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold italic">
              Élite
            </span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            No es solo modelar. Buscamos talento real.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Carousel of Talents */}
          <div className="scroll-animate relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-2xl shadow-gold/20">
              {talentImages.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-1000 ${
                    currentTalent === index
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-110"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Talento ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
              
              {/* Gold border animation */}
              <div className="absolute inset-0 border-2 border-gold/50 rounded-lg animate-pulse" />
              
              {/* Fashion tag */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block bg-red px-4 py-2 text-white text-sm tracking-wider uppercase shadow-lg">
                  Fashion Week
                </span>
              </div>
            </div>
            
            {/* Carousel indicators */}
            <div className="flex justify-center gap-3 mt-6">
              {talentImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTalent(index)}
                  className={`h-1 transition-all duration-300 ${
                    currentTalent === index
                      ? "w-8 bg-gold"
                      : "w-4 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold/30 -z-10 rounded-lg" />
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-red/20 -z-10 rounded-lg" />
          </div>

          {/* Form - Elite Style */}
          <div className="scroll-animate" style={{ transitionDelay: "0.2s" }}>
            <div className="bg-gradient-to-br from-black/80 to-black/40 backdrop-blur-sm border border-gold/30 p-8 md:p-10 rounded-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[2px] w-8 bg-gold" />
                <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">
                  Inscripción
                </span>
              </div>

              <h3 className="font-serif text-3xl md:text-4xl text-white mb-4 leading-tight">
                Postula{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light italic">
                  Ahora
                </span>
              </h3>

              <p className="text-white/60 mb-8 leading-relaxed">
                Completa el formulario para postular a nuestro próximo casting.
              </p>

              {isSubmitted ? (
                <div className="bg-gradient-to-br from-green-900/30 to-green-800/20 border border-green-500/30 rounded-lg p-8 text-center">
                  <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h3 className="font-serif text-2xl text-green-300 mb-2">
                    ¡Inscripción Recibida!
                  </h3>
                  <p className="text-green-400/80">
                    Nos pondremos en contacto contigo pronto.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gold/80 mb-2 tracking-wide">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-gold/30 focus:border-gold focus:outline-none transition-colors text-white placeholder:text-white/30 rounded"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gold/80 mb-2 tracking-wide">
                        Edad *
                      </label>
                      <input
                        type="number"
                        required
                        min="7"
                        className="w-full px-4 py-3 bg-white/5 border border-gold/30 focus:border-gold focus:outline-none transition-colors text-white placeholder:text-white/30 rounded"
                        placeholder="Tu edad"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gold/80 mb-2 tracking-wide">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-gold/30 focus:border-gold focus:outline-none transition-colors text-white placeholder:text-white/30 rounded"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gold/80 mb-2 tracking-wide">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-gold/30 focus:border-gold focus:outline-none transition-colors text-white placeholder:text-white/30 rounded"
                      placeholder="+56 9 1234 5678"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gold/80 mb-2 tracking-wide">
                      Cuéntanos sobre ti
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-white/5 border border-gold/30 focus:border-gold focus:outline-none transition-colors resize-none text-white placeholder:text-white/30 rounded"
                      placeholder="Tu experiencia, motivación, etc."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-gradient-to-r from-red to-red-dark text-white font-medium tracking-widest text-sm border border-gold/50 hover:from-red-dark hover:to-red transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 group rounded shadow-lg shadow-red/20"
                  >
                    {isLoading ? (
                      <span className="animate-pulse">Enviando...</span>
                    ) : (
                      <>
                        INSCRIBIRME
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Gold accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />
    </section>
  )
}
