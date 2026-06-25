import React from 'react';


const Carts = ({ product, handleRemove }) => {
  console.log(product);



  return (
   
       <div className='flex justify-between gap -10 bg-[#f9fafc] w-250 rounded-2xl p-4 my-5'>
      <div className='flex justify-center gap-3'>
          <div>
        <img src={product.image} alt="" className='w-20 h-20' />
      </div>
      <div className='my-5 items-start'>
           <h1 className='font-bold text-xl'>{product.title}</h1>
      <p>${product.price}</p>
      </div>
      </div>
      <div>
        <h2 onClick={()=> handleRemove(product)}
          className='btn font-bold text-red-700'>Remove</h2>
      </div>
    </div>

      

  

    
    
    
       
  );
};

export default Carts;