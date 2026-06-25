import React from 'react';
import Cards from './Cards';
const Available = ({ products, item, setItem, selectedItem, setSelectedItem }) => {
  
  return (
    <div className='grid grid-cols-2 md:grid-cols-3 gap-5 items-start mx-10 my-3'>
      {
        products.map((product, index) => 
        <Cards key={index} item={item} setItem={setItem} product = {product} selectedItem={selectedItem} setSelectedItem={setSelectedItem} />)
      }
      
    </div>
  );
};

export default Available;