import React, { useState } from "react";
import heroImg from "../assets/safron-more.jpg";
import { FiUser, FiShoppingBag, FiShoppingCart } from "react-icons/fi";
import CartModal from "../components/CartModal";
import LoginModal from "../components/LoginModal";
import BagModal from "../components/BagModal";

export default function Hero({

  title = "Z PRINCESS SAFFRON",
  subtitle = "WORLD'S FINEST SAFFRON",

}) {
  const [openCart, setOpenCart] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [openBag, setOpenBag] = useState(false);

  return (

    <section className="relative h-screen flex items-center justify-center overflow-hidden">

      <CartModal open={openCart} onClose={() => setOpenCart(false)} />
        <LoginModal open={openLogin} onClose={() => setOpenLogin(false)} />
      <BagModal open={openBag} onClose={() => setOpenBag(false)} />

      
      <div className = "fixed top-16 right-12  z-40  flex flex-col items-end  text-white gap-5">

        <div className="flex flex-col items-center gap-6">

              <button className="hover:text-gray-300 transition"  onClick={() => setOpenLogin(true)}> <FiUser size={20} /> </button>

          <button  className="hover:text-gray-300 transition"  onClick={() => setOpenBag(true)}  >
            <FiShoppingBag size={20} />
          </button>

          <div className="relative">
            <button  className="hover:text-gray-300 transition"
              onClick={() => setOpenCart(true)}>
              <FiShoppingCart size={20} />
            </button>

            <span className=" absolute -top-1 -right-2
              bg-red-500 text-white
              text-[10px] w-4 h-4 
              flex items-center justify-center 
              rounded-full
            ">
              0
            </span>
          </div>

        </div>
      </div>

      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroImg})` }} ></div>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <div className="relative z-10 text-center px-6">
        <h1 className="text-white font-thin tracking-widest text-4xl sm:text-6xl lg:text-8xl mb-4">
          {title}
        </h1>

        <p className="text-gray-200 tracking-[0.3em] text-xs sm:text-sm uppercase mb-12 opacity-80">
          {subtitle}
        </p>

        <a href="#products"   className="border border-white text-white
            text-xs md:text-sm uppercase tracking-[0.25em]
            py-4 px-10 inline-block
            transition-all duration-500 ease-out
            hover:bg-white hover:text-black
          ">
          Discover Collection
        </a>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg  className="w-6 h-6 text-white opacity-70"  fill="none"   stroke="currentColor"   viewBox="0 0 24 24" >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
