"use client"

import { useState } from "react"
import { MessageCircle, X, UserPlus } from "lucide-react"

export function FloatingButtons() {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* WhatsApp Dropdown */}
      {isWhatsAppOpen && (
        <div className="animate-slide-in-right bg-white rounded-lg shadow-2xl p-4 mb-2 border border-gold/20">
          <div className="flex items-center justify-between mb-4">
            <span className="font-serif text-lg text-black">Contáctanos</span>
            <button
              onClick={() => setIsWhatsAppOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
          </div>
          <div className="space-y-3">
            <a
              href="https://wa.me/56982594046?text=Hola,%20me%20interesa%20saber%20más%20sobre%20Milano%20Talento"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
            >
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block font-medium text-gray-800 group-hover:text-green-700 transition-colors">
                  Henry Lohse
                </span>
                <span className="text-sm text-gray-500">+56 9 8259 4046</span>
              </div>
            </a>
            <a
              href="https://wa.me/56921921474?text=Hola,%20me%20interesa%20saber%20más%20sobre%20Milano%20Talento"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
            >
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block font-medium text-gray-800 group-hover:text-green-700 transition-colors">
                  Martin Díaz
                </span>
                <span className="text-sm text-gray-500">+56 9 2192 1474</span>
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Inscription Button */}
      <a
        href="#casting"
        className="group flex items-center justify-center w-14 h-14 bg-red text-white rounded-full shadow-lg hover:shadow-red/50 border-2 border-gold/50 transition-all duration-300 hover:scale-110 animate-glow"
        aria-label="Inscribirme"
      >
        <UserPlus className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </a>

      {/* WhatsApp Button */}
      <button
        onClick={() => setIsWhatsAppOpen(!isWhatsAppOpen)}
        className={`group flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:shadow-green-500/50 border-2 border-gold/50 transition-all duration-300 hover:scale-110 animate-bounce-subtle ${
          isWhatsAppOpen ? "rotate-90" : ""
        }`}
        aria-label="WhatsApp"
      >
        {isWhatsAppOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
        )}
      </button>
    </div>
  )
}
