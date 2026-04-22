import React from 'react'
import Image from 'next/image'
import { Star } from 'lucide-react'

const testimonials = [
  {
    image: "/images/675448302_1366959555453111_2212038624574759351_n.jpg",
    summary: "\"Très satisfaite. Texture, goût, digestion : ma fille supporte et apprécie tout. C'est rare de trouver des produits bébé aussi qualitatifs et naturels. Vous pouvez compter sur moi comme cliente fidèle.\"",
    name: "Cliente fidèle",
    role: "Via WhatsApp",
  },
  {
    image: "/images/669061160_1362815099200890_4740079101502399706_n.jpg",
    summary: "\"Mon bébé a accepté et a aimé la bouillie 😍😍 j'ai été agréablement surprise. Elle est très bonne. Je vais tout simplement m'abonner 👌\"",
    name: "Maman ravie",
    role: "Via WhatsApp",
  },
  {
    image: "/images/668879228_1362815002534233_2595619595357368030_n.jpg",
    summary: "\"Ça se passe super bien, le bébé avait un problème de constipation, j'ai pris le lait à la noix de coco et cela a géré le problème. Vous faites du bon boulot ❣️\"",
    name: "Maman reconnaissante",
    role: "Via WhatsApp",
  },
  {
    image: "/images/671157417_1362815185867548_4668419112688031985_n.jpg",
    summary: "\"Pti trésor a été émerveillé par sa bouilli Lilou 🙏 un vrai délice 😋. J'ai essayé tout genre de bouillie ça ne passait pas, je crois que pti trésor a trouvé son compte.\"",
    name: "Parent conquis",
    role: "Via WhatsApp",
  },
  {
    image: "/images/671116252_1362815052534228_7717287428515191546_n.jpg",
    summary: "\"Depuis que j'ai débuté la diversification avec vos bouillie, ma princesse n'a jamais eu de problèmes de constipation. C'est une chef d'œuvre ✨✨✨\"",
    name: "Maman heureuse",
    role: "Via WhatsApp",
  },
  {
    image: "/images/670784745_1362815312534202_7316540466748874199_n.jpg",
    summary: "\"Vraiment très bonne. Ma sœur de 14 ans qui vit avec moi s'arrange toujours à garder le fond pour elle quand elle fait la bouillie de mon Fils. Chapeau, c'est une réussite 👍\"",
    name: "Famille comblée",
    role: "Via WhatsApp",
  },
]

const Testimonials = () => {
  return (
    <section className="py-24 bg-background-warm overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-secondary uppercase tracking-[0.2em] mb-4">Témoignages</h2>
          <h3 className="text-3xl lg:text-5xl font-heading font-black text-gray-900 leading-tight">
            Pourquoi les parents nous font confiance.
          </h3>
          <p className="text-gray-500 mt-4">De vrais messages de vrais parents, directement depuis WhatsApp.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 relative group hover:shadow-xl transition-all duration-500 overflow-hidden">
              {/* WhatsApp Screenshot */}
              <div className="relative w-full aspect-[4/5] overflow-hidden">
                <Image
                  src={t.image}
                  alt={`Témoignage ${t.name}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex gap-1 mb-2 text-secondary">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <h4 className="font-bold text-white text-lg">{t.name}</h4>
                  <p className="text-xs text-gray-300 font-medium">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional screenshot captures teaser */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {[
            "/images/668562115_1362815152534218_3506153365326279231_n.jpg",
            "/images/669542956_1362815179200882_853347181285522941_n.jpg",
            "/images/669502693_1362815079200892_8228150136433715459_n.jpg",
          ].map((src, i) => (
            <div key={i} className="w-20 h-32 rounded-xl overflow-hidden shadow-md opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-500 cursor-pointer relative">
              <Image src={src} alt="Témoignage client" fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
