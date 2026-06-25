import React from 'react';
import user from './../../../assets/user.png';
import packageImage from './../../../assets/package.png';
import rocket from './../../../assets/rocket.png';
const Steps = () => {
  return (
    <div className='bg-[#f9fafc] p-5 '>
      <div className='text-center'>
        <h1 className='text-3xl font-bold'>Get Started in 3 Steps</h1>
      <p className='text-[#627382]'>Start using premium digital tools in minutes, not hours.</p>
      </div>
      <div className='grid grid-cols-3 gap-5 my-5'>
        
        
        <div className='bg-white rounded-2xl px-3 py-8 flex flex-col items-center text-center relative'>
  
  <button className='btn btn-circle bg-gradient-to-r from-[#4f39f6] to-[#9514fa] absolute top-3 right-3'>
    01
  </button>

  
  <div className='flex justify-center'>
    <img src={user} alt="" className='bg-purple-300 rounded-full p-4' />
  </div>

  <h2 className='font-bold mt-3'>Create Account</h2>
  <p className='text-[#627382]'>
    Sign up for free in seconds. No credit card required to get started.
  </p>
</div>

        
          <div className='bg-white rounded-2xl px-3 py-8 flex flex-col items-center text-center relative'>
         <button className='btn btn-circle bg-gradient-to-r from-[#4f39f6] to-[#9514fa] absolute top-3 right-3'>02</button>
          <div>
             <div className='flex justify-center'>
<img src={packageImage} alt="" className='bg-purple-300 rounded-full p-4' />
            </div>
         
          <h2 className='font-bold'>Choose Products</h2>
          <p className='text-[#627382]'>Browse our catalog and select the tools
that fit your needs..</p>
        </div>
        </div>
        
      <div className='bg-white rounded-2xl px-3 py-8 text-center relative'>
 
  <button className='btn btn-circle bg-gradient-to-r from-[#4f39f6] to-[#9514fa] absolute top-3 right-3'>
    03
  </button>

 
  <div className='flex justify-center'>
    <img src={rocket} alt="" className='bg-purple-300 rounded-full p-4' />
  </div>

  <h2 className='font-bold mt-3'>Start Creating</h2>
  <p className='text-[#627382]'>
    Download and start using your premium tools immediately.
  </p>
</div>
     </div>
    </div>
  );
};

export default Steps;