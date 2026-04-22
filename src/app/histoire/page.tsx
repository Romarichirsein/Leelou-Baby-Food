import React from 'react'
import Image from 'next/image'
import { Award, Target, Users, Factory } from 'lucide-react'

const HistoirePage = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2 space-y-8">
            <h1 className="text-4xl lg:text-7xl font-heading font-black text-gray-900 leading-tight">
              Une passion née d&apos;un <span className="text-primary">amour de maman</span>.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              En 2019, Naomi Mbakam, ingénieure en génie électrique, est devenue maman. Face au manque d&apos;options locales, saines et naturelles pour sa fille Leelou, elle a décidé de créer ce qui n&apos;existait pas : le meilleur de la nutrition camerounaise en petits pots.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-black text-secondary">2020</p>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Année de création</p>
              </div>
              <div>
                <p className="text-4xl font-black text-primary">40k+</p>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Bébés nourris</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image 
                src="/images/656233971_1350527660429634_5262911303029767939_n.jpg" 
                alt="Visite de l'atelier Leelou Baby Food avec l'équipe" 
                width={800} 
                height={600} 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* Atelier Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 items-center">
          <div className="relative rounded-[3rem] overflow-hidden shadow-xl">
            <Image 
              src="/images/657356829_1350527603762973_1267691428630614087_n.jpg" 
              alt="Sortie de l'atelier de production Leelou Baby Food à Bepanda" 
              width={800} 
              height={1000} 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-black text-gray-900">L&apos;Atelier de Bepanda</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Notre unité de production est située à Bepanda, Douala. C&apos;est ici que nos &quot;tatas&quot; (cuisinières) préparent chaque jour des recettes fraîches avec des produits locaux. 
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Cuisson à la vapeur pour préserver les nutriments, mise en pot à chaud, puis pasteurisation et refroidissement rapide. Nous garantissons la conservation sans aucun produit chimique.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Nous ouvrons régulièrement les portes de notre atelier aux enfants et aux parents pour montrer en toute transparence comment nous préparons les repas de vos bébés.
            </p>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6"><Target size={32} /></div>
            <h3 className="text-2xl font-heading font-bold text-gray-900">Notre Mission</h3>
            <p className="text-gray-500 leading-relaxed">Simplifier la vie des parents tout en garantissant une croissance saine aux nourrissons grâce à une alimentation 100% naturelle.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-6"><Factory size={32} /></div>
            <h3 className="text-2xl font-heading font-bold text-gray-900">Sourcing Local</h3>
            <p className="text-gray-500 leading-relaxed">Légumes des Hauts-Plateaux de l&apos;Ouest, fruits du Littoral et du Sud. Collaboration avec Agrotech pour des matières premières certifiées.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6"><Users size={32} /></div>
            <h3 className="text-2xl font-heading font-bold text-gray-900">Impact Social</h3>
            <p className="text-gray-500 leading-relaxed">Nous soutenons les agriculteurs camerounais et créons des emplois locaux pour les femmes de notre communauté.</p>
          </div>
        </div>

        {/* Recognition */}
        <div className="bg-gray-50 rounded-[3rem] p-12 lg:p-20 text-center">
          <h2 className="text-3xl lg:text-5xl font-heading font-black text-gray-900 mb-12">Reconnaissance & Prix</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
              <Award size={48} className="text-secondary mb-6" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">Prix Pierre Castel 2024</h4>
              <p className="text-gray-500 text-sm italic">Récompensant l&apos;excellence en agrifood au Cameroun.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
              <Award size={48} className="text-primary mb-6" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">Trophée Sufawe 2025</h4>
              <p className="text-gray-500 text-sm italic">Distinction panafricaine pour l&apos;entreprenariat féminin exceptionnel.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HistoirePage
