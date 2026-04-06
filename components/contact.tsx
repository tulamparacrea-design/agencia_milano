"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"

const teamMembers = [
  {
    name: "Henrry Lohse",
    role: "Director General",
    phone: "+56 9 8259 4046",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HENRRY-K9rAXPk90mGn6EK4kxf7nfVmGgLO1s.jpeg",
  },
  {
    name: "Martín Díaz",
    role: "Director de Modelos",
    phone: "+56 9 2192 1474",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MARTIN-z3I2KhHw8o5oyfyUCL0y667kiW1ynf.jpeg",
  },
]

export function Contact() {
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
      id="contacto"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.1)_0%,transparent_50%)]" />

      {/* Gold corners */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-gold/30" />
      <div className="absolute top-8 right-8 w-24 h-24 border-r-2 border-t-2 border-gold/30" />
      <div className="absolute bottom-8 left-8 w-24 h-24 border-l-2 border-b-2 border-gold/30" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-gold/30" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-medium px-4 py-2 border border-gold/30">
              Contacto
            </span>
            <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-gold" />
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            Nuestro{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold italic">
              Equipo
            </span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Contáctanos directamente con nuestros directores
          </p>
        </div>

        {/* Team Members with Photos */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="scroll-animate group"
              style={{ transitionDelay: `${index * 0.2}s` }}
            >
              <div 
                className="relative bg-gradient-to-br from-black/60 to-black/40 border border-gold/30 p-6 rounded-lg hover:border-gold transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold/20"
                style={{
                  animation: `float ${3 + index * 0.5}s ease-in-out infinite`,
                  animationDelay: `${index * 0.3}s`
                }}
              >
                {/* Photo */}
                <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gold/50 group-hover:border-gold transition-colors duration-300">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="font-serif text-2xl text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gold text-sm tracking-wider uppercase mb-4">
                    {member.role}
                  </p>

                  {/* Contact buttons */}
                  <div className="flex flex-col gap-3">
                    <a
                      href={`tel:${member.phone.replace(/\s/g, "")}`}
                      className="flex items-center justify-center gap-3 py-3 px-4 bg-white/5 border border-gold/30 text-white/80 hover:border-gold hover:text-gold transition-all duration-300 rounded"
                    >
                      <Phone className="w-4 h-4" />
                      <span className="text-sm tracking-wide">{member.phone}</span>
                    </a>
                    <a
                      href={`https://wa.me/${member.phone.replace(/\s/g, "").replace("+", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 py-3 px-4 bg-green-600/20 border border-green-500/50 text-green-400 hover:bg-green-600/30 hover:border-green-500 transition-all duration-300 rounded"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm tracking-wide">WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="scroll-animate relative">
            <div className="aspect-video lg:aspect-square overflow-hidden border-2 border-gold/30 rounded-lg shadow-2xl hover:shadow-gold/20 transition-all duration-500 hover:-translate-y-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.510744654587!2d-70.65234542424073!3d-33.44159389762962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c59d29e2d7a7%3A0x5c7b1c4a3e3b6e5e!2sBulnes%2080%2C%20Santiago%2C%20Regi%C3%B3n%20Metropolitana%2C%20Chile!5e0!3m2!1ses!2sus!4v1712172000000!5m2!1ses!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(80%) contrast(1.2)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Milano Talento"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-3 -left-3 w-full h-full border border-gold/20 -z-10 rounded-lg" />
          </div>

          {/* Contact Info */}
          <div className="scroll-animate" style={{ transitionDelay: "0.2s" }}>
            <div className="bg-gradient-to-br from-black/60 to-black/40 border border-gold/30 p-8 rounded-lg space-y-8">
              {/* Address */}
              <div className="flex gap-6 group">
                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center border border-gold/30 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300 rounded">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-white mb-2">
                    Dirección
                  </h3>
                  <p className="text-white/60">
                    Bulnes 80, piso 9
                    <br />
                    Santiago, Chile
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-6 group">
                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center border border-gold/30 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300 rounded">
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-white mb-2">Email</h3>
                  <a
                    href="mailto:contacto@milanotalento.cl"
                    className="text-gold hover:text-gold-light transition-colors"
                  >
                    contacto@milanotalento.cl
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-6 group">
                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center border border-gold/30 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300 rounded">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-white mb-2">
                    Horarios
                  </h3>
                  <p className="text-white/60">
                    Lunes a Viernes: 10:00 - 19:00
                    <br />
                    Sábados: 10:00 - 14:00
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-6 border-t border-gold/20">
                <p className="text-white/60 mb-6">
                  ¿Listo para dar el siguiente paso en tu carrera?
                </p>
                <a
                  href="#casting"
                  className="inline-block px-8 py-4 bg-gradient-to-r from-red to-red-dark text-white font-medium tracking-widest text-sm border border-gold/50 hover:from-red-dark hover:to-red transition-all duration-300 rounded shadow-lg shadow-red/20"
                >
                  INSCRÍBETE AHORA
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gold accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />
    </section>
  )
}
