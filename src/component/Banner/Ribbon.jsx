import React from 'react';

const Ribbon = () => {
  return (
    <div className='bg-transparent bg-gradient-to-r from-[#4f39f6] to-[#9514fa] p-6 flex justify-center gap-35'>
      <div>
          <h1 className='text-6xl font-bold text-white'>50K+</h1>
        <p className='text-white'>Active Users</p>
        </div>
          <div className='flex gap-30'>
         <div className="md:block w-0.5 h-20 bg-white/30"></div>
        <div>
          <h1 className='text-6xl font-bold text-white'>200+</h1>
        <p className='text-white'>Premium Tools</p>
        </div>
          <div className="md:block w-0.5 h-20 bg-white/30"></div>
      </div>
     <div>
          <h1 className='text-6xl font-bold text-white'>4.9</h1>
        <p className='text-white'>Rating</p>
      
    </div>
    
    </div>
  );
};

export default Ribbon;