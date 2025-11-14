import React from 'react';
import { FiChevronUp } from 'react-icons/fi'; 

export default function Footer() {
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' 
    });
  };

  return (
    <footer className="bg-[#1a1a2e] text-gray-300 py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
               
        <div className="md:col-span-1">
            <h3 className="font-royal text-2xl text-saffron-gold mb-4 uppercase tracking-widest"> Z Princess Saffron   </h3>          
          <div className="w-16 h-0.5 bg-saffron-gold mt-6 rounded-full"></div>
        </div>

        
        <div className="md:col-span-1">
          <h4 className="font-sans text-lg text-white mb-5 uppercase tracking-wide">Connect</h4>
          <ul className="space-y-3">
            <li>
              <a href="/contact" className="hover:text-saffron-gold transition-colors text-sm font-sans">Contact Us</a>
            </li>
            <li>
              <a href="/about" className="hover:text-saffron-gold transition-colors text-sm font-sans">About Us</a>
            </li>
            
          </ul>
        </div>

        <div className="md:col-span-1">
          <h4 className="font-sans text-lg text-white mb-5 uppercase tracking-wide">Policies</h4>
          <ul className="space-y-3">
            <li>
              <a href="/terms" className="hover:text-saffron-gold transition-colors text-sm font-sans">Terms & Conditions</a>
              </li>
            <li>
                <a href="/privacy" className="hover:text-saffron-gold transition-colors text-sm font-sans">Privacy Policy</a>
            </li>
            
            <li>
                <a href="/shipping" className="hover:text-saffron-gold transition-colors text-sm font-sans">Corporate Essentials</a>
            </li>
        </ul>
        </div>

        <div className="md:col-span-1">
          <h4 className="font-sans text-lg text-white mb-5 uppercase tracking-wide">Support</h4>
          <ul className="space-y-3">
            <li>
              <a href="/faq" className="hover:text-saffron-gold transition-colors text-sm font-sans">Corporate Essentials</a>
            </li>
            <li>
              <a href="/corporate-essentials" className="hover:text-saffron-gold transition-colors text-sm font-sans">SHIPPING POLICY</a>
            </li>
            <li>
              <a href="/account" className="hover:text-saffron-gold transition-colors text-sm font-sans">FAQ</a>
            </li>
          </ul>
        </div>
      </div>

      <button 
        onClick={scrollToTop} 
        className="absolute bottom-6 right-6 p-3 rounded-full bg-saffron-gold text-white shadow-lg hover:bg-yellow-700 transition-colors"
        aria-label="Back to top" >
        <FiChevronUp size={24} />
      </button>
    </footer>
  );
}