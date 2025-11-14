import React from 'react';
import bgImage from '../assets/2.jpg'; 

export default function ChooseUs() {
  return (
    <section  id="choose"   className="relative py-24 bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${bgImage})` }}  >
      
      <div className="absolute inset-0 bg-black/60"></div>

     
      <div className="relative z-10 max-w-6xl mx-auto px-4">
       
        <div className="text-center mb-20">
           <h2 className="text-3xl md:text-4xl font-serif text-white tracking-widest uppercase">What Sets Us Apart  </h2>
          <div className="w-16 h-0.5 bg-saffron-gold mx-auto mt-4"></div>
        </div>

       
        <div className="flex flex-col md:flex-row items-center justify-center">

         
          <div className="w-full md:w-1/3 bg-white p-10 md:p-12 border border-gray-200 md:rounded-l-2xl md:border-r-0 relative group hover:bg-gray-50 transition-colors">
            <div className="text-6xl text-gray-100 font-serif absolute top-4 left-6 select-none group-hover:text-yellow-100 transition-colors">01</div>
            <div className="relative z-10">
              <h3 className="text-xl font-serif tracking-wider text-gray-900 mb-4 mt-4">TRANSPARENCY</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                We provide detailed information about the origin and processing of our saffron, so you know exactly what you're buying.
              </p>
              <div className="w-3 h-3 bg-saffron-gold mx-auto mt-8 rotate-45"></div>
            </div>
          </div>


          <div className="w-full md:w-1D md:w-1/3 bg-white p-12 md:py-20 border border-gray-200 md:border-yellow-500/30 shadow-2xl z-10 transform md:scale-110 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-saffron-gold"></div>
            <div className="text-6xl text-gray-100 font-serif absolute top-8 left-6 select-none">02</div>
            <div className="relative z-10">
              <h3 className="text-2xl font-serif tracking-wider text-yellow-700 mb-6 mt-2 font-bold">INNOVATION</h3>
              <p className="text-gray-600 leading-relaxed text-base">
                We continuously explore new ways to enhance the quality and usability of our saffron, ensuring we stay ahead of the market.
              </p>
              <div className="w-3 h-3 bg-saffron-gold mx-auto mt-8 rotate-45"></div>
            </div>
          </div>

          <div className="w-full md:w-1/3 bg-white p-10 md:p-12 border border-gray-200 md:rounded-r-2xl md:border-l-0 relative group hover:bg-gray-50 transition-colors">
            <div className="text-6xl text-gray-100 font-serif absolute top-4 left-6 select-none group-hover:text-yellow-100 transition-colors">03</div>
            <div className="relative z-10">
              <h3 className="text-xl font-serif tracking-wider text-gray-900 mb-4 mt-4">PASSION</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                Our passion for saffron drives us to maintain the highest standards and share this incredible spice with the world.
              </p>
              <div className="w-3 h-3 bg-saffron-gold mx-auto mt-8 rotate-45"></div>
            </div>
          </div>
        </div>

       
        <div className="max-w-3xl mx-auto text-center mt-24 pt-16 border-t border-white/10">
          
     
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
            Join The Inner Circle
          </h2>
          <p className="text-gray-300 max-w-lg mx-auto mb-10 leading-relaxed">
            Be the first to know about new harvests, exclusive offers, and saffron-infused recipes.
          </p>

 
          <form className="flex flex-col sm:flex-row max-w-lg mx-auto gap-4">
            <input type="email"  placeholder="Enter your email address"  className="flex-grow py-4 px-6 bg-white/5 border border-white/20                         text-white placeholder-gray-400 
                         rounded-full focus:outline-none 
                         focus:border-saffron-gold focus:ring-1 focus:ring-saffron-gold
                         transition-colors"
            />
            <button type="submit"  className="py-4 px-8   bg-saffron-red text-white   font-bold uppercase tracking-widest 
                         rounded-full hover:bg-red-700
                         transition-colors"
            >
              Subscribe
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}