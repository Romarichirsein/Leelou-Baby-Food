import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-background-warm">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-l-full -mr-24 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-secondary/10 rounded-r-full -ml-24 blur-3xl" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100">
            <span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-xs font-bold text-gray-600 tracking-wider uppercase">Plus de 40 000 bébés nourris</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-heading font-black text-gray-900 leading-[1.1]">
            Nourrir bébé avec <span className="text-primary">amour</span> et <span className="text-secondary">fraîcheur</span>.
          </h1>

          <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
            Offrez à votre enfant le meilleur de la nature camerounaise. Des repas 100% naturels, sans additifs, cuisinés avec passion pour les 1 000 premiers jours.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/boutique" className="px-8 py-4 bg-primary text-white rounded-xl font-bold shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group">
              Découvrir la Boutique
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/abonnements" className="px-8 py-4 bg-white text-gray-800 border-2 border-gray-100 rounded-xl font-bold hover:border-secondary transition-all flex items-center justify-center">
              Voir les Abonnements
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 pt-4">
            <div className="flex items-center gap-2">
              <CheckCircle size={20} className="text-primary" />
              <span className="text-sm font-medium text-gray-700">100% Naturel</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} className="text-primary" />
              <span className="text-sm font-medium text-gray-700">Sans Additifs</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} className="text-primary" />
              <span className="text-sm font-medium text-gray-700">Made in Cameroon</span>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Main Hero Image - Baby eating Leelou porridge */}
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 bg-white p-3 border border-gray-100">
            <Image 
              src="/images/669397673_1362815255867541_3656585094497385301_n.jpg" 
              alt="Bébé savourant la bouillie Leelou Baby Food"
              width={600}
              height={750}
              className="rounded-2xl object-cover w-full aspect-[4/5]"
            />
          </div>

          {/* Floating Card 1 - Recipes count */}
          <div className="absolute -top-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-4 animate-float">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary font-bold text-xl">41</div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Recettes</p>
              <p className="text-sm font-bold text-gray-800">Saisonnières</p>
            </div>
          </div>

          {/* Floating Card 2 - Quality Badge */}
          <div className="absolute -bottom-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-4 animate-float [animation-delay:1.5s]">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
              <CheckCircle />
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Qualité</p>
              <p className="text-sm font-bold text-gray-800">Certifiée Bio</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
