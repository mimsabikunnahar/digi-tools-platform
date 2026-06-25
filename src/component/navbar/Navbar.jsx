import React from 'react';
import Links from './Links';
// list json
const navLinks = [
  {
    "id": 1,
    "name": "Products",
    "url": "https://example.com/products",
    "path": "/products",
    "resourceId": "products"
  },
  {
    "id": 2,
    "name": "Features",
    "url": "https://example.com/features",
    "path": "/features",
    "resourceId": "features"
  },
  {
    "id": 3,
    "name": "Pricing",
    "url": "https://example.com/pricing",
    "path": "/pricing",
    "resourceId": "pricing"
  },
  {
    "id": 4,
    "name": "Testimonials",
    "url": "https://example.com/testimonials",
    "path": "/testimonials",
    "resourceId": "testimonials"
  },
  {
    "id": 5,
    "name": "FAQ",
    "url": "https://example.com/faq",
    "path": "/faq",
    "resourceId": "faq"
  }
]






const Navbar = ({item}) => {


  // font style

  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm p-5">
  <div className="flex-1">
    <h1 className='fontStyle text-[30px]'>DigiTools</h1>
        </div>
        <div className="flex-1">
         <ul className="menu menu-horizontal px-1 gap-2">
            {navLinks.map((route) => (
              <Links key={route.id} route={route} />
            ))}
          </ul>
        </div>
       
        {/* cart */}
  <div className="flex-none mx-3">
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <div className="indicator">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /> </svg>
                <span className="badge badge-sm indicator-item bg-red-700 text-white">{item}</span>
        </div>
      </div>
      <div
        tabIndex={0}
        className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
        <div className="card-body">
          <span className="text-lg font-bold">8 Items</span>
          
        </div>
      </div>
    </div>
    
        </div>
        <div className='flex justify-around gap-5'>
          <button className='btn'>Login</button>
          <button className='btn bg-transparent bg-gradient-to-r from-[#4f39f6] to-[#9514fa] text-white font-bold rounded-full p-5'>Get Started</button>
        </div>
</div>
    </div>
  );
};

export default Navbar;