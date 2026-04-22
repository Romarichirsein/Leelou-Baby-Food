import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Globe, Camera, Send, Play, MapPin, Phone, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Info */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/images/logo.png" alt="Leelou Baby Food" width={140} height={50} className="h-10 w-auto brightness-0 invert" />
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Nourrir bébé avec amour. Une alimentation 100% naturelle, saine et locale pour les 1000 premiers jours de votre enfant. Made in Cameroon.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Globe size={16} /></a>
            <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Camera size={16} /></a>
            <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Send size={16} /></a>
            <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Play size={16} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-6">Liens Rapides</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><Link href="/boutique" className="hover:text-secondary transition-colors">Notre Boutique</Link></li>
            <li><Link href="/abonnements" className="hover:text-secondary transition-colors">Formules d'Abonnement</Link></li>
            <li><Link href="/histoire" className="hover:text-secondary transition-colors">Notre Histoire</Link></li>
            <li><Link href="/conseils" className="hover:text-secondary transition-colors">Espace Conseils</Link></li>
            <li><Link href="/distribution" className="hover:text-secondary transition-colors">Points de Vente</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-6">Nos Produits</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><Link href="/boutique?cat=bouillies" className="hover:text-secondary transition-colors">Bouillies & Céréales</Link></li>
            <li><Link href="/boutique?cat=petits-pots" className="hover:text-secondary transition-colors">Petits Pots Salés</Link></li>
            <li><Link href="/boutique?cat=compotes" className="hover:text-secondary transition-colors">Compotes Sucrées</Link></li>
            <li><Link href="/boutique?cat=yaourts" className="hover:text-secondary transition-colors">Yaourts Artisanaux</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-6">Contactez-nous</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-secondary shrink-0" />
              <span>Bepanda, Douala (Face Camtel Bepanda, à 50 m de l'hôtel Le Capitol)</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-secondary shrink-0" />
              <span>+237 6 94 34 20 07</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-secondary shrink-0" />
              <span>contact@leeloubabyfood.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
        <p>© {new Date().getFullYear()} Leelou Baby Food. Tous droits réservés. Développé avec amour au Cameroun.</p>
      </div>
    </footer>
  )
}

export default Footer
