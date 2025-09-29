import React from 'react';
import { MdDescription } from 'react-icons/md';
import Slider from "react-slick";
import Image1 from "../../assets/hero/blueShoe.png"
import Image2 from "../../assets/category/greenShoe.png"
import Image3 from "../../assets/category/yellowShoe.png"
import Button from '../Shared/Button';
import { Link } from "react-router-dom";

const HeroData = [
  {
    id: 1,
    img: Image1,
    subtitle: "PAW Presents",
    title: "The Best Deals",
    title2: "Air Jordan", 
  },
  {
    id: 2,
    img: Image2,
    subtitle: "PAW Presents",
    title: "The Best Deals",
    title2: "Air Jordan",
  },
  {
    id: 3,
    img: Image3,
    subtitle: "PAW Presents",
    title: "The Best Deals",
    title2: "Air Jordan",
  },
]

const Hero = () => {
  
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    // autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
    <div className="container">
      <div className="overflow-hidden rounded-3xl min-h-[550px] sm:min-h-[650px] hero-bg-color flex justify-center items-center">
        <div className="container pb-8 sm:pb-0 ">
        {/* Hero section */}
        <Slider {...settings}>
      {HeroData.map((data) => (
        <div key={data.id}>
          <div className="relative grid grid-cols-1 sm:grid-cols-2">
            {/* text content */}
            <div className="flex flex-col justify-center gap-4 sm:pl-3 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-0 whitespace-nowrap">
              <h1 data-aos="zoom-out" data-aos-duration="500" data-aos-once="true" className="text-2xl sm:text-6xl lg:text-2xl font-bold">{data.subtitle}</h1>
              <h1 data-aos="zoom-out" data-aos-duration="500" data-aos-once="true" className="text-5xl sm:text-6xl lg:text-7xl font-bold ">{data.title}</h1>
              <h1 data-aos="zoom-out" data-aos-duration="500" data-aos-once="true" className="text-5xl uppercase text-white dark:text-white/5 sm:text-[80px] md:text-[100px] xl:text-[150px] font-bold ">{data.title2}</h1>
              <div data-aos="fade-up" data-aos-offset="0" data-aos-duration="500" data-aos-delay="300">
                <Link to="/HeroS">
                <Button text="Shop Now" bgColor="bg-primary" textColor="text-white"/>
                </Link>
              </div>
            </div>

            {/* image section */}
            <div className="order-1 sm:order-2 relative z-10">
              <div data-aos="zoom-in" data-aos-once="true" className="relative z-10">
              <img
                src={data.img}
                alt=""
                className="w-[500px] h-[500px] sm:h-[450px] sm:w-[450px] sm:scale-105 lg:scale-120 object-contain mx-auto drop-shadow-[-8px_4px_6px_rgba(0,0,0,.4)] relative z-40 rotate-330"
              />
              </div>
            </div>
          </div>
        </div>
      ))}
    </Slider>

        </div>
      </div>
    </div>
  );
}

export default Hero;
