"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { AccountPageSkeleton, AccountOrdersSkeleton } from "@/components/ui/Skeletons";
import { useLayout } from "@/context/LayoutContext";
import { FEATURES } from "@/config/features";
import FeatureDisabled from "@/components/ui/FeatureDisabled";

export default function AccountView({ defaultTab = "profile" }) {
  const { isPremium } = useLayout();
  const {
    customer,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    fetchOrders,
    addAddress,
    deleteAddress,
  } = useAuth();

  const [authTab, setAuthTab] = useState("login");
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [regForm, setRegForm] = useState({ name: "", email: "", phone: "", password: "" });

  const [profileForm, setProfileForm] = useState({ name: "", phone: "", skinType: "" });
  const [profileStatus, setProfileStatus] = useState("");

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  const [addrForm, setAddrForm] = useState({
    name: "",
    phone: "",
    tag: "Home",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    isDefault: true,
  });

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  useEffect(() => {
    if (customer) {
      setProfileForm({
        name: customer.name || "",
        phone: customer.phone || "",
        skinType: customer.skinType || "Combination",
      });
    }
  }, [customer]);

  useEffect(() => {
    if (isAuthenticated && activeTab === "orders") {
      setOrdersLoading(true);
      fetchOrders()
        .then((data) => setOrders(Array.isArray(data) ? data : []))
        .finally(() => setOrdersLoading(false));
    }
  }, [isAuthenticated, activeTab, fetchOrders]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setSubmitting(true);
    const res = await login(loginEmail, loginPassword);
    setSubmitting(false);
    if (!res.success) setAuthError(res.message);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setAuthError("");
    setSubmitting(true);
    const res = await register(regForm);
    setSubmitting(false);
    if (!res.success) setAuthError(res.message);
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileStatus("Saving...");
    const res = await updateProfile(profileForm);
    setProfileStatus(res.success ? "Profile updated successfully!" : res.message);
    setTimeout(() => setProfileStatus(""), 3000);
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    const res = await addAddress(addrForm);
    if (res.success) {
      setAddrForm({
        name: "",
        phone: "",
        tag: "Home",
        street: "",
        city: "",
        state: "",
        postalCode: "",
        country: "India",
        isDefault: false,
      });
    }
  };

  const inputClass = `w-full border text-xs px-3.5 py-2.5 rounded-xs outline-none transition-colors ${
    isPremium
      ? "bg-zinc-950 border-zinc-800 text-white focus:border-amber-400"
      : "bg-white border-zinc-300 text-zinc-900 focus:border-[#1e5f5a]"
  }`;

  if (!FEATURES.profile) {
    return (
      <FeatureDisabled
        title="Customer Accounts Coming Soon"
        description="Profile login and order tracking are temporarily disabled while we prepare our storefront."
        isPremium={isPremium}
      />
    );
  }

  if (isLoading) {
    return <AccountPageSkeleton isPremium={isPremium} />;
  }

  return (
    <div className={`min-h-screen py-16 sm:py-24 transition-colors duration-500 ${
      isPremium ? "bg-zinc-950 text-white" : "bg-[#FDFBF7] text-zinc-900"
    }`}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        {!isAuthenticated ? (
          <div className={`max-w-md mx-auto border rounded-sm p-8 ${
            isPremium ? "bg-zinc-900/40 border-zinc-800" : "bg-white border-zinc-200 shadow-xs"
          }`}>
            <h1 className="text-2xl font-semibold tracking-tight mb-2">
              {authTab === "login" ? "Welcome Back" : "Create Leaves Account"}
            </h1>
            <p className="text-xs text-zinc-500 mb-6">
              Sign in to track your Colorier Leaves orders and saved delivery addresses.
            </p>

            <div className="flex border-b border-zinc-800/15 dark:border-zinc-800 mb-6 text-xs font-bold uppercase tracking-wider">
              <button
                type="button"
                onClick={() => { setAuthTab("login"); setAuthError(""); }}
                className={`pb-3 flex-1 cursor-pointer border-b-2 transition-colors ${
                  authTab === "login"
                    ? isPremium ? "border-amber-400 text-amber-400" : "border-[#1e5f5a] text-[#1e5f5a]"
                    : "border-transparent text-zinc-500"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setAuthTab("register"); setAuthError(""); }}
                className={`pb-3 flex-1 cursor-pointer border-b-2 transition-colors ${
                  authTab === "register"
                    ? isPremium ? "border-amber-400 text-amber-400" : "border-[#1e5f5a] text-[#1e5f5a]"
                    : "border-transparent text-zinc-500"
                }`}
              >
                Register
              </button>
            </div>

            {authError && (
              <div className="mb-4 p-3 rounded-xs bg-red-500/10 border border-red-500/30 text-red-500 text-xs">
                {authError}
              </div>
            )}

            {authTab === "login" ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Email</label>
                  <input type="email" required value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className={inputClass} placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Password</label>
                  <input type="password" required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className={inputClass} placeholder="••••••••" />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-3 text-xs font-bold uppercase tracking-wider rounded-xs cursor-pointer ${
                    isPremium ? "bg-amber-400 text-zinc-950 hover:bg-amber-500" : "bg-zinc-900 text-white hover:bg-zinc-800"
                  }`}
                >
                  {submitting ? "Signing In..." : "Sign In"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Full Name</label>
                  <input type="text" required value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} className={inputClass} placeholder="Aarav Verma" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Email</label>
                  <input type="email" required value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} className={inputClass} placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone</label>
                  <input type="tel" value={regForm.phone} onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })} className={inputClass} placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Password</label>
                  <input type="password" required value={regForm.password} onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} className={inputClass} placeholder="Min 6 characters" />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-3 text-xs font-bold uppercase tracking-wider rounded-xs cursor-pointer ${
                    isPremium ? "bg-amber-400 text-zinc-950 hover:bg-amber-500" : "bg-zinc-900 text-white hover:bg-zinc-800"
                  }`}
                >
                  {submitting ? "Creating Account..." : "Create Account"}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6 border-zinc-800/15 dark:border-zinc-800">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">Hello, {customer?.name || "Member"}</h1>
                <p className="text-xs text-zinc-500 mt-1">{customer?.email}</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="px-5 py-2 border border-red-500/40 text-red-500 hover:bg-red-500/10 text-xs font-bold uppercase tracking-wider rounded-xs cursor-pointer self-start"
              >
                Log Out
              </button>
            </div>

            <div className="flex gap-6 border-b border-zinc-800/15 dark:border-zinc-800 text-xs font-bold uppercase tracking-wider">
              {["profile", "orders", "addresses"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 border-b-2 cursor-pointer transition-colors ${
                    activeTab === tab
                      ? isPremium ? "border-amber-400 text-amber-400" : "border-[#1e5f5a] text-[#1e5f5a]"
                      : "border-transparent text-zinc-500"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "profile" && (
              <form onSubmit={handleProfileSave} className={`max-w-lg border rounded-sm p-6 space-y-4 ${
                isPremium ? "bg-zinc-900/40 border-zinc-800" : "bg-white border-zinc-200"
              }`}>
                <h2 className="text-base font-semibold">Profile Details</h2>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Full Name</label>
                  <input type="text" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone</label>
                  <input type="tel" value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Skin Type</label>
                  <select value={profileForm.skinType} onChange={(e) => setProfileForm({ ...profileForm, skinType: e.target.value })} className={inputClass}>
                    {["Normal", "Dry", "Oily", "Combination", "Sensitive"].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                {profileStatus && <p className="text-xs text-teal-600 font-medium">{profileStatus}</p>}
                <button
                  type="submit"
                  className={`px-6 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xs cursor-pointer ${
                    isPremium ? "bg-amber-400 text-zinc-950 hover:bg-amber-500" : "bg-zinc-900 text-white hover:bg-zinc-800"
                  }`}
                >
                  Save Profile
                </button>
              </form>
            )}

            {activeTab === "orders" && (
              <div className="space-y-4">
                {ordersLoading ? (
                  <AccountOrdersSkeleton isPremium={isPremium} />
                ) : orders.length === 0 ? (
                  <div className={`border rounded-sm p-10 text-center ${isPremium ? "border-zinc-800 bg-zinc-900/20" : "border-zinc-200 bg-white"}`}>
                    <p className="text-sm font-medium mb-2">No orders found yet</p>
                    <Link href="/shop" className="text-xs underline text-teal-600">Browse catalog</Link>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div key={order.id} className={`border rounded-sm p-5 space-y-3 ${isPremium ? "bg-zinc-900/40 border-zinc-800" : "bg-white border-zinc-200"}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 border-zinc-800/15 dark:border-zinc-800">
                        <div>
                          <span className="text-xs font-bold">Order #{order.id}</span>
                          <span className="text-[11px] text-zinc-500 ml-3">{order.createdAt}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-xs bg-teal-500/10 text-teal-600">
                            {order.status}
                          </span>
                          <span className="text-sm font-bold">₹{Number(order.totalAmount || 0).toFixed(2)}</span>
                        </div>
                      </div>
                      {Array.isArray(order.items) && (
                        <div className="space-y-1 text-xs text-zinc-500">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between">
                              <span>{it.name} × {it.quantity}</span>
                              <span>₹{(Number(it.price) * Number(it.quantity)).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === "addresses" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h2 className="text-base font-semibold">Saved Addresses</h2>
                  {(!customer?.addresses || customer.addresses.length === 0) ? (
                    <p className="text-xs text-zinc-500">No saved addresses yet.</p>
                  ) : (
                    customer.addresses.map((addr) => (
                      <div key={addr.id} className={`border rounded-sm p-4 text-xs space-y-1 flex justify-between items-start ${isPremium ? "bg-zinc-900/40 border-zinc-800" : "bg-white border-zinc-200"}`}>
                        <div>
                          <div className="font-bold">{addr.name} <span className="text-[10px] uppercase text-zinc-400">({addr.tag})</span></div>
                          <div className="text-zinc-500">{addr.street}, {addr.city}, {addr.state} - {addr.postalCode}</div>
                          <div className="text-zinc-500">{addr.phone}</div>
                        </div>
                        <button type="button" onClick={() => deleteAddress(addr.id)} className="text-red-500 hover:underline text-[11px] cursor-pointer">Delete</button>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleAddAddress} className={`border rounded-sm p-6 space-y-3 ${isPremium ? "bg-zinc-900/40 border-zinc-800" : "bg-white border-zinc-200"}`}>
                  <h3 className="text-sm font-semibold">Add New Address</h3>
                  <input type="text" required placeholder="Recipient Name" value={addrForm.name} onChange={(e) => setAddrForm({ ...addrForm, name: e.target.value })} className={inputClass} />
                  <input type="tel" required placeholder="Phone" value={addrForm.phone} onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })} className={inputClass} />
                  <input type="text" required placeholder="Street Address" value={addrForm.street} onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })} className={inputClass} />
                  <div className="grid grid-cols-3 gap-2">
                    <input type="text" required placeholder="City" value={addrForm.city} onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })} className={inputClass} />
                    <input type="text" required placeholder="State" value={addrForm.state} onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })} className={inputClass} />
                    <input type="text" required placeholder="Pincode" value={addrForm.postalCode} onChange={(e) => setAddrForm({ ...addrForm, postalCode: e.target.value })} className={inputClass} />
                  </div>
                  <button
                    type="submit"
                    className={`w-full py-2.5 text-xs font-bold uppercase tracking-wider rounded-xs cursor-pointer ${
                      isPremium ? "bg-amber-400 text-zinc-950 hover:bg-amber-500" : "bg-zinc-900 text-white hover:bg-zinc-800"
                    }`}
                  >
                    Save Address
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
