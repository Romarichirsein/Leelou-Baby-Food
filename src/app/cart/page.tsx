'use client'

import React from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart()

  const handleWhatsAppCheckout = () => {
    const whatsappNumber = '237694342007'
    let message = `*Nouvelle Commande Leelou Baby Food*\n\n`
    
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.title} x${item.quantity} = ${(item.price * item.quantity).toLocaleString()} FCFA\n`
    })
    
    message += `\n*TOTAL: ${totalPrice.toLocaleString()} FCFA*\n\n`
    message += `_Veuillez confirmer ma commande. Je souhaite être contacté(e) pour la livraison._`
    
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank')
  }

  if (totalItems === 0) {
    return (
      <div className="pt-40 pb-24 min-h-screen flex flex-col items-center justify-center container mx-auto px-6 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-8">
          <ShoppingBag size={48} />
        </div>
        <h1 className="text-3xl font-heading font-black text-gray-900 mb-4">Votre panier est vide</h1>
        <p className="text-gray-500 mb-12 max-w-md">Il semble que vous n&apos;ayez pas encore ajouté de délicieux repas pour votre bébé.</p>
        <Link href="/boutique" className="px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-secondary transition-all">
          Découvrir nos produits
        </Link>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-24 bg-background-warm min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl lg:text-6xl font-heading font-black text-gray-900 mb-12">Mon <span className="text-primary">Panier</span></h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                  {item.image && <img src={item.image} alt={item.title} className="w-full h-full object-cover" />}
                </div>
                
                <div className="grow">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-primary font-black">{item.price.toLocaleString()} FCFA</p>
                </div>

                <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-white rounded-xl transition-colors"><Minus size={16} /></button>
                  <span className="font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-white rounded-xl transition-colors"><Plus size={16} /></button>
                </div>

                <button onClick={() => removeFromCart(item.id)} className="p-3 text-gray-400 hover:text-accent transition-colors"><Trash2 size={20} /></button>
              </div>
            ))}

            <button onClick={clearCart} className="text-sm font-bold text-gray-400 hover:text-accent transition-colors flex items-center gap-2">
              <Trash2 size={16} /> Vider le panier
            </button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 sticky top-32">
              <h2 className="text-2xl font-heading font-bold text-gray-900 mb-8">Récapitulatif</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500">
                  <span>Produits ({totalItems})</span>
                  <span>{totalPrice.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Livraison</span>
                  <span className="text-secondary font-bold">À confirmer</span>
                </div>
                <div className="h-px bg-gray-100 my-4" />
                <div className="flex justify-between text-xl font-black text-gray-900">
                  <span>Total</span>
                  <span className="text-primary">{totalPrice.toLocaleString()} FCFA</span>
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-5 bg-[#25D366] text-white rounded-2xl font-bold shadow-xl shadow-green-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                >
                  Commander via WhatsApp
                </button>
                <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest font-bold">Paiement via Orange Money ou MTN MoMo</p>
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-2xl flex items-start gap-3">
                <div className="text-blue-500 mt-1"><ArrowRight size={16} /></div>
                <p className="text-xs text-blue-800 leading-relaxed">
                  Votre commande sera envoyée directement à notre service client sur WhatsApp pour une prise en charge immédiate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage
