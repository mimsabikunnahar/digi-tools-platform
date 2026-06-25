import React from 'react';
import { CiInstagram } from "react-icons/ci";
import { FaFacebookSquare } from "react-icons/fa";
import { PiXLogoFill } from "react-icons/pi";

const Footer = () => {
  return (
    <div className='bg-[#101727] text-white'>
         <div className=' grid grid-cols-5 gap-5 p-6'>
      <div>
        <h1 className='text-4xl font-bold'>DigiTools</h1>
        <p>Premium digital tools for creators, professionals, and businesses. <br /> Work smarter with our suite of powerful tools.</p>
      </div>
      <div>
        <h3 className='font-bold'>Product</h3>
        <ul>
          <li>Features</li>
          <li>Pricing</li>
          <li>Templates</li>
          <li>Integrations</li>
        </ul>
      </div>
         <div>
        <h3 className='font-bold'>Company</h3>
        <ul>
          <li>About</li>
          <li>Blog</li>
          <li>Careers</li>
          <li>Press</li>
        </ul>
      </div>
         <div>
        <h3 className='font-bold'>Resources</h3>
        <ul>
          <li>Documentation</li>
          <li>Help Center</li>
          <li>Community</li>
          <li>Contact</li>
        </ul>
      </div>
      <div>
        <h3 className='font-bold'>Social Links</h3>
        <div className='flex gap-1'>
          <CiInstagram />
          <FaFacebookSquare />
          <PiXLogoFill />
        </div>
      </div>
      
      </div>
      <div class="border-t border-white w-11/12 ml-10 mr-10"></div>
      <div className='p-5 flex  gap-150'>
        <p className='text-[10px]'>© 2026 Digitools. All rights reserved.</p>
        <div className='flex gap-5'>
          <p className='text-[10px]'>Privacy Policy</p>
        <p className='text-[10px]'>Terms Of Service</p>
        <p className='text-[10px]'>Cookies</p>
        </div>
      </div>
 </div>
  );
};

export default Footer;
