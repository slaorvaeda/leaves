"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { useLayout } from "@/context/LayoutContext";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCartWishlist();
  const { isPremium } = useLayout();
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);

  const cartSubtotal = cart.reduce((acc, item) => {
    return acc + Number(item.product.price) * item.quantity;
  }, 0);

  // VIP discount auto-applied for Premium mode (15%)
  const autoVipDiscount = isPremium ? cartSubtotal * 0.15 : 0;
  const promoDiscount = cartSubtotal * (discountPercent / 100);
  const totalDiscount = autoVipDiscount + promoDiscount;
  
  const shippingCost = cartSubtotal > 999 || cartSubtotal === 0 ? 0 : 99;
  const cartTotal = cartSubtotal - totalDiscount + shippingCost;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "LEAVES10") {
      setDiscountPercent(10);
      alert("Promo code LEAVES10 applied! 10% discount added.");
    } else {
      alert("Invalid promo code. Try 'LEAVES10'!");
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setIsCheckoutSuccess(false);
    }, 4000);
  };

  return (
    <div className={`min-h-screen py-16 sm:py-24 transition-colors duration-500 relative ${
      isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
    }`}>
      {/* Checkout Success Modal Overlay */}
      {isCheckoutSuccess && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-6 animate-fade-in">
          <div className={`max-w-md w-full p-8 rounded-2xl border text-center flex flex-col items-center gap-6 animate-scale-up ${
            isPremium ? "bg-zinc-900 border-zinc-800" : "bg-[#FDFBF7] border-zinc-200"
          }`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-2 ${
              isPremium ? "bg-amber-400/10 text-amber-400" : "bg-teal-500/10 text-teal-600"
            }`}>
              ✓
            </div>
            <h3 className={`text-2xl font-bold tracking-tight ${isPremium ? "text-amber-400" : "text-zinc-900"}`}>
              Order Placed Successfully!
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Thank you for shopping with Colorier Leaves. Your organic treatment package will arrive in 2-4 business days.
            </p>
            <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden mt-2">
              <div className={`h-full animate-progress-bar ${
                isPremium ? "bg-amber-400" : "bg-teal-600"
              }`} />
            </div>
          </div>
        </div>
      )}

      <div className="w-full px-6 sm:px-12 lg:px-16 mx-auto">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-12">
          {isPremium ? "Your Premium Selection" : "Shopping Bag"}
        </h1>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-6 py-20">
            <span className="text-5xl">🛍️</span>
            <div className="text-center flex flex-col gap-1">
              <h2 className="text-xl font-medium">Your shopping bag is empty</h2>
              <p className="text-zinc-500 text-sm">Add items from our premium treatment lineup to get started.</p>
            </div>
            <Link
              href={isPremium ? "/premium" : "/"}
              className={`px-8 py-3 mt-4 border text-xs font-bold uppercase tracking-wider rounded-xs transition-all ${
                isPremium
                  ? "bg-amber-400 border-amber-400 text-zinc-950 hover:bg-amber-500"
                  : "bg-zinc-900 border-zinc-900 text-white hover:bg-zinc-800"
              }`}
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            
            {/* Left Items Column */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {cart.map((item) => (
                <div 
                  key={item.product.id}
                  className={`flex gap-6 p-4 rounded-sm border items-center justify-between ${
                    isPremium ? "bg-zinc-900/40 border-zinc-800" : "bg-[#fcfcfc] border-zinc-200"
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    {/* Item Thumbnail */}
                    <div className={`relative w-20 h-20 sm:w-24 sm:h-24 p-2 rounded-xs overflow-hidden flex-shrink-0 flex items-center justify-center ${
                      isPremium ? "bg-[#111]" : "bg-[#f4f4f4]"
                    }`}>
                      <Image 
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-contain"
                        sizes="100px"
                      />
                    </div>

                    {/* Item details */}
                    <div className="flex flex-col gap-1">
                      <Link href={isPremium ? `/premium/product/${item.product.id}` : `/product/${item.product.id}`}>
                        <h4 className={`text-sm sm:text-base font-semibold leading-snug hover:underline`}>
                          {item.product.name}
                        </h4>
                      </Link>
                      <span className="text-zinc-500 text-xs">{item.product.category}</span>
                      <span className="text-sm font-light mt-1">₹{item.product.price}</span>
                    </div>
                  </div>

                  {/* Quantity Actions & Delete Button */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
                    
                    {/* Qty controls */}
                    <div className={`flex items-center gap-4 border px-2.5 py-1.5 rounded-xs ${
                      isPremium ? "border-zinc-800 bg-[#09090b]" : "border-zinc-300 bg-white"
                    }`}>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="text-zinc-400 hover:text-zinc-200 cursor-pointer select-none text-sm"
                      >
                        −
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="text-zinc-400 hover:text-zinc-200 cursor-pointer select-none text-sm"
                      >
                        +
                      </button>
                    </div>

                    {/* Trash Button */}
                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      className={`p-2 rounded-full cursor-pointer hover:bg-red-500/10 text-zinc-500 hover:text-red-500 transition-colors`}
                      aria-label="Remove item"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>

                  </div>

                </div>
              ))}
            </div>

            {/* Right Summary Column */}
            <div className={`p-6 sm:p-8 rounded-sm border flex flex-col gap-6 ${
              isPremium ? "bg-zinc-900/20 border-zinc-800" : "bg-[#fdfdfd] border-zinc-200"
            }`}>
              <h3 className="text-lg font-semibold tracking-tight border-b pb-4 border-zinc-800/10 dark:border-zinc-800">
                Order Summary
              </h3>

              <div className="flex flex-col gap-3 text-xs sm:text-sm font-light">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Subtotal</span>
                  <span>₹{cartSubtotal.toFixed(2)}</span>
                </div>
                
                {isPremium && (
                  <div className="flex justify-between text-amber-400 font-medium">
                    <span>VIP Premium Discount (15%)</span>
                    <span>−₹{autoVipDiscount.toFixed(2)}</span>
                  </div>
                )}

                {discountPercent > 0 && (
                  <div className="flex justify-between text-teal-600 dark:text-emerald-400 font-medium">
                    <span>Promo Discount ({discountPercent}%)</span>
                    <span>−₹{promoDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-zinc-500">Standard Shipping</span>
                  <span>{shippingCost === 0 ? "Free" : `₹${shippingCost.toFixed(2)}`}</span>
                </div>

                <div className="border-t pt-4 mt-2 flex justify-between text-base font-semibold border-zinc-800/10 dark:border-zinc-800">
                  <span>Total</span>
                  <span className={isPremium ? "text-amber-400" : "text-zinc-900"}>
                    ₹{cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Promo Code Trigger */}
              <form onSubmit={handleApplyPromo} className="flex gap-2 mt-2">
                <input
                  type="text"
                  placeholder="Promo Code (LEAVES10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className={`flex-grow border text-xs px-3 py-2.5 rounded-xs outline-none transition-colors ${
                    isPremium 
                      ? "border-zinc-800 bg-[#09090b] text-white focus:border-amber-400/80" 
                      : "border-zinc-300 bg-white text-zinc-900 focus:border-[#1e5f5a]"
                  }`}
                />
                <button
                  type="submit"
                  className={`px-4 py-2 border text-[10px] font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
                    isPremium
                      ? "bg-zinc-800 border-zinc-800 text-zinc-100 hover:bg-zinc-700"
                      : "bg-white border-zinc-900 text-zinc-900 hover:bg-zinc-50"
                  }`}
                >
                  Apply
                </button>
              </form>

              {/* Checkout Trigger button */}
              <button
                onClick={handleCheckout}
                className={`w-full py-3.5 mt-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-xs active:scale-[0.98] cursor-pointer text-center ${
                  isPremium
                    ? "bg-amber-400 text-zinc-950 hover:bg-amber-500 shadow-[0_0_20px_rgba(251,191,36,0.2)]"
                    : "bg-zinc-900 text-white hover:bg-zinc-800"
                }`}
              >
                Proceed to Checkout
              </button>
            </div>

          </div>
        )}

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes progressBar {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .animate-scale-up {
          animation: scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-progress-bar {
          animation: progressBar 3.8s linear forwards;
        }
      `}} />
    </div>
  );
}
