import React from 'react'
import Image from 'next/image'
import { BookOpen, HelpCircle, MessageSquare, ShieldCheck } from 'lucide-react'

const ConseilsPage = () => {
  return (
    <div className="pt-32 pb-24 bg-background-warm">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main Content */}
          <div className="lg:w-2/3 space-y-12">
            <div>
              <h1 className="text-4xl lg:text-6xl font-heading font-black text-gray-900 mb-6">L&apos;Espace <span className="text-primary">Conseils</span> &amp; Nutrition</h1>
              <p className="text-xl text-gray-500 leading-relaxed">
                Parce que nourrir son enfant est un apprentissage quotidien, nous vous accompagnons avec l&apos;expertise des professionnels de santé.
              </p>
            </div>

            {/* Featured Article */}
            <div className="bg-white p-8 lg:p-12 rounded-[3rem] shadow-xl border border-gray-50 space-y-6">
              <div className="rounded-2xl overflow-hidden aspect-[16/9] relative mb-4">
                <Image src="/images/670541116_1364412295707837_5161767665669212194_n.jpg" alt="Bébé savourant sa bouillie Leelou au chocolat" fill className="object-cover" />
              </div>
              <div className="inline-block px-4 py-1 bg-blue-100 text-blue-600 text-[10px] font-black rounded-full uppercase tracking-widest">Dossier Spécial</div>
              <h2 className="text-3xl font-heading font-black text-gray-900">La diversification alimentaire : Guide des 6 mois</h2>
              <p className="text-gray-600 leading-relaxed">
                L&apos;Hôpital de District de Deido, partenaire de Leelou Baby Food, nous livre les secrets d&apos;une diversification réussie. Découvrez comment introduire les légumes locaux sans brusquer le système digestif de bébé.
              </p>
              <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">Lire la suite <BookOpen size={20} /></button>
            </div>

            {/* Q&A Section */}
            <div className="space-y-8">
              <h3 className="text-2xl font-heading font-bold text-gray-900 flex items-center gap-3">
                <HelpCircle className="text-secondary" /> Questions Fréquentes
              </h3>
              <div className="space-y-4">
                {[
                  "Mon bébé refuse de manger, que faire ?",
                  "Comment conserver les petits pots après ouverture ?",
                  "Puis-je mélanger les bouillies avec du lait maternel ?",
                  "Quels sont les bienfaits du sorgho pour bébé ?"
                ].map((q, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-primary transition-colors cursor-pointer group">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-800">{q}</span>
                      <span className="text-gray-300 group-hover:text-primary transition-colors">+</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 space-y-8">
            {/* Baby eating photo */}
            <div className="rounded-[2.5rem] overflow-hidden shadow-lg">
              <Image src="/images/672322777_1366959552119778_2206663572067158989_n.jpg" alt="Bébé nourri avec un petit pot Leelou Baby Food" width={600} height={800} className="w-full h-auto object-cover" />
            </div>

            {/* Experts Card */}
            <div className="bg-primary p-8 rounded-[2.5rem] text-white">
              <ShieldCheck size={48} className="mb-6 opacity-50" />
              <h3 className="text-2xl font-heading font-bold mb-4">Le Coin des Experts</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-8">
                Tous nos articles sont validés par des pédiatres et nutritionnistes partenaires pour vous garantir une information fiable.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl">
                   <div className="w-10 h-10 bg-white/20 rounded-full" />
                   <div>
                     <p className="font-bold text-sm">Dr. Fotso</p>
                     <p className="text-[10px] opacity-70">Pédiatre, Douala</p>
                   </div>
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div className="bg-secondary p-8 rounded-[2.5rem] text-white">
              <MessageSquare size={48} className="mb-6 opacity-50" />
              <h3 className="text-2xl font-heading font-bold mb-4">Besoin d&apos;aide ?</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-8">
                Une question sur l&apos;alimentation de votre enfant ? Discutez en direct avec nos conseillers.
              </p>
              <button className="w-full py-4 bg-white text-secondary rounded-2xl font-bold hover:bg-gray-100 transition-all">
                Contacter un conseiller
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConseilsPage
