import React, { use, useState } from 'react';
import Available from './Available';
import SelectedItem from './SelectedItem';

 


const Products = ({ productsPromise, item, setItem }) => {
  console.log(productsPromise);
  const products = use(productsPromise);
  console.log(products, 'products');

  const [selectedItem, setSelectedItem] = useState([]);

  const [selectedType, setSelectedType] = useState("product");
  


   
  return (
    <div>
      <div className='flex flex-col items-center text-center gap-2 my-5'>
        <div>
            <h1 className='font-bold text-2xl'>Premium Digital Tools</h1>
      <p className='text-[#627382]'>Choose from our curated collection of premium digital products designed <br />
        to boost your productivity and creativity.</p>
      </div>
      <div className='flex gap-4'>
          <button onClick={() => setSelectedType("product")}
            className={`btn rounded-full p-4 ${selectedType === "product" ? "bg-transparent bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white" : "bg-white btn-gradient text-[#9514fa]"}`}>Product</button>
       
          <button onClick={()=>setSelectedType("cart")}
            className={`btn rounded-full ${selectedType === "cart" ? "bg-transparent bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white" : "bg-white btn-gradient text-[#9514fa]"}`}>Cart({item})
          </button>
           </div>
        <div >
          {selectedType === "product" ? 
            <Available products={products} item={item} setItem={setItem} selectedItem={selectedItem} setSelectedItem={setSelectedItem} />
            : 
           <SelectedItem products={products} item={item} setItem={setItem} selectedItem={selectedItem} setSelectedItem={setSelectedItem} />
}
          
          </div>
      </div>
     
    </div>
  );
};

export default Products;
