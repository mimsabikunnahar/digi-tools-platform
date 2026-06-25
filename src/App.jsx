import Navbar from './component/navbar/Navbar'
import Banner from './component/Banner/Banner'
import Ribbon from './component/Banner/Ribbon'
import Products from './component/Cards/Products'
import Pricing from './component/pricingCard/Pricing'
import Steps from './component/pricingCard/started/Steps'
import End from './component/end/End'
import Footer from './component/end/Footer'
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
      <Steps />
      <Suspense>
        <Pricing pricingPromise={pricingPromise} />
      </Suspense>
      <End />
      <Footer />
    </>
  ) 
}

export default App
