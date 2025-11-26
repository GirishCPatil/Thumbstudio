import React, { useState } from 'react';
import { PromoGraphic } from './components/PromoGraphic';
import { Mail, Phone, ExternalLink, CheckCircle, Users, Trophy } from 'lucide-react';

// Configuration for all portfolio items
// We use a mix of categories to demonstrate range since we can't see the exact content of every image.
const FEATURED_THUMBNAILS = [
  { id: '1', fileId: '17uA9AYPuNv_-Cy6_prPB05h_OK16vwGK', category: 'Gaming' },
  { id: '2', fileId: '1Z9p4ERZd1BQFmWDpErxm-ciWVXjFWVEA', category: 'Vlogs' },
  { id: '3', fileId: '1Y94MgvQH4PSG0Q18b_COkJL0DR4K_5aP', category: 'Business' },
  { id: '4', fileId: '1aXT3_xYMZWDX2XjsZO_cnGn9WQgAKWoo', category: 'Gaming' },
  { id: '5', fileId: '1fEX0kIOOGil32zgYLHr5cRmDRFk6xQAb', category: 'Vlogs' },
  { id: '6', fileId: '1fhlhWBRVeItCVrkRiO43zr9OP5Fec4ck', category: 'Business' },
  { id: '7', fileId: '1fWehuvgN5n0XnOEvJxg0G3soWv7QwHSe', category: 'Gaming' },
  { id: '8', fileId: '1ezOiNWmm9zwaRCpygUmA-F3H0wVPRi_i', category: 'Vlogs' },
  { id: '9', fileId: '1sNP_VlfGgNZqbF8fNxUUdrFiDM7XwYJZ', category: 'Business' },
  { id: '10', fileId: '1sokqsNf_FUzSzlkaKrQhjQtdmeENpTV8', category: 'Gaming' },
  { id: '11', fileId: '1aC86CcEMaygbQJcf70BtqWdgmVjXBcM9', category: 'Vlogs' },
  { id: '12', fileId: '1b6Lxx82iCxU6A_JfwYqifvYgFWVQp05j', category: 'Business' },
  { id: '13', fileId: '1awJuqkzpNH-Q7h7GTwG2djTdqTAunrnp', category: 'Gaming' },
].map(item => ({
  ...item,
  url: `https://drive.google.com/thumbnail?id=${item.fileId}&sz=w1920`
}));

const CATEGORIES = ['All', 'Gaming', 'Vlogs', 'Business'];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const portfolioLink = "https://drive.google.com/drive/folders/1ZrRynQQrca2kQxzn0wxxCFRicDgrrG5-?sort=13&direction=a";
  const email = "girishpatil1820@gmail.com";
  const phoneDisplay = "+91 70221 34248";

  const filteredThumbnails = activeCategory === 'All' 
    ? FEATURED_THUMBNAILS 
    : FEATURED_THUMBNAILS.filter(t => t.category === activeCategory);

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-brand-blue/30 selection:text-white">
      
      {/* 1. Hero / Promo Section */}
      <PromoGraphic />

      {/* 2. Trust / Stats Bar */}
      <div className="bg-neutral-900 border-y border-white/10 relative z-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12">
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 md:gap-4">
                
                {/* Stat 1 */}
                <div className="flex items-center gap-5 w-full md:w-auto justify-center md:justify-start">
                    <div className="bg-brand-blue/10 p-3 rounded-2xl border border-brand-blue/20">
                        <CheckCircle className="text-brand-blue w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-3xl font-extrabold text-white leading-none mb-1">1,000+</h3>
                        <p className="text-gray-400 font-medium text-sm uppercase tracking-wide">Thumbnails Delivered</p>
                    </div>
                </div>

                {/* Divider Mobile/Desktop */}
                <div className="w-24 h-px bg-white/10 md:w-px md:h-12"></div>

                {/* Stat 2 */}
                <div className="flex items-center gap-5 w-full md:w-auto justify-center md:justify-start">
                    <div className="bg-brand-orange/10 p-3 rounded-2xl border border-brand-orange/20">
                        <Users className="text-brand-orange w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-3xl font-extrabold text-white leading-none mb-1">Great Clients</h3>
                        <p className="text-gray-400 font-medium text-sm uppercase tracking-wide">Trusted by Creators</p>
                    </div>
                </div>

                {/* Divider Mobile/Desktop */}
                <div className="w-24 h-px bg-white/10 md:w-px md:h-12"></div>

                 {/* Stat 3 */}
                 <div className="flex items-center gap-5 w-full md:w-auto justify-center md:justify-start">
                    <div className="bg-purple-500/10 p-3 rounded-2xl border border-purple-500/20">
                        <Trophy className="text-purple-400 w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-3xl font-extrabold text-white leading-none mb-1">Proven Results</h3>
                        <p className="text-gray-400 font-medium text-sm uppercase tracking-wide">High CTR Designs</p>
                    </div>
                </div>

            </div>
        </div>
      </div>

      {/* 3. Visible Featured Work Section */}
      <section className="py-20 px-6 lg:px-20 bg-brand-dark relative overflow-hidden min-h-screen">
         {/* Decoration */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none"></div>

         <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-4">Featured Work</h2>
                    <p className="text-gray-400 text-lg max-w-xl">
                        A glimpse of our recent high-converting designs. We optimize for clicks and clarity.
                    </p>
                </div>
                <a 
                    href={portfolioLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-brand-blue font-semibold hover:text-white transition-colors"
                >
                    See More in Drive <ExternalLink size={18} />
                </a>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 mb-10">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 border ${
                    activeCategory === cat 
                      ? 'bg-brand-blue text-brand-black border-brand-blue shadow-[0_0_15px_rgba(0,240,255,0.4)]' 
                      : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid of Provided Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredThumbnails.map((thumb) => (
                    <div key={thumb.id} className="group relative aspect-video rounded-xl overflow-hidden bg-neutral-900 border border-white/10 shadow-2xl transition-all duration-300 hover:shadow-brand-blue/20 hover:border-brand-blue/30 hover:-translate-y-1">
                        <div className="absolute inset-0 bg-neutral-800 animate-pulse" /> {/* Loading Placeholder beneath */}
                        <img 
                            src={thumb.url} 
                            alt={`Thumbnail Design ${thumb.category}`} 
                            className="relative z-10 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                            onError={(e) => {
                                // Fallback if Google Drive link fails
                                e.currentTarget.src = "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop"; 
                                e.currentTarget.alt = "Preview unavailable";
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex flex-col justify-end p-6">
                            <span className="text-brand-blue text-xs font-bold uppercase tracking-wider mb-1">{thumb.category}</span>
                            <span className="text-white font-bold text-lg">View Full Quality</span>
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* 4. Footer / Contact */}
      <footer className="bg-neutral-950 border-t border-white/10 py-12 px-6 lg:px-20">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">Thumb<span className="text-brand-blue">Studio</span></h3>
                <p className="text-gray-500 text-sm">© {new Date().getFullYear()} All rights reserved.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 lg:gap-12">
                <a href={`mailto:${email}`} className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                    <div className="p-2 rounded-full bg-white/5 group-hover:bg-brand-orange/20 transition-colors">
                        <Mail className="text-brand-orange" size={20} />
                    </div>
                    <span className="font-medium tracking-wide">{email}</span>
                </a>
                <a href={`tel:${phoneDisplay}`} className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                    <div className="p-2 rounded-full bg-white/5 group-hover:bg-brand-blue/20 transition-colors">
                        <Phone className="text-brand-blue" size={20} />
                    </div>
                    <span className="font-medium tracking-wide">{phoneDisplay}</span>
                </a>
            </div>
         </div>
      </footer>
    </div>
  );
}