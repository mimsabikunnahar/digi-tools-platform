import React, { useState } from 'react';
import { MdOutlineNotStarted } from "react-icons/md";
import banner from './../../assets/banner.png';

const Banner = () => {
  const [active, setActive] = useState("explore");
  return (
    <div className='flex justify-between items-center gap-8 mx-20 my-5'>
      <div>
        <button className='px-5 bg-[#e1e7ff] rounded-full text-[#627382]'>New: AI-Powered Tools Available</button>
        <h1 className='text-2xl font-bold'>Supercharge Your
          Digital Workflow</h1>
        <p className='text-[#627382]'>Access premium AI tools, design assets, templates, and productivity
software—all in one place. Start creating faster today.
Explore Products
        </p>
        <div className='flex gap-3 py-5'>
          <button onClick={() => setActive("explore")}
           className= {`btn rounded-full p-5 ${active === "explore" ? "bg-transparent bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white" : "bg-white btn-gradient text-[#9514fa]"}`}>Explore Products</button>
          <button onClick={() => setActive("watch")}
            className= {`btn rounded-full p-5 ${active === "watch" ? "bg-transparent bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white" : "bg-white btn-gradient text-[#9514fa]"}`}>
            <MdOutlineNotStarted />Watch Demo</button>
        </div>
      </div>
      {/* banner img */}
      <div>
        <img src={banner} alt="" />
      </div>
    </div>
  );
};

export default Banner;