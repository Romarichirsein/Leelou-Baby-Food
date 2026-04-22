'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import ProductCard from '@/components/ProductCard'
import { Search } from 'lucide-react'

const MOCK_PRODUCTS = [
  { id: '1', title: 'Bouillie Riz au Lait à la Banane', price: 2200, category: 'Bouillies', ageRange: '6-36 mois', image: '/images/657704315_1352217630260637_3322340334278387561_n.jpg' },
  { id: '2', title: 'Céréales Tropicales au Chocolat', price: 2200, category: 'Bouillies', ageRange: '6-36 mois', image: '/images/666774457_1361413856007681_8279868200149728986_n.jpg' },
  { id: '3', title: 'Semoule 3 Céréales au Lait', price: 2200, category: 'Bouillies', ageRange: '6-36 mois', image: '/images/668934824_1362919352523798_1754130667741165356_n.jpg' },
  { id: '4', title: 'Yaourt Mangue Vanille', price: 1200, category: 'Yaourts', ageRange: '6 mois+', image: '/images/668889882_1360617419420658_8250423630602652057_n.jpg' },
  { id: '5', title: 'Pack Mini Complet Mangues', price: 7000, category: 'Abonnements', ageRange: 'Tous âges', image: '/images/669760011_1366158102199923_9166453189052890044_n.jpg' },
  { id: '6', title: 'Gamme Complète Petits Pots & Yaourts', price: 6800, category: 'Petits Pots', ageRange: '6 mois+', image: '/images/667611580_1360617512753982_762348085015585730_n.jpg' },
  { id: '7', title: 'Bébé Gourmet - Petit Pot du Jour', price: 1500, category: 'Petits Pots', ageRange: '8 mois+', image: '/images/672322777_1366959552119778_2206663572067158989_n.jpg' },
  { id: '8', title: 'Bouillie Riz Noix de Coco', price: 2200, category: 'Bouillies', ageRange: '6-36 mois', image: '/images/670541116_1364412295707837_5161767665669212194_n.jpg' },
]

const CATEGORIES = ['Tous', 'Bouillies', 'Petits Pots', 'Yaourts', 'Abonnements']

const BoutiquePage = () => {
  const [activeCategory, setActiveCategory] = useState('Tous')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'Tous' || p.category === activeCategory
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          <div>
            <h1 className="text-4xl lg:text-6xl font-heading font-black text-gray-900 mb-4">Notre <span className="text-primary">E-Boutique</span></h1>
            <p className="text-gray-500">Choisissez le meilleur pour la croissance de votre enfant.</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Rechercher un produit..." 
              className="w-full pl-12 pr-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:border-primary outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex overflow-x-auto gap-4 mb-12 pb-4 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full font-bold whitespace-nowrap transition-all ${
                activeCategory === cat 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-gray-400 text-lg">Aucun produit ne correspond à votre recherche.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default BoutiquePage
