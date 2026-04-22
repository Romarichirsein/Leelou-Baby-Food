'use client'

import React from 'react'
import { MessageCircle } from 'lucide-react'

const WhatsAppButton = () => {
  const whatsappNumber = '237694342007'
  const message = encodeURIComponent('Bonjour Leelou Baby Food, j\'aimerais avoir plus d\'informations sur vos produits.')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 animate-bounce cursor-pointer group"
      aria-label="Contacter sur WhatsApp"
    >
      <MessageCircle size={32} />
      <span className="absolute right-20 bg-white text-gray-800 px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md whitespace-nowrap border border-gray-100">
        Besoin d'aide ? Discutons !
      </span>
    </a>
  )
}

export default WhatsAppButton
