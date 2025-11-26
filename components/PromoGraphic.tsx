import React from 'react';
import { Play, TrendingUp, DollarSign, Zap, CheckCircle2, MessageCircle, ExternalLink, Mail, Phone, ArrowRight } from 'lucide-react';

export const PromoGraphic: React.FC = () => {
  // Contact Configuration
  const whatsappNumber = "917022134248";
  const email = "girishpatil1820@gmail.com";
  const phoneDisplay = "+91 70221 34248";
  const portfolioLink = "https://drive.google.com/drive/folders/1ZrRynQQrca2kQxzn0wxxCFRicDgrrG5-?sort=13&direction=a";
  
  // WhatsApp Message Link
  const waLink = `https://wa.me/${whatsappNumber}?text=Hi%20Thumb%20Studio%2C%20I%20want%20to%20try%20the%202%20FREE%20thumbnail%20designs%20offer.`;

  return (
    <div className="relative w-full overflow-hidden bg-brand-black flex flex-col">
      
      {/* 1. Abstract Background (Clean, No cluttered images) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-blue/10 via-brand-black to-brand-black pointer-events-none"></div>
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

      {/* Navbar / Logo */}
      <nav className="relative z-20 px-6 lg:px-20 py-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-blue/20">
                <Play fill="white" className="text-white w-5 h-5 ml-1" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">Thumb<span className="text-brand-blue">Studio</span></span>
        </div>
        <div className="hidden md:flex items-center gap-6">
            <a href={`mailto:${email}`} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{email}</a>
            <a href={portfolioLink} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-white border border-white/20 px-4 py-2 rounded-full hover:bg-white/10 transition-all">
                Full Portfolio
            </a>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex-grow flex flex-col justify-center px-6 lg:px-20 py-12 lg:py-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-brand-blue/10 border border-brand-blue/20 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
            </span>
            <span className="text-xs font-bold tracking-widest uppercase text-brand-blue">New Client Offer</span>
          </div>
          
          {/* Headline */}
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-8 drop-shadow-2xl">
            Try <span className="text-brand-blue">2 Thumbnail</span> <br/>
            Designs <span className="underline decoration-brand-orange/50 underline-offset-8">FREE</span>
          </h1>
          
          {/* Sub-headline */}
          <p className="text-lg lg:text-2xl text-gray-300 font-light max-w-2xl leading-relaxed mb-10 border-l-2 border-brand-orange pl-6">
            Boost your video CTR instantly. If our thumbnails outperform your current ones — <span className="text-white font-semibold">only then continue with our plan.</span>
          </p>

          {/* Feature List */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 mb-12 text-gray-300">
             <div className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-blue w-5 h-5" />
                <span className="font-medium">Fast Delivery</span>
             </div>
             <div className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-blue w-5 h-5" />
                <span className="font-medium">Data-Backed Design</span>
             </div>
             <div className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-blue w-5 h-5" />
                <span className="font-medium">Consistent Style</span>
             </div>
          </div>

          {/* Main CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <a 
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-brand-blue text-brand-black font-extrabold text-lg rounded-xl hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(0,240,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)]"
            >
                <MessageCircle size={24} className="group-hover:rotate-12 transition-transform" />
                Message Now on WhatsApp
            </a>
            
            <a 
              href={portfolioLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-4 bg-transparent text-white font-semibold text-lg rounded-xl border border-white/20 hover:bg-white/5 hover:border-brand-orange/50 transition-all duration-300"
            >
                View Full Portfolio
                <ArrowRight size={18} className="text-brand-orange" />
            </a>
          </div>

          {/* Offer Box */}
          <div className="mt-16 p-6 lg:p-8 rounded-2xl bg-gradient-to-r from-white/5 to-transparent border border-white/10 max-w-2xl backdrop-blur-sm">
             <div className="flex items-start gap-4">
                <div className="bg-brand-orange/20 p-3 rounded-lg text-brand-orange">
                    <DollarSign size={28} strokeWidth={2.5} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white mb-2">Better Pricing, Better Results</h3>
                    <p className="text-gray-400">Pay <span className="text-white font-bold">20% less</span> than whatever you're currently paying your designer. High-quality work doesn't have to break the bank.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};