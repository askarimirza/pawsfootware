import React from 'react'
import Image1 from "../../assets/category/NewBShoe.png"
import Image2 from "../../assets/category/GreenPShoe.png"
import Image3 from "../../assets/category/BalShoe.png"
import Button from '../Shared/Button'
import LogoWhite from "../../assets/Logo/logoWhite.png"
import { Link } from "react-router-dom";

const Category = () => {
  return (
    <div className="py-8">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/*first col*/}
            <div className="sm:col-span-2 py-10 pl-5 bg-gradient-to-br  from-New-blue to-New-blue/70 text-white rounded-3xl relative h-[320px] flex items-end">
              <div >
                <div className="mb-4 ">
                  <img src={LogoWhite} alt="" className="w-9 mb-3"/>
                  <p className="text-xl font-semibold mb-[5px]">BRAND DEALS</p>
                  <p className="text-4xl xl:text-5xl font-bold opacity-40 mb-5 ">NEW BALANCE</p>
                  <Link to="/BlueS">
                  <Button text="Browse" bgColor={"bg-white"} textColor={"text-New-blue"}/>
                  </Link>
                </div>
              </div>
              <img src={Image1} alt="" 
              className="w-[300px] right-[20px] absolute bottom-10 drop-shadow-[-8px_4px_6px_rgba(0,0,0,.4)]"
              />
            </div>
            {/*second col*/}
            <div className="py-10 pl-5 bg-gradient-to-br from-puma-green  to-puma-green/70 text-white rounded-3xl relative h-[320px] flex items-end">
              <div >
                <div className="mb-4 ">
                  <img src={LogoWhite} alt="" className="w-9 mb-3"/>
                  <p className="text-xl font-semibold mb-[4px]">BRANDS DEALS</p>
                  <p className="text-4xl xl:text-5xl font-bold opacity-20 mb-5 ">PUMA</p>
                  <Link to="/GreenS">
                  <Button text="Browse" bgColor={"bg-white"} textColor={"text-puma-green"}/>
                  </Link>
                </div>
              </div>
              <img src={Image2} alt="" 
              className="w-[260px] sm:w-[230px] right-[5px] absolute bottom-30 drop-shadow-[-8px_4px_6px_rgba(0,0,0,.4)]"
              />
            </div>
            {/*third col*/}
            <div className="py-10 pl-5 bg-gradient-to-br from-Bal-cream to-Bal-cream/70 text-white rounded-3xl relative h-[320px] flex items-end">
              <div >
                <div className="mb-4 ">
                  <img src={LogoWhite} alt="" className="w-9 mb-3"/>
                  <p className="text-2xl font-semibold mb-[4px]">BRAND DEALS</p>
                  <p className="text-4xl sm:text-3xl xl:text-5xl font-bold opacity-80 mb-5 whitespace-nowrap ">BALENCIAGA</p>
                  <Link to="/CreamS">
                  <Button text="Browse" bgColor={"bg-white"} textColor={"text-Bal-cream"}/>
                  </Link>
                </div>
              </div>
              <img src={Image3} alt="" 
              className="w-[200px] right-[0px] absolute bottom-15 drop-shadow-[-8px_4px_6px_rgba(0,0,0,.4)]"
              />
            </div>
           </div>
        </div>
    </div>
  )
}

export default Category