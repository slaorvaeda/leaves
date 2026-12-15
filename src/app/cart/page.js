"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { useLayout } from "@/context/LayoutContext";
import { useAuth } from "@/context/AuthContext";
import api from "@/utils/api";
import { STORE_ID } from "@/utils/catalog";
import { FEATURES } from "@/config/features";
import FeatureDisabled from "@/components/ui/FeatureDisabled";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, sessionToken } = useCartWishlist();
  const { isPremium } = useLayout();
  const { customer } = useAuth();

  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  const [shippingForm, setShippingForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod",
    notes: "",
  });

  useEffect(() => {
    if (customer) {
      const defAddr = Array.isArray(customer.addresses)
        ? customer.addresses.find((a) => a.isDefault) || customer.addresses[0]
        : null;
      setShippingForm((prev) => ({
        ...prev,
        customerName: prev.customerName || customer.name || "",
        customerEmail: prev.customerEmail || customer.email || "",
        customerPhone: prev.customerPhone || customer.phone || defAddr?.phone || "",
        address: prev.address || defAddr?.street || "",
        city: prev.city || defAddr?.city || "",
        state: prev.state || defAddr?.state || "",
        pincode: prev.pincode || defAddr?.postalCode || "",
      }));
    }
  }, [customer]);

  const cartSubtotal = cart.reduce((acc, item) => {
    return acc + Number(item.product.price) * item.quantity;
  }, 0);

  const autoVipDiscount = isPremium ? cartSubtotal * 0.15 : 0;
  const promoDiscount = cartSubtotal * (discountPercent / 100);
  const totalDiscount = autoVipDiscount + promoDiscount;

  const shippingCost = cartSubtotal > 999 || cartSubtotal === 0 ? 0 : 99;
  const cartTotal = Math.max(0, cartSubtotal - totalDiscount + shippingCost);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "LEAVES10") {
      setDiscountPercent(10);
      alert("Promo code LEAVES10 applied! 10% discount added.");
    } else {
      alert("Invalid promo code. Try 'LEAVES10'!");
    }
  };

  const handleOpenCheckout = () => {
    if (cart.length === 0) return;
    setOrderError("");
    setShowCheckoutModal(true);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setOrderError("");

    if (!shippingForm.customerName.trim() || !shippingForm.customerPhone.trim() || !shippingForm.address.trim() || !shippingForm.pincode.trim()) {
      setOrderError("Please fill in your name, phone, street address, and pincode.");
      return;
    }

    try {
      setSubmittingOrder(true);
      const promoNotes = [
        isPremium ? "VIP 15% Premium Mode" : "",
        discountPercent > 0 ? `Promo ${promoCode.toUpperCase()} (${discountPercent}%)` : "",
        shippingForm.notes.trim(),
      ]
        .filter(Boolean)
        .join(" | ");

      const payload = {
        storeId: STORE_ID,
        sessionToken: sessionToken || undefined,
        customerName: shippingForm.customerName.trim(),
        customerEmail: shippingForm.customerEmail.trim() || "customer@colorierleaves.com",
        customerPhone: shippingForm.customerPhone.trim(),
        shippingAddress: {
          address: shippingForm.address.trim(),
          city: shippingForm.city.trim(),
          state: shippingForm.state.trim(),
          pincode: shippingForm.pincode.trim(),
        },
        billingAddress: {
          address: shippingForm.address.trim(),
          city: shippingForm.city.trim(),
          state: shippingForm.state.trim(),
          pincode: shippingForm.pincode.trim(),
        },
        items: cart.map((item) => ({
          productId: Number(item.product.id),
          variantId: item.variantId || null,
          quantity: Number(item.quantity) || 1,
        })),
        paymentMethod: shippingForm.paymentMethod,
        notes: promoNotes,
      };

      const res = await api.post("/orders", payload);
      if (res && res.success) {
        setPlacedOrder(res.data);
        setShowCheckoutModal(false);
        await clearCart();
      } else {
        setOrderError(res?.message || "Failed to place order. Please try again.");
      }
    } catch (err) {
      console.error("Order placement failed:", err);
      setOrderError(err.data?.message || err.message || "Could not place order. Please check your details.");
    } finally {
      setSubmittingOrder(false);
    }
  };

  if (!FEATURES.cart) {
    return (
      <FeatureDisabled
        title="Online Checkout Coming Soon"
        description="Shopping bag and direct checkout are temporarily disabled while we prepare our storefront."
        isPremium={isPremium}
      />
    );
  }

  return (
    <div className={`min-h-screen py-16 sm:py-24 transition-colors duration-500 relative ${
      isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
    }`}>
      {/* Order Placed Confirmation Modal */}
      {placedOrder && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-6 animate-fade-in">
          <div className={`max-w-md w-full p-8 rounded-2xl border text-center flex flex-col items-center gap-5 animate-scale-up ${
            isPremium ? "bg-zinc-900 border-zinc-800 text-white" : "bg-[#FDFBF7] border-zinc-200 text-zinc-900"
          }`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
              isPremium ? "bg-amber-400/10 text-amber-400" : "bg-teal-500/10 text-teal-600"
            }`}>
              ✓
            </div>
            <h3 className={`text-2xl font-bold tracking-tight ${isPremium ? "text-amber-400" : "text-zinc-900"}`}>
              Order Placed Successfully!
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Thank you, <strong className={isPremium ? "text-white" : "text-zinc-900"}>{placedOrder.customerName}</strong>. Order{" "}
              <strong className={isPremium ? "text-amber-400" : "text-teal-700"}>#{placedOrder.id}</strong> has been confirmed.
            </p>
            <div className={`w-full rounded-xl p-4 text-left text-xs space-y-2 border ${
              isPremium ? "bg-zinc-950 border-zinc-800" : "bg-white border-zinc-200"
            }`}>
              <div className="flex justify-between">
                <span className="text-zinc-500">Order ID</span>
                <span className="font-bold">#{placedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Payment</span>
                <span className="font-bold uppercase">{placedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Total Amount</span>
                <span className={`font-bold ${isPremium ? "text-amber-400" : "text-teal-700"}`}>
                  ₹{Number(placedOrder.totalAmount || cartTotal).toFixed(2)}
                </span>
              </div>
            </div>
            <div className="flex gap-3 w-full pt-2">
              <Link
                href="/account/orders"
                className={`flex-1 py-3 border text-xs font-bold uppercase tracking-wider rounded-xs transition-all text-center ${
                  isPremium
                    ? "border-zinc-700 text-zinc-200 hover:bg-zinc-800"
                    : "border-zinc-300 text-zinc-800 hover:bg-zinc-100"
                }`}
              >
                View Orders
              </Link>
              <button
                type="button"
                onClick={() => setPlacedOrder(null)}
                className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                  isPremium
                    ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
                    : "bg-zinc-900 text-white hover:bg-zinc-800"
                }`}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shipping & Checkout Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className={`max-w-lg w-full rounded-2xl border p-6 sm:p-8 shadow-2xl my-8 ${
            isPremium ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-zinc-200 text-zinc-900"
          }`}>
            <div className="flex items-center justify-between border-b pb-4 mb-5 border-zinc-800/15 dark:border-zinc-800">
              <div>
                <h3 className="text-lg font-bold tracking-tight">Shipping & Checkout</h3>
                <p className="text-xs text-zinc-500 mt-0.5">Complete your delivery details to place your order.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCheckoutModal(false)}
                className="text-zinc-400 hover:text-zinc-200 p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {orderError && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-medium">
                {orderError}
              </div>
            )}

            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={shippingForm.customerName}
                    onChange={(e) => setShippingForm({ ...shippingForm, customerName: e.target.value })}
                    placeholder="Priya Sharma"
                    className={`w-full border text-xs px-3 py-2.5 rounded-xs outline-none ${
                      isPremium ? "bg-zinc-950 border-zinc-800 text-white focus:border-amber-400" : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-[#1e5f5a]"
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={shippingForm.customerPhone}
                    onChange={(e) => setShippingForm({ ...shippingForm, customerPhone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className={`w-full border text-xs px-3 py-2.5 rounded-xs outline-none ${
                      isPremium ? "bg-zinc-950 border-zinc-800 text-white focus:border-amber-400" : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-[#1e5f5a]"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Email Address</label>
                <input
                  type="email"
                  value={shippingForm.customerEmail}
                  onChange={(e) => setShippingForm({ ...shippingForm, customerEmail: e.target.value })}
                  placeholder="you@example.com"
                  className={`w-full border text-xs px-3 py-2.5 rounded-xs outline-none ${
                    isPremium ? "bg-zinc-950 border-zinc-800 text-white focus:border-amber-400" : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-[#1e5f5a]"
                  }`}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Street Address *</label>
                <textarea
                  rows={2}
                  required
                  value={shippingForm.address}
                  onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                  placeholder="House / Flat No., Street, Landmark"
                  className={`w-full border text-xs px-3 py-2.5 rounded-xs outline-none resize-none ${
                    isPremium ? "bg-zinc-950 border-zinc-800 text-white focus:border-amber-400" : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-[#1e5f5a]"
                  }`}
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">City</label>
                  <input
                    type="text"
                    value={shippingForm.city}
                    onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                    placeholder="Mumbai"
                    className={`w-full border text-xs px-3 py-2.5 rounded-xs outline-none ${
                      isPremium ? "bg-zinc-950 border-zinc-800 text-white focus:border-amber-400" : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-[#1e5f5a]"
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">State</label>
                  <input
                    type="text"
                    value={shippingForm.state}
                    onChange={(e) => setShippingForm({ ...shippingForm, state: e.target.value })}
                    placeholder="Maharashtra"
                    className={`w-full border text-xs px-3 py-2.5 rounded-xs outline-none ${
                      isPremium ? "bg-zinc-950 border-zinc-800 text-white focus:border-amber-400" : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-[#1e5f5a]"
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Pincode *</label>
                  <input
                    type="text"
                    required
                    value={shippingForm.pincode}
                    onChange={(e) => setShippingForm({ ...shippingForm, pincode: e.target.value })}
                    placeholder="400001"
                    className={`w-full border text-xs px-3 py-2.5 rounded-xs outline-none ${
                      isPremium ? "bg-zinc-950 border-zinc-800 text-white focus:border-amber-400" : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-[#1e5f5a]"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setShippingForm({ ...shippingForm, paymentMethod: "cod" })}
                    className={`py-2.5 px-3 border text-xs font-bold rounded-xs cursor-pointer transition-all ${
                      shippingForm.paymentMethod === "cod"
                        ? isPremium ? "border-amber-400 bg-amber-400/10 text-amber-400" : "border-[#1e5f5a] bg-[#1e5f5a]/10 text-[#1e5f5a]"
                        : isPremium ? "border-zinc-800 text-zinc-400" : "border-zinc-200 text-zinc-600"
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setShippingForm({ ...shippingForm, paymentMethod: "upi" })}
                    className={`py-2.5 px-3 border text-xs font-bold rounded-xs cursor-pointer transition-all ${
                      shippingForm.paymentMethod === "upi"
                        ? isPremium ? "border-amber-400 bg-amber-400/10 text-amber-400" : "border-[#1e5f5a] bg-[#1e5f5a]/10 text-[#1e5f5a]"
                        : isPremium ? "border-zinc-800 text-zinc-400" : "border-zinc-200 text-zinc-600"
                    }`}
                  >
                    UPI / Online
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-800/15 dark:border-zinc-800 flex items-center justify-between text-xs">
                <span className="text-zinc-500">Payable Subtotal</span>
                <span className={`text-base font-bold ${isPremium ? "text-amber-400" : "text-zinc-900"}`}>
                  ₹{cartTotal.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                disabled={submittingOrder}
                className={`w-full py-3.5 text-xs font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer disabled:opacity-60 ${
                  isPremium
                    ? "bg-amber-400 text-zinc-950 hover:bg-amber-500"
                    : "bg-zinc-900 text-white hover:bg-zinc-800"
                }`}
              >
                {submittingOrder ? "Placing Order..." : "Confirm & Place Order"}
              </button>
            </form>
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
                  key={`${item.product.id}-${item.variantId || "base"}`}
                  className={`flex gap-6 p-4 rounded-sm border items-center justify-between ${
                    isPremium ? "bg-zinc-900/40 border-zinc-800" : "bg-white border-zinc-200"
                  }`}
                >
                  <div className="flex gap-4 sm:gap-6 items-center flex-grow">
                    <Link
                      href={`${isPremium ? "/premium" : ""}/product/${item.product.id}`}
                      className={`relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xs overflow-hidden flex items-center justify-center p-2 ${
                        isPremium ? "bg-zinc-900 border border-zinc-800" : "bg-[#f4f4f4]"
                      }`}
                    >
                      <Image
                        src={item.product.image || "/prod_ceramide.png"}
                        alt={item.product.name}
                        fill
                        className="object-contain p-2"
                        sizes="100px"
                      />
                    </Link>

                    <div className="flex flex-col gap-1">
                      <span className={`text-[10px] uppercase tracking-wider font-semibold ${
                        isPremium ? "text-amber-400" : "text-teal-600"
                      }`}>
                        {item.product.category || "Botanical Care"}
                      </span>
                      <Link href={`${isPremium ? "/premium" : ""}/product/${item.product.id}`}>
                        <h3 className="text-sm sm:text-base font-medium leading-tight hover:underline">
                          {item.product.name}
                        </h3>
                      </Link>
                      <span className="text-xs sm:text-sm font-light text-zinc-400">
                        ₹{Number(item.product.price).toFixed(2)} each
                      </span>
                    </div>
                  </div>

                  {/* Quantity and Remove controls */}
                  <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4">
                    <div className={`flex items-center border px-2 py-1 rounded-xs ${
                      isPremium ? "border-zinc-800 bg-zinc-950" : "border-zinc-300 bg-white"
                    }`}>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.variantId)}
                        className="text-sm px-2 text-zinc-400 hover:text-zinc-200 cursor-pointer select-none"
                      >
                        −
                      </button>
                      <span className="text-xs font-bold px-2">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.variantId)}
                        className="text-sm px-2 text-zinc-400 hover:text-zinc-200 cursor-pointer select-none"
                      >
                        +
                      </button>
                    </div>

                    <span className="text-sm sm:text-base font-semibold min-w-[70px] text-right">
                      ₹{(Number(item.product.price) * item.quantity).toFixed(2)}
                    </span>

                    <button
                      onClick={() => removeFromCart(item.product.id, item.variantId)}
                      className="text-zinc-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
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

              <button
                onClick={handleOpenCheckout}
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
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-scale-up {
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </div>
  );
}
