import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Category from "../components/Category/Category"
import Category2 from "../components/Category/Category2";
import Services from "../components/Services/Services";
import Banner from "../components/Banner/Banner";
import REDNShoe from "../assets/category/REDNShoe.png"
import Products from "../components/Products/Products"
import BalShoe from "../assets/category/ynikeShoe.png"
import Blogs from "../components/Blogs/Blogs";
import Partners from "../components/Partners/Partners";
import Footer from "../components/Footer/Footer";
import OPopup from "../components/Popup/OPopup";
import SPopup from "../components/Popup/SPopup";
import AOS from "aos";
import "aos/dist/aos.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const BannerData = {
  discount: "30% OFF",
  title: "Fine Smile",
  date: "10 Jan to 29 Jan",
  image: REDNShoe,
  title2: "Air Solo Bass",
  title3: "Winter Sale",
  title4: "Lorem ipsum dolor sit amet condectetur adipisicting elit, Eaque reiciendis",
  bgColor: "#70000C",
};
const Banner2Data = {
  discount: "30% OFF",
  title: "Fine Smile",
  date: "10 Jan to 29 Jan",
  image: BalShoe,
  title2: "Air Solo Bass",
  title3: "Winter Sale",
  title4: "Lorem ipsum dolor sit amet condectetur adipisicting elit, Eaque reiciendis",
  bgColor: "#46162C",
};

const Home = () => {
 const [orderPopup, setOrderPopup] = React.useState(false);
 const [signPopup, setSignPopup] = React.useState(false);

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };
  const handleSignPopup = () => {
    setSignPopup(!signPopup);
  };
  React.useEffect(()=> {
    AOS.init(
      {
        duration: 800,
        easing: "ease-in-sine",
        delay: 100,
        offset: 100,
      }
    );
    AOS.refresh();
  }, []);
  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200 overflow-hidden">
      <Navbar handleOrderPopup={handleOrderPopup} handleSignPopup={handleSignPopup}/>
          <div className="px-4 sm:px-6 lg:px-8">

      <Hero />
      <Category />
      <Category2 />
      <Services />
      <Banner data={BannerData}/>
      <Products />
      <Banner data={Banner2Data}/>
      <Blogs/>
       </div>
      <Partners />
      <Footer />
      <OPopup orderPopup = {orderPopup} handleOrderPopup={handleOrderPopup}/>
      <SPopup signPopup = {signPopup} handleSignPopup={handleSignPopup}/>

    </div>
  )
}

export default Home