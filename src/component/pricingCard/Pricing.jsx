import React, { use, useState } from 'react';
import PricingCard from './PricingCard';

const Pricing = ({pricingPromise}) => {
   const pricings = use(pricingPromise);
  console.log(pricings);

  const [active, setActive] = useState(null);
  

  return (
    <div className='text-center items-center my-5 mx-5'>
      <div className='mb-5'>
        <h1 className='text-4xl font-bold'>Simple, Transparent Pricing</h1>
      <p className='text-[#627382]'>Choose the plan that fits your needs.Upgrade or downgrade anytime.</p>
      </div>
      <div className='grid grid-cols-3 gap-5 mx-5 items-stretch "'>
        {
          pricings.map((pricing, index) =>
            <PricingCard key={index} pricing={pricing}  active={active === index}   
            onClick={() => setActive(index)} />
          )
        }
    </div>
    </div>
  );

};

export default Pricing;