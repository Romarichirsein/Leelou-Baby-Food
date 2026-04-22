import React from 'react'
import { MapPin, Globe, Building } from 'lucide-react'

const stores = [
  { name: "Carrefour Market", locations: "Douala & Yaoundé", category: "Grandes Surfaces" },
  { name: "Santa Lucia", locations: "Douala & Yaoundé", category: "Grandes Surfaces" },
  { name: "Mahima", locations: "Douala & Yaoundé", category: "Grandes Surfaces" },
  { name: "SPAR", locations: "Douala", category: "Grandes Surfaces" },
  { name: "Pharmacies Partenaires", locations: "Réseau National", category: "Pharmacie" },
]

const relayPoints = [
  { city: "Paris", country: "France", info: "Points de relais en Île-de-France" },
  { city: "Libreville", country: "Gabon", info: "Distribution via partenaires locaux" },
]

const DistributionPage = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl lg:text-7xl font-heading font-black text-gray-900 mb-6">Où nous <span className="text-primary">trouver</span> ?</h1>
          <p className="text-xl text-gray-500">Près de chez vous ou à l'autre bout du monde, Leelou Baby Food est accessible partout.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          {/* Main List */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl font-heading font-bold text-gray-900 flex items-center gap-3">
               <Building className="text-primary" /> Points de Vente Physiques
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stores.map((store, idx) => (
                <div key={idx} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-4 hover:bg-primary/5 transition-colors group">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{store.name}</h4>
                    <p className="text-xs text-gray-500">{store.locations}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="h-[400px] bg-gray-100 rounded-[3rem] border border-gray-200 flex flex-col items-center justify-center text-gray-400 p-8 text-center space-y-4">
               <Globe size={48} className="opacity-20" />
               <div>
                 <p className="font-bold text-gray-600">Carte Interactive</p>
                 <p className="text-sm">Découvrez les points de vente sur la carte de Douala et Yaoundé.</p>
               </div>
            </div>
          </div>

          {/* Diaspora & Support */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-gray-900 text-white p-8 rounded-[3rem] space-y-8">
              <h2 className="text-2xl font-heading font-bold flex items-center gap-3">
                <Globe className="text-secondary" /> Section Diaspora
              </h2>
              <div className="space-y-6">
                {relayPoints.map((relay, idx) => (
                  <div key={idx} className="p-6 bg-white/5 rounded-2xl border border-white/10">
                    <h4 className="font-bold text-secondary text-lg">{relay.city}</h4>
                    <p className="text-xs text-gray-400 mb-1">{relay.country}</p>
                    <p className="text-sm text-gray-300">{relay.info}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 leading-relaxed italic">
                Vous souhaitez devenir distributeur à l'international ? Contactez notre service export.
              </p>
            </div>

            <div className="bg-secondary p-8 rounded-[3rem] text-white space-y-4">
              <h3 className="text-xl font-heading font-bold">Siège Social</h3>
              <p className="text-sm opacity-80 leading-relaxed">
                Bepanda, Douala<br />
                Face Camtel Bepanda,<br />
                à 50 m de l'hôtel Le Capitol
              </p>
              <div className="pt-4">
                <button className="w-full py-4 bg-white text-secondary rounded-2xl font-bold hover:bg-gray-100 transition-all">
                  Y aller avec Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DistributionPage
