import React, { useState } from 'react';
import Features from './Features';
import { Toaster as ToastContainer, toast } from 'sonner';

const Cards = ({ product, item, setItem, setSelectedItem, selectedItem }) => {
  console.log(product, 'product');




  // item handle
  const handleItem = () => {
    
    setItem(item + 1);
    toast.success("Product view selected 🎉");
    console.log('add to cart');
    setBuy(true);
 setSelectedItem([...selectedItem, product]);
 }
  // button handle
  const [buy, setBuy] = useState(false);

 const { title, description, price, priceType, features, image, badge } = product;
  
  let badgeColor = (badge) => {
    if (badge === "Best Seller") {
      return "bg-[#fef3c6] text-[#bb4d00]";
    }
    else if (badge === "Popular"){
       return"bg-[#e1e7ff] text-[#4f39f6]"
    }
    else {
   return"bg-[#dbfce7] text-[#0a883e]"
    }
  }

  return (
    <div className=' border-[#f2f2f2] rounded-2xl border-2 px-5 pb-10 pt-2 relative'>
      <div className='pl-6 items-end absolute top-4 right-4'>
        <button className={`btn rounded-full ${badgeColor(badge)}`}>{badge}</button>
      </div>
      <div className='flex flex-col items-start mt-15'>
        <div>
          <img src={image} alt=""  className='w-10 h-10'/>
        </div>
        <h1 className='text-2xl font-bold'>{title}</h1>
        <p className='text-[#627382]'>{description}</p>
        <p><span className='text-xl font-bold'>${price}</span>
          <span className='text-[#627382]'>{priceType}</span>
        </p>
          <div className='mt-5'>
        {
          features.map((feature, index) =>
          <Features key={index} feature={feature} /> )
        }
      </div>
      </div>
     
      <div className='mt-5'>
        <button onClick={handleItem} disabled = {buy}
          className='btn btn-primary w-full rounded-full'> {buy === true ? "Added to Cart" : "Buy Now"}</button>
      </div>
      <ToastContainer position='top-right' />
    </div>

  );
};

export default Cards;