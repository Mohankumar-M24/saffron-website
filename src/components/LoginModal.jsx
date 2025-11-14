import React from "react";
import loginGif from "../assets/Login.gif";

export default function LoginModal({ open, onClose }) {

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white p-10 rounded-xl text-center shadow-xl max-w-sm w-full" onClick={(e) => e.stopPropagation()} >

        <img src={loginGif} alt="login" className="w-40 mx-auto mb-6" />
              <h2 className="tracking-widest text-lg mb-2">WELCOME</h2>

          <p className="text-gray-600 mb-6">Login or Sign Up to continue</p>
        <button className="bg-black text-white px-6 py-2 rounded-full mb-3 w-full hover:bg-gray-800"> LOGIN </button>

        <button className="border border-black text-black px-6 py-2 rounded-full w-full hover:bg-black hover:text-white transition">
          SIGN UP
        </button>
      </div>
    </div>
  );
}
