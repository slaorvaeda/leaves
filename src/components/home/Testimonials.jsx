"use client";

export default function Testimonials({ isPremium }) {
  return (
    <section className={`py-20 border-t transition-colors duration-500 ${
      isPremium ? "bg-zinc-900/10 border-zinc-800" : "bg-zinc-50 border-zinc-100"
    }`}>
      <div className="w-full px-6 sm:px-12 lg:px-16">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3" data-aos="fade-up">
          <span className={`font-bold text-xs uppercase tracking-widest transition-colors duration-500 ${
            isPremium ? "text-amber-400" : "text-[#1e5f5a]"
          }`}>Reviews</span>
          <h2 className={`text-3xl font-extrabold transition-colors duration-500 ${isPremium ? "text-white" : "text-zinc-900"}`}>
            What Our Professionals Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12" data-aos="fade-up" data-aos-delay="150">
          <div className={`p-8 rounded-2xl border shadow-xs flex flex-col justify-between gap-6 transition-colors duration-500 ${
            isPremium ? "bg-zinc-900 border-zinc-800 text-zinc-300" : "bg-[#FDFBF7] border-zinc-100 text-zinc-900"
          }`}>
            <p className={`text-xs italic leading-relaxed ${isPremium ? "text-zinc-300" : "text-zinc-600"}`}>
              "The Manicure & Pedicure salon kits from Colorier Leaves have redefined the experience for our salon clients. The hydration properties are long-lasting and the packaging looks extremely premium on display."
            </p>
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-500 ${
                isPremium ? "bg-amber-400/10 text-amber-400" : "bg-zinc-200 text-[#1e5f5a]"
              }`}>
                SL
              </div>
              <div>
                <h4 className={`text-xs font-bold ${isPremium ? "text-zinc-100" : "text-zinc-800"}`}>Sarah Jenkins</h4>
                <p className="text-[10px] text-zinc-400">Creative Director, Luxe Salon</p>
              </div>
            </div>
          </div>

          <div className={`p-8 rounded-2xl border shadow-xs flex flex-col justify-between gap-6 transition-colors duration-500 ${
            isPremium ? "bg-zinc-900 border-zinc-800 text-zinc-300" : "bg-[#FDFBF7] border-zinc-100 text-zinc-900"
          }`}>
            <p className={`text-xs italic leading-relaxed ${isPremium ? "text-zinc-300" : "text-zinc-600"}`}>
              "We switched to using Colorier Leaves' Vitamin C skin care series in our signature treatments. The dermatologist verification gives our clients immediate peace of mind, and the results speak for themselves."
            </p>
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-500 ${
                isPremium ? "bg-amber-400/10 text-amber-400" : "bg-zinc-200 text-[#1e5f5a]"
              }`}>
                MR
              </div>
              <div>
                <h4 className={`text-xs font-bold ${isPremium ? "text-zinc-100" : "text-zinc-800"}`}>Dr. Melissa Rossi</h4>
                <p className="text-[10px] text-zinc-400">Aesthetic Dermatologist</p>
              </div>
            </div>
          </div>

          <div className={`p-8 rounded-2xl border shadow-xs flex flex-col justify-between gap-6 transition-colors duration-500 ${
            isPremium ? "bg-zinc-900 border-zinc-800 text-zinc-300" : "bg-[#FDFBF7] border-zinc-100 text-zinc-900"
          }`}>
            <p className={`text-xs italic leading-relaxed ${isPremium ? "text-zinc-300" : "text-zinc-600"}`}>
              "Their body scrubs are exfoliating yet deeply moisturizing. Unlike other brands, the aroma is completely natural and doesn't irritate sensitive skin types. Absolutely recommend."
            </p>
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-500 ${
                isPremium ? "bg-amber-400/10 text-amber-400" : "bg-zinc-200 text-[#1e5f5a]"
              }`}>
                TH
              </div>
              <div>
                <h4 className={`text-xs font-bold ${isPremium ? "text-zinc-100" : "text-zinc-800"}`}>Thomas Harris</h4>
                <p className="text-[10px] text-zinc-400">Head Therapist, Serenity Spa</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
