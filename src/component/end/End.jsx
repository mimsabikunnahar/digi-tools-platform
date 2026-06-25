import React, { useState } from 'react';

const End = () => {
  const [active, setActive] = useState("explore");
  return (
    <div className='bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white w-full h-70 pt-20 items-center text-center'>
      <h1 className='font-bold text-4xl'>Ready to Transform Your Workflow?</h1>
      <p>Join thousands of professionals who are already using Digitools to work smarter. <br />
        Start your free trial today.</p>
      <div className=' my-3'>
        <button onClick={()=> setActive("explore")}
          className= {`btn rounded-full p-5 mr-5 ${active === "explore" ? "bg-transparent bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white" : "bg-white btn-gradient text-[#9514fa]"}`}>Explore Products</button>
        <button onClick={()=> setActive("view")}
           className= {`btn rounded-full p-5 ${active === "view" ? "bg-transparent bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white" : "bg-white btn-gradient text-[#9514fa]"}`}>View Pricing</button>
      </div>
      <p>14-day free trial • No credit card required • Cancel anytime</p>
    </div>
  );
};

export default End;