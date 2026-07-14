"use client";

export default function ValueProps({ isPremium }) {
  return (
    <section className={`py-12 border-y transition-colors duration-500 ${
      isPremium ? "bg-zinc-950 border-zinc-800" : "bg-[#FDFBF7] border-zinc-100"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="flex flex-col items-center text-center gap-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500 ${
              isPremium ? "bg-amber-400/10 text-amber-400" : "bg-[#1e5f5a]/5 text-[#1e5f5a]"
            }`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className={`text-xs font-bold uppercase tracking-wider transition-colors duration-500 ${
              isPremium ? "text-zinc-200" : "text-zinc-800"
            }`}>Dermatologist Tested</h3>
            <p className={`text-[10px] transition-colors duration-500 ${
              isPremium ? "text-zinc-400" : "text-zinc-500"
            }`}>100% skin safe formulas</p>
          </div>
          
          <div className="flex flex-col items-center text-center gap-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500 ${
              isPremium ? "bg-amber-400/10 text-amber-400" : "bg-[#1e5f5a]/5 text-[#1e5f5a]"
            }`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className={`text-xs font-bold uppercase tracking-wider transition-colors duration-500 ${
              isPremium ? "text-zinc-200" : "text-zinc-800"
            }`}>Vegan & Organic</h3>
            <p className={`text-[10px] transition-colors duration-500 ${
              isPremium ? "text-zinc-400" : "text-zinc-500"
            }`}>Premium natural extracts</p>
          </div>

          <div className="flex flex-col items-center text-center gap-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500 ${
              isPremium ? "bg-amber-400/10 text-amber-400" : "bg-[#1e5f5a]/5 text-[#1e5f5a]"
            }`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className={`text-xs font-bold uppercase tracking-wider transition-colors duration-500 ${
              isPremium ? "text-zinc-200" : "text-zinc-800"
            }`}>Cruelty-Free</h3>
            <p className={`text-[10px] transition-colors duration-500 ${
              isPremium ? "text-zinc-400" : "text-zinc-500"
            }`}>Zero animal testing</p>
          </div>

          <div className="flex flex-col items-center text-center gap-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500 ${
              isPremium ? "bg-amber-400/10 text-amber-400" : "bg-[#1e5f5a]/5 text-[#1e5f5a]"
            }`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </div>
            <h3 className={`text-xs font-bold uppercase tracking-wider transition-colors duration-500 ${
              isPremium ? "text-zinc-200" : "text-zinc-800"
            }`}>Paraben Free</h3>
            <p className={`text-[10px] transition-colors duration-500 ${
              isPremium ? "text-zinc-400" : "text-zinc-500"
            }`}>No harmful chemical agents</p>
          </div>

        </div>
      </div>
    </section>
  );
}
