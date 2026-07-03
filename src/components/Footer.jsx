import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-950 text-luxury-50 border-t border-luxury-900 pt-20 pb-8 relative overflow-hidden">
      
      {/* Editorial aesthetic line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-luxury-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-luxury-900">
        
        {/* Brand & Mission column */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div className="flex flex-col gap-3">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-9 h-9">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" className="w-full h-full">
                  <path d="M50 12L85 47V53L50 88L15 53V47L50 12Z" stroke="#c5a880" strokeWidth="4" strokeLinejoin="round" />
                  <path d="M35 40L50 68L65 40" stroke="#c5a880" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M50 28V68" stroke="#c5a880" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="50" cy="76" r="3.5" fill="#c5a880" />
                </svg>
              </div>
              <span className="font-serif text-lg tracking-[0.15em] font-semibold text-luxury-100 uppercase">
                Vanguard
              </span>
            </a>
            <p className="text-[11px] md:text-xs text-luxury-400 font-light leading-relaxed max-w-sm mt-3">
              Vanguard CA & Financial Advisors is a boutique Chartered Accountancy firm committed to precision compliance, strategic tax engineering, and elite Virtual CFO services. Mapped for corporate capital efficiency.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4 mt-8">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-luxury-800 hover:border-luxury-500 text-luxury-400 hover:text-white flex items-center justify-center transition-colors" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-luxury-800 hover:border-luxury-500 text-luxury-400 hover:text-white flex items-center justify-center transition-colors" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-luxury-800 hover:border-luxury-500 text-luxury-400 hover:text-white flex items-center justify-center transition-colors" aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
            </a>
          </div>
        </div>

        {/* Directory links */}
        <div className="lg:col-span-2">
          <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-luxury-500 mb-6">Directory</h4>
          <ul className="space-y-3">
            {['Home', 'About', 'Services', 'Overview', 'Testimonials', 'FAQ', 'Contact'].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-xs text-luxury-400 hover:text-white transition-colors font-light"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services links */}
        <div className="lg:col-span-3">
          <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-luxury-500 mb-6">Core Focus</h4>
          <ul className="space-y-3">
            {[
              'Statutory Auditing',
              'GST Auditing & Filings',
              'Corporate Tax Planning',
              'Virtual CFO Services',
              'Venture Valuations',
              'Estate & Succession Trusts'
            ].map((item) => (
              <li key={item}>
                <a href="#services" className="text-xs text-luxury-400 hover:text-white transition-colors font-light">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="lg:col-span-3">
          <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-luxury-500 mb-6">Tax Insights</h4>
          <p className="text-[11px] text-luxury-400 font-light leading-relaxed mb-4">
            Receive monthly regulatory compliance changes and GST updates direct from our tax desk.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2 border border-luxury-850 rounded-xl overflow-hidden bg-primary-950 p-1">
            <input
              type="email"
              placeholder="Corporate email"
              className="flex-1 bg-transparent px-3 py-2 text-xs focus:outline-none placeholder-luxury-700 text-luxury-100"
              required
            />
            <button
              type="submit"
              className="w-8 h-8 rounded-lg bg-luxury-600 hover:bg-luxury-700 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              aria-label="Submit Email"
            >
              <ArrowRight size={14} />
            </button>
          </form>
        </div>

      </div>

      {/* Under copyright block */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-wider uppercase text-luxury-600 font-semibold">
        <span>© {currentYear} Vanguard CA & Financial Advisors. All Rights Reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#home" className="hover:text-luxury-400 transition-colors">Privacy Policy</a>
          <a href="#home" className="hover:text-luxury-400 transition-colors">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
}
