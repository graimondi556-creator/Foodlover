import React from 'react';
import { Instagram, Smartphone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-stone-100 py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h3 className="text-2xl text-[#5D4037] mb-8">Seguimi sui social</h3>
        
        <div className="flex justify-center gap-8 mb-8">
          <a 
            href="https://www.instagram.com/foooood_loverr?igsh=Y3RxdjMyZmxnYTRt&utm_source=qr" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 group"
          >
            <div className="p-4 bg-stone-50 rounded-2xl text-stone-600 group-hover:bg-[#E1306C] group-hover:text-white transition-all transform group-hover:-translate-y-1 shadow-sm">
              <Instagram size={32} />
            </div>
            <span className="text-xs font-light text-stone-500 uppercase tracking-widest">Instagram</span>
          </a>

          <a 
            href="https://www.tiktok.com/@food.lover754?_r=1&_t=ZN-941oFii1sso" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 group"
          >
            <div className="p-4 bg-stone-50 rounded-2xl text-stone-600 group-hover:bg-black group-hover:text-white transition-all transform group-hover:-translate-y-1 shadow-sm">
              <Smartphone size={32} />
            </div>
            <span className="text-xs font-light text-stone-500 uppercase tracking-widest">TikTok</span>
          </a>
        </div>

        <div className="text-stone-400 text-sm font-light">
          &copy; {new Date().getFullYear()} Food Lover by Giulia. Tutti i diritti riservati.
        </div>
      </div>
    </footer>
  );
};

export default Footer;