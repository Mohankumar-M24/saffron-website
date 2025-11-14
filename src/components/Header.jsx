import React, { useState, useEffect } from "react";
import { FiMenu, FiX, FiInstagram, FiMail, FiFacebook, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import saffronFlowerMenu from '../assets/safron-new.jpg'; 

export default function Header() {

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [

    { name: "KNOWLEDGE HUB", href: "#" },  { name: "PRODUCTS", href: "#products" },  { name: "WHY CHOOSE US", href: "#knowledge" },
    { name: "GOLDEN ELIXIR", href: "#choose" }, { name: "RECOMMENDER", href: "#golden" },   { name: "LOGIN", href: "#golden" }
  ];

  return (
    <>
     
      <header className={`fixed top-0 w-full z-40 transition-all duration-300 ${ scrolled ? "bg-white/90 backdrop-blur-md text-black shadow-sm py-4" : "bg-transparent text-white py-6"  }`}>
        <div className="flex items-center justify-between px-6 md:px-12">
          
          
          <h1 className={`font-serif tracking-[0.2em] text-lg md:text-xl uppercase ${scrolled ? "text-black" : "text-white"}`}>Z Princess Saffron   </h1>


          <button onClick={() => setOpen(true)} className="flex items-center gap-2 group focus:outline-none" >

              <span className="hidden md:block text-xs uppercase tracking-widest group-hover:opacity-70 transition">Menu</span>

            <FiMenu size={24} className="group-hover:scale-110 transition-transform duration-300" />
          </button>
        </div>
      </header>

      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-500 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      ></div>

      <div className={`fixed top-0 right-0 h-full w-full md:w-[450px] z-50 shadow-2xl transform transition-transform duration-500 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`} >
        <div  className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${saffronFlowerMenu})` }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div> 

   
        <div className="p-8 md:p-12 flex flex-col h-full relative z-10 text-white">
          
    
          <button onClick={() => setOpen(false)}   className="absolute top-8 right-8 p-2 hover:rotate-90 transition-transform duration-500">
            <FiX size={32} className="text-white" />
          </button>

          
          <div className="w-12 h-1 bg-saffron-gold mb-12 mt-4"></div>

          <nav className="flex flex-col space-y-6">
            {menuItems.map((item, index) => (
              <a key={index} href={item.href} onClick={() => setOpen(false)}
                className="text-1xl md:text-2xl font-serif text-white hover:text-saffron-gold hover:pl-4 transition-all duration-300"
              >
                {item.name}
              </a>
            ))}
          </nav>

  
          <div className="mt-auto">
             
            <div className="flex gap-6 text-gray-300 items-center mb-6">
                <a href="#" className="relative group">

    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 
                     bg-white text-black text-[10px] font-bold tracking-widest uppercase py-1 px-3 rounded-sm
                     opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-300 whitespace-nowrap pointer-events-none">
      Facebook
      <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white"></span>
    </span>
    
    <FiFacebook size={24} className="text-gray-300 group-hover:text-saffron-gold transition-colors duration-300" />
  </a>
   
              <a href="https://wa.me/1234567890" className="hover:text-saffron-gold hover:-translate-y-1 transition-all duration-300">
                <FaWhatsapp size={24} />
                </a>
              <a href="mailto:contact@zprincess.com" className="hover:text-saffron-gold hover:-translate-y-1 transition-all duration-300">
                <FiMail size={24} />
          </a>
              <a href="#" className="hover:text-saffron-gold hover:-translate-y-1 transition-all duration-300">
                <FiInstagram size={24} />
              </a>
          <a href="#" className="hover:text-saffron-gold hover:-translate-y-1 transition-all duration-300">
                <FiLinkedin size={24} />
              </a>
            </div>

            
            <div className="w-full h-px bg-white/20 mb-6"></div>

              <h2 className="font-serif tracking-[0.2em] text-xl uppercase text-white"> Signature Quote </h2>

        <p className="text-xs text-gray-400 mt-2 tracking-wider">“Every thread must whisper luxury, heritage, and healing.”</p>

          </div>

        </div>
      </div>
    </>
  );
}