import Navbar from './component/navbar/Navbar'
import Banner from './component/Banner/Banner'
import Ribbon from './component/Banner/Ribbon'
import Products from './component/Cards/Products'
import Pricing from './component/pricingCard/Pricing'
import './App.css'
import { Suspense, useState } from 'react'


// fetch data
const fetchProducts = async () => {
  const res = await fetch("/product.json");
  return res.json();
}
const fetchPricing = async () => {
  const res = await fetch("/pricing.json");
  return res.json();
}


function App() {
  const productsPromise = fetchProducts();
  
  const pricingPromise = fetchPricing();

  const [item, setItem] = useState(0);

  return (
    <>
      <Navbar item = {item} />
      <Banner />
      <Ribbon />
      <Suspense fallback = {<span className="loading loading-infinity loading-xl"></span>}>
        <Products item={item} setItem={setItem} productsPromise={productsPromise} />
      </Suspense>
      <Suspense>
        <Pricing pricingPromise={ pricingPromise} />
      </Suspense>
    </>
  )
}

export default App
