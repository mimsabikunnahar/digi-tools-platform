import React  from 'react';
import { TiTick } from "react-icons/ti";

const PricingCard = ({ pricing, active, onClick }) => {
  console.log(pricing);



  return (
    
   <div
      onClick={onClick}
      className={`rounded-lg shadow-md cursor-pointer p-5 
        ${active 
          ? "bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white" 
          : "bg-[#f9fafc] text-black"
        }`}
    >
      <div className="flex flex-col items-start space-y-2">
        <h1 className="text-2xl font-bold">{pricing.title}</h1>
        <p className={`${active ? "text-white" : "text-[#627382]"}`}>
          {pricing.subtitle}
        </p>
        <h2>
          <span className="text-3xl font-bold">${pricing.price}</span>
          <span>/{pricing.period}</span>
        </h2>

        <div>
          {pricing.features.map((feature, i) => (
            <div key={i} className="flex gap-2 items-center">
              <span className="text-green-500"><TiTick /></span>
              <p className={`${active ? "text-white" : "text-[#627382]"}`}>
                {feature}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <button
          className={`btn my-2 rounded-full w-full 
            ${active 
              ? "bg-white text-[#4f39f6]"   
              : "bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white"
            }`}
        >
          {pricing.buttonText}
        </button>
      </div>
    </div>
  );
};

export default PricingCard;


