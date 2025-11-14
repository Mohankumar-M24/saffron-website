import React from "react";
import img1 from "../assets/safron-many.jpg";
import img2 from "../assets/1.jpg";
import img3 from "../assets/three.jpg";
import bgImage from "../assets/mid.jpg"; 


  const products = [
  { id: 1, name: "Indian Saffron", price: "$240", weight : "5gm", image: img3, tag: "Best Seller" },
  { id: 2, name: "Spain Saffron", price: "$200", weight : "3gm", image: img1, tag: "" },
  { id: 3, name: "Kashmiri Saffron", price: "$150", weight : "2gm",  image: img2, tag: "New" },
    ];

export default function ProductGrid() {
  return (
    <section id="products" className="relative py-24 bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${bgImage})` }}>

      <div className="absolute inset-0 bg-black/70"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-serif text-white tracking-widest uppercase">
            Our Products
          </h2>
              <div className="w-24 h-1 bg-saffron-gold mx-auto rounded-full mt-4"></div>
        </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {products.map((item) => (
            <div key={item.id} className="group bg-white shadow-lg rounded-lg overflow-hidden transition-all duration-500 hover:shadow-2xl">
              
              <div className="relative h-72 w-full overflow-hidden">
                <img src={item.image} alt={item.name} 
                  className="h-full w-full object-cover  transition-transform duration-500 ease-out group-hover:scale-110" />
                
                <div className="absolute inset-0 flex items-center justify-center  bg-black/40  opacity-0 group-hover:opacity-100 transition-opacity duration-300">
       <button className="bg-white text-saffron-dark text-xs font-bold uppercase tracking-widest py-3 px-6 rounded-full hover:bg-gray-200 transition-colors">
                    Add to Cart
                  </button>
                </div>

                {item.tag && (
                  <span className="absolute top-4 left-4 bg-saffron-gold text-white text-xs font-bold uppercase px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                )}
              </div>
              
              <div className="p-6 text-center">
                <h3 className="text-2xl font-serif text-saffron-dark mb-2"> {item.name}   </h3>
                
                <p className="text-xl font-bold text-saffron-red"> {item.price}   <span className="text-sm font-medium text-gray-400 ml-2">
                    / {item.weight}
                  </span>
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}