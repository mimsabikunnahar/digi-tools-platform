import React from 'react';

const Links = ({route}) => {
  return (

      <li className=''>
        <a href={route.url}>{route.name}</a>
      </li>
 
  );
};

export default Links;