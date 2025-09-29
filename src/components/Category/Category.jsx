import React from 'react'
import Image1 from "../../assets/category/blackNShoe.png"
import Image2 from "../../assets/category/ynikeShoe.png"
import Image3 from "../../assets/category/REDNShoe.png"
import Button from '../Shared/Button'
import LogoWhite from "../../assets/Logo/logoWhite.png"
import { Link } from "react-router-dom";


const Category = () => {
  return (
    <div className="py-8">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/*first col*/}
            <div className="py-10 pl-5 bg-gradient-to-br from-black  to-black/70 text-white rounded-3xl relative h-[320px] flex items-end">
              <div >
                <div className="mb-4 ">
                  <img src={LogoWhite} alt="" className="w-9 mb-3"/>
                  <p className="text-xl font-semibold mb-[4px]">BRAND DEALS</p>
                  <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-5 ">SNEAKERS</p>
                  <Button text="Browse" bgColor={"bg-brand-gray"} textColor={"text-black"}/>
                </div>
              </div>
              <img src={Image1} alt="" 
              className="w-[280px] right-[-20px] absolute bottom-0  drop-shadow-[-8px_4px_6px_rgba(0,0,0,.4)]"
              />
            </div>
            {/*second col*/}
            <div className="py-10 pl-5 bg-gradient-to-br from-brand-brown to-brand-yellow/70 text-white rounded-3xl relative h-[320px] flex items-end">
              <div >
                <div className="mb-4 ">
                  <img src={LogoWhite} alt="" className="w-9 mb-3"/>
                  <p className="text-xl font-semibold mb-[4px]">BRAND DEALS</p>
                  <p className="text-4xl xl:text-5xl font-bold opacity-40 mb-5 ">NIKE DUNK</p>
                  <Link to="/YellowS">
                  <Button text="Browse" bgColor={"bg-white"} textColor={"text-brand-brown"}/>
                  </Link>
                </div>
              </div>
              <img src={Image2} alt="" 
              className="w-[280px] right-[-20px] absolute bottom-0  drop-shadow-[-8px_4px_6px_rgba(0,0,0,.4)]"
              />
            </div>
            {/*third col*/}
            <div className="sm:col-span-2 py-10 pl-5 bg-gradient-to-br from-brand-red to-brand-red/70 text-white rounded-3xl relative h-[320px] flex items-end">
              <div >
                <div className="mb-4 ">
                  <img src={LogoWhite} alt="" className="w-9 mb-3"/>
                  <p className="text-xl font-semibold mb-[5px]">BRAND DEALS</p>
                  <p className="text-4xl xl:text-5xl font-bold opacity-40 mb-5 ">AIR JORDAN MAX</p>
                  <Link to="/RedS">
                  <Button text="Browse" bgColor={"bg-white"} textColor={"text-brand-red"}/>
                  </Link>
                </div>
              </div>
              <img src={Image3} alt="" 
              className="w-[280px] right-[20px] absolute bottom-5  drop-shadow-[-8px_4px_6px_rgba(0,0,0,.4)]"
              />
            </div>
          </div>
        </div>
    </div>
  )
}

export default Category