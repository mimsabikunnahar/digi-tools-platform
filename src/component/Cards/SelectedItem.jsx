import React from 'react';
import { ShoppingCart } from 'lucide-react';
import Carts from './Carts';
import { Toaster as ToastContainer, toast } from 'sonner';
const SelectedItem = ({ item, setItem, setSelectedItem, selectedItem }) =>
 
{
  console.log(selectedItem);
  // remove Item
  const handleRemove = (product) =>{
    console.log(product, 'product');
     
    const filteredItem = selectedItem.filter(
      (selectedItem) => selectedItem.title != product.title
    )
    console.log(filteredItem);
    setSelectedItem(filteredItem);
    setItem(item - 1);
 
  }
  // proceed
  const handleProceed = () => {
     toast.success("🎉 Thank you for your purchase! Your checkout is complete.");
    setSelectedItem([]);   
    setItem(0); 
    
  };


  const totalPrice = selectedItem.reduce((sum, itemPrice) =>
    sum + itemPrice.price, 0);
  

return (
    <div>
      {selectedItem.length == 0 ?
          <div className='flex flex-col items-center justify-center text-center my-8 text-[#627382]'>
        <ShoppingCart className='w-10 h-10'  />
      <h2 >Oops! Nothing here… Browse our collection and fill your cart 🎁</h2>
        </div> :
        <div>
          <h1>Your Cart</h1>
          <div>
            {
              selectedItem.map((product, index) => 
                <Carts key={index} product={product} handleRemove={handleRemove} />
              )
           }
          </div>
          <div>
            <div className='flex justify-between px-3'>
              <h3 className='text-xl font-bold text-[#4f39f6]'>Total:</h3>
            <p className='text-[#9514fa] font-semibold'>${totalPrice}</p>
          </div>
          <button onClick={handleProceed}
            className='btn rounded-full w-full bg-transparent bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white'>Proceed To Checkout</button>
          </div>
          
      </div>
    }
    <ToastContainer position='top-right' />
    </div>
  );
};

export default SelectedItem;
