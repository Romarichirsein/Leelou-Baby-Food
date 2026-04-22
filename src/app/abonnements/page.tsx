import React from 'react'
import Image from 'next/image'
import { Calendar, Truck, Heart } from 'lucide-react'

const AbonnementsPage = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h1 className="text-4xl lg:text-7xl font-heading font-black text-gray-900 mb-8">Libérez votre <span className="text-primary">esprit</span>, nous nourrissons <span className="text-secondary">bébé</span>.</h1>
          <p className="text-xl text-gray-500">Nos formules d&apos;abonnement sont conçues pour simplifier la vie des parents tout en garantissant des repas frais à votre trésor chaque jour.</p>
        </div>

        {/* Official Packs Image */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl border-4 border-gray-100">
            <Image 
              src="/images/672418299_1366959562119777_1543013061705741710_n.jpg" 
              alt="Tous les packs et formules d'abonnement Leelou Baby Food" 
              width={1200} 
              height={1600} 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          {/* Pack Midi */}
          <div className="bg-background-warm p-8 rounded-[2.5rem] border-2 border-transparent hover:border-primary transition-all relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-xl font-black text-gray-900 mb-1">Pack Midi</h3>
              <p className="text-gray-500 text-sm mb-6">7 pots de déjeuners 130ml</p>
              <div className="text-4xl font-black text-primary mb-6">6 800 <small className="text-base font-normal">FCFA</small></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-700 font-medium text-sm"><Heart size={16} className="text-primary" /> 7 Petits Pots Frais</li>
                <li className="flex items-center gap-3 text-gray-700 font-medium text-sm"><Heart size={16} className="text-primary" /> Recettes Variées</li>
                <li className="flex items-center gap-3 text-gray-700 font-medium text-sm"><Heart size={16} className="text-primary" /> Livraison le Lundi</li>
              </ul>
              <button className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-secondary transition-all text-sm">S&apos;abonner</button>
            </div>
          </div>

          {/* Pack Découverte */}
          <div className="bg-gray-900 p-8 rounded-[2.5rem] border-2 border-transparent hover:border-secondary transition-all relative overflow-hidden group">
            <div className="absolute top-4 right-4 px-3 py-1 bg-secondary text-white text-[9px] font-black rounded-full uppercase tracking-widest">Populaire</div>
            <div className="relative z-10">
              <h3 className="text-xl font-black text-white mb-1">Pack Découverte</h3>
              <p className="text-gray-400 text-sm mb-6">3 déjeuners + 4 compotes + 3 dîners + 1 bouillie</p>
              <div className="text-4xl font-black text-secondary mb-6">12 000 <small className="text-base font-normal text-gray-400">FCFA</small></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-300 font-medium text-sm"><Heart size={16} className="text-secondary" /> 11 Repas Complets</li>
                <li className="flex items-center gap-3 text-gray-300 font-medium text-sm"><Heart size={16} className="text-secondary" /> 1 Bouillie 400g</li>
                <li className="flex items-center gap-3 text-gray-300 font-medium text-sm"><Heart size={16} className="text-secondary" /> Livraison incluse</li>
              </ul>
              <button className="w-full py-4 bg-secondary text-white rounded-2xl font-bold shadow-lg shadow-secondary/20 hover:bg-white hover:text-secondary transition-all text-sm">S&apos;abonner</button>
            </div>
          </div>

          {/* Pack Semaine */}
          <div className="bg-background-warm p-8 rounded-[2.5rem] border-2 border-transparent hover:border-primary transition-all relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-xl font-black text-gray-900 mb-1">Pack Semaine</h3>
              <p className="text-gray-500 text-sm mb-6">5 déjeuners + 5 compotes + 1 bouillie 400g</p>
              <div className="text-4xl font-black text-primary mb-6">19 000 <small className="text-base font-normal">FCFA</small></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-700 font-medium text-sm"><Heart size={16} className="text-primary" /> Pots 240ml</li>
                <li className="flex items-center gap-3 text-gray-700 font-medium text-sm"><Heart size={16} className="text-primary" /> 1 Bouillie 400g</li>
                <li className="flex items-center gap-3 text-gray-700 font-medium text-sm"><Heart size={16} className="text-primary" /> Livraison programmée</li>
              </ul>
              <button className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-secondary transition-all text-sm">S&apos;abonner</button>
            </div>
          </div>
        </div>

        {/* Product Showcase */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden aspect-square relative shadow-md">
            <Image src="/images/667611580_1360617512753982_762348085015585730_n.jpg" alt="Gamme produits Leelou" fill className="object-cover hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-square relative shadow-md">
            <Image src="/images/668889882_1360617419420658_8250423630602652057_n.jpg" alt="Yaourts Leelou" fill className="object-cover hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-square relative shadow-md">
            <Image src="/images/669760011_1366158102199923_9166453189052890044_n.jpg" alt="Pack Mini Complet Mangues" fill className="object-cover hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-square relative shadow-md">
            <Image src="/images/657704315_1352217630260637_3322340334278387561_n.jpg" alt="Bouillies céréales Leelou" fill className="object-cover hover:scale-110 transition-transform duration-700" />
          </div>
        </div>

        {/* How it works */}
        <div className="mt-16">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-black text-gray-900">Comment ça marche ?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-primary font-black text-2xl mx-auto shadow-sm">1</div>
              <h4 className="font-bold text-gray-900">Choisissez votre Pack</h4>
              <p className="text-gray-500 text-sm">Sélectionnez la formule qui convient le mieux à vos besoins et au budget de la famille.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-primary font-black text-2xl mx-auto shadow-sm">2</div>
              <h4 className="font-bold text-gray-900">Livraison Programmée</h4>
              <p className="text-gray-500 text-sm">Nous vous livrons chaque lundi à domicile ou au bureau à Douala et Yaoundé.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-primary font-black text-2xl mx-auto shadow-sm">3</div>
              <h4 className="font-bold text-gray-900">Bébé se régale</h4>
              <p className="text-gray-500 text-sm">Réchauffez au bain-marie et servez avec amour. Des repas frais et sains sans stress.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AbonnementsPage
