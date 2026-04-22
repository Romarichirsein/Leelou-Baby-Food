'use client'

import React from 'react'
import Image from 'next/image'
import { Plus, Info } from 'lucide-react'
import { useCart } from '@/context/CartContext'

interface ProductCardProps {
  product: {
    id: string
    title: string
    price: number
    image?: string
    category?: string
    ageRange?: string
  }
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart()

  return (
    <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 group">
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {product.image ? (
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 italic text-xs">
            Pas d'image
          </div>
        )}
        
        {product.ageRange && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">{product.ageRange}</span>
          </div>
        )}
      </div>

      <div className="p-6 space-y-4">
        <div>
          <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-1">{product.category || 'Nouveauté'}</p>
          <h4 className="text-xl font-heading font-bold text-gray-900 group-hover:text-primary transition-colors">{product.title}</h4>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-black text-gray-900">{product.price.toLocaleString()} <small className="text-xs font-normal">FCFA</small></span>
          
          <button 
            onClick={() => addToCart({ ...product, quantity: 1 })}
            className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center hover:bg-secondary transition-all shadow-lg shadow-primary/20 hover:rotate-90"
          >
            <Plus size={24} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
