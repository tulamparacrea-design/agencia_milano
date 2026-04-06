"use client"

import Image from "next/image"
import Link from "next/link"
import { Instagram, Facebook, Youtube, Phone } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-black py-16 border-t border-gold/20">
      {/* Red accent top */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-red to-transparent" />

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* Logo */}
          <div className="text-center md:text-left">
            <Link href="#inicio" className="inline-block group">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%207.23.13%20AM-FfbpxxeQnqKbVRdFhEjWM8IKcojqRB.jpeg"
                alt="Milano Talento Logo"
                width={150}
                height={150}
                className="mx-auto md:mx-0 opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </Link>
          </div>

          {/* Contact */}
          <div className="text-center">
            <h3 className="font-serif text-lg text-gold mb-4">
              Contacto Directo
            </h3>
            <div className="space-y-2 text-white/60 text-sm">
              <p className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4 text-gold" />
                <span>Henry Lohse:</span>
                <a
                  href="https://wa.me/56982594046"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:text-gold-light transition-colors"
                >
                  +56 9 8259 4046
                </a>
              </p>
              <p className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4 text-gold" />
                <span>Martin Díaz:</span>
                <a
                  href="https://wa.me/56921921474"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:text-gold-light transition-colors"
                >
                  +56 9 2192 1474
                </a>
              </p>
            </div>
          </div>

          {/* Social */}
          <div className="text-center md:text-right">
            <h3 className="font-serif text-lg text-gold mb-4">Síguenos</h3>
            <div className="flex items-center justify-center md:justify-end gap-4">
              <a
                href="https://www.instagram.com/milanotalento"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-gold/30 text-gold hover:bg-gold hover:text-black transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/milanotalento"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-gold/30 text-gold hover:bg-gold hover:text-black transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@milanotalento"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-gold/30 text-gold hover:bg-gold hover:text-black transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/40 text-sm">
            © {currentYear} Milano Talento - Agencia Internacional. Todos los
            derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
