import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Testimonials from "@/components/home/Testimonials";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      
      {/* Categories / Best Sellers Teaser */}
      <section className="py-24 bg-background-warm">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Nos Incontournables</h2>
              <h3 className="text-3xl lg:text-5xl font-heading font-black text-gray-900 leading-tight">
                Les petits plats préférés de nos bébés gourmets.
              </h3>
            </div>
            <Link href="/boutique" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all underline decoration-secondary decoration-2 underline-offset-8">
              Voir tout le catalogue <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Category 1: Bouillies */}
            <div className="group relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
              <Image 
                src="/images/668934824_1362919352523798_1754130667741165356_n.jpg" 
                alt="Gamme de bouillies Leelou Baby Food" 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full transform group-hover:-translate-y-2 transition-transform duration-500">
                <span className="inline-block px-3 py-1 bg-secondary text-white text-[10px] font-bold rounded-full mb-3 uppercase tracking-wider">Petit Déjeuner</span>
                <h4 className="text-2xl font-heading font-bold text-white mb-2">Bouillies & Céréales</h4>
                <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity">Enrichies au soja et déjà lactées pour un réveil plein d'énergie.</p>
                <Link href="/boutique?cat=Bouillies" className="inline-flex items-center gap-2 text-white font-bold text-sm">
                  Découvrir <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Category 2: Petits Pots */}
            <div className="group relative h-[400px] rounded-3xl overflow-hidden shadow-xl md:translate-y-8">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
              <Image 
                src="/images/667611580_1360617512753982_762348085015585730_n.jpg" 
                alt="Gamme de petits pots et yaourts Leelou Baby Food" 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full transform group-hover:-translate-y-2 transition-transform duration-500">
                <span className="inline-block px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full mb-3 uppercase tracking-wider">Déjeuner & Dîner</span>
                <h4 className="text-2xl font-heading font-bold text-white mb-2">Petits Pots Salés</h4>
                <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity">Légumes frais et protéines locales cuits à la vapeur.</p>
                <Link href="/boutique?cat=Petits Pots" className="inline-flex items-center gap-2 text-white font-bold text-sm">
                  Découvrir <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Category 3: Yaourts & Compotes */}
            <div className="group relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
              <Image 
                src="/images/668889882_1360617419420658_8250423630602652057_n.jpg" 
                alt="Yaourts artisanaux Leelou Baby Food" 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full transform group-hover:-translate-y-2 transition-transform duration-500">
                <span className="inline-block px-3 py-1 bg-accent text-white text-[10px] font-bold rounded-full mb-3 uppercase tracking-wider">Goûter & Dessert</span>
                <h4 className="text-2xl font-heading font-bold text-white mb-2">Yaourts & Compotes</h4>
                <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity">La douceur des fruits tropicaux pour le bonheur de bébé.</p>
                <Link href="/boutique?cat=Compotes" className="inline-flex items-center gap-2 text-white font-bold text-sm">
                  Découvrir <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Mompreneur Teaser Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="bg-primary rounded-[3rem] p-8 lg:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[100px]" />
            </div>

            <div className="lg:w-1/2 relative z-10 text-white space-y-8 text-center lg:text-left">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em]">L&apos;Histoire d&apos;un Amour</h2>
              <h3 className="text-4xl lg:text-6xl font-heading font-black leading-tight">
                Une maman, une ingénieure, une mission.
              </h3>
              <p className="text-white/80 text-lg leading-relaxed">
                &quot;J&apos;ai créé Leelou Baby Food parce que je ne trouvais pas de produits sains et locaux pour ma fille Leelou. Aujourd&apos;hui, nous nourrissons des milliers de bébés avec la même exigence.&quot; — <span className="font-bold text-secondary italic">Naomi Mbakam, Fondatrice</span>
              </p>
              <Link href="/histoire" className="inline-flex px-10 py-5 bg-white text-primary rounded-2xl font-bold hover:bg-secondary hover:text-white transition-all shadow-xl">
                Lire notre Histoire
              </Link>
            </div>

            <div className="lg:w-1/2 relative">
               <div className="w-full aspect-square rounded-[3rem] overflow-hidden border-4 border-white/20">
                  <Image 
                    src="/images/656233971_1350527660429634_5262911303029767939_n.jpg" 
                    alt="L'équipe Leelou Baby Food dans l'atelier de Bepanda" 
                    fill 
                    className="object-cover" 
                  />
               </div>
               {/* Label Trust Signal */}
               <div className="absolute top-6 right-6 rotate-12 bg-white p-5 rounded-2xl shadow-2xl flex flex-col items-center z-10">
                  <span className="text-3xl mb-2">🇨🇲</span>
                  <span className="text-primary font-black text-xs uppercase tracking-widest text-center">Pure Passion<br/>Camerounaise</span>
               </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
