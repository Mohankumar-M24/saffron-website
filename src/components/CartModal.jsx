import React from "react";
import emptyCart from "../assets/Empty-red.gif";

export default function CartModal({ open, onClose }) {

  if (!open) return null; 

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"  onClick={onClose}>

      <div className="bg-white p-10 rounded-xl text-center shadow-xl max-w-sm w-full"  onClick={(e) => e.stopPropagation()}  >
        <img src={emptyCart} alt="empty cart" className="w-40 mx-auto mb-6" />

        <h2 className="tracking-widest text-lg mb-2">    YOUR CART IS EMPTY </h2>

        <p className="text-gray-600 mb-6"> Sign Up To Add Items  </p>

        <button  className="  bg-black text-white    px-6 py-2 rounded-full tracking-wide hover:bg-gray-800 transition ">
          SIGN UP
        </button>
      </div>
    </div>
  );
}
