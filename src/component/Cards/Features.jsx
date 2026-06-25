import React from 'react';
import { TiTick } from "react-icons/ti";

const Features = ({feature}) => {
  return (
    <div className='flex justify-baseline gap-0.5 items-baseline'>
      <span className='text-green-500'><TiTick /></span>
      <p className='text-[#627382]'>{feature}</p>
    </div>
  );
};

export default Features;