import React from 'react'
import { Leaf, ShieldCheck, Heart, Truck } from 'lucide-react'

const features = [
  {
    icon: Leaf,
    title: "100% Naturel",
    description: "Zéro additifs, zéro conservateurs, zéro sucre ou sel ajouté. Juste le goût authentique des produits de notre terroir.",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: ShieldCheck,
    title: "Expertise Médicale",
    description: "Recettes élaborées en collaboration avec des pédiatres et nutritionnistes pour garantir le meilleur développement de bébé.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: Heart,
    title: "Cuisiné avec Amour",
    description: "Chaque pot est préparé avec soin par nos 'tatas' dans notre atelier de Bepanda, comme si c'était pour nos propres enfants.",
    color: "bg-red-100 text-red-600"
  },
  {
    icon: Truck,
    title: "Livraison à Domicile",
    description: "Nous livrons vos packs hebdomadaires ou mensuels directement chez vous à Douala et Yaoundé pour vous simplifier la vie.",
    color: "bg-orange-100 text-orange-600"
  }
]

const Features = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-secondary uppercase tracking-[0.2em] mb-4">Pourquoi nous choisir ?</h2>
          <h3 className="text-3xl lg:text-5xl font-heading font-black text-gray-900 leading-tight">
            Le meilleur pour les 1 000 premiers jours de votre trésor.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-8 rounded-3xl border border-gray-100 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon size={28} />
              </div>
              <h4 className="text-xl font-heading font-bold text-gray-900 mb-4">{feature.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
