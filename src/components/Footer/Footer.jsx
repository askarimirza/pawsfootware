import React from 'react'
import Logo from '../../assets/Logo/logo.png'
import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow, FaMobileAlt } from 'react-icons/fa';

const FooterLinks = [
    {
        title: "Home",
        link: "/#",
    },
    {
        title: "About",
        link: "/#About",
    },
    {
        title: "Contact",
        link: "/#Contact",
    },
    {
        title: "Blog",
        link: "/#Blog",
    },
];

const Footer = () => {
  return (
    <div className="dark:bg-gray-950">
        <div className="container ">
            <div className="grid md:grid-cols-3 pb-20 pt-5">
                {/*Company Details*/}
                <div className="py-8 px-4">
                    <a href="#" className=""><img src={Logo} alt="" className="w-12  left-10 " /></a>
                    <p className="text-gray-600 dark:text-white/70 lg:pr-24 pt-3">The Paw Footwares presents best deals on various shoe brands</p>
                    <p className="text-primary font-semibold tracking-widest text-xl uppercase sm:text-2xl mt-4">Creators :</p>
                    <a href="#" target="_blank" className="inline-block bg-primary/90 text-white py-2 px-4 mt-4 text-sm rounded-full">Team Details</a>
                </div>
                {/*Footer Links*/}
                <div className="col-span-2 grid grid-cols-2 sm:grid-cols-3 md:pl-10">
                    <div className="py-8 px-4">
                        <h1 className="text-xl font-bold sm:text-left mb-3">Important Links</h1>
                        <ul className="space-y-3">
                            {
                                FooterLinks.map((data, index) => (
                                  <li key={index}>
                                    <a href={data.link} className="text-gray-600 dark:text-gray-400 hover:dark:text-white hover:text-black  duration-300">{data.title}</a>
                                  </li>  
                                ))
                            }
                        </ul>
                    </div>
                    {/*Second col links */}
                    <div className="py-8 px-4">
                        <h1 className="text-xl font-bold sm:text-left mb-3">Quicks Links</h1>
                        <ul className="space-y-3">
                            {
                                FooterLinks.map((data, index) => (
                                  <li key={index}>
                                    <a href={data.link} className="text-gray-600 dark:text-gray-400 hover:dark:text-white hover:text-black  duration-300">{data.title}</a>
                                  </li>  
                                ))
                            }
                        </ul>
                    </div>
                    {/*Company Address */}
                    <div className="py-8 px-4 col-span-2 sm:col-auto">
                        <h1 className="text-xl font-bold sm:text-left mb-3">Address</h1>
                        <div>
                            <div className="flex items-center gap-3">
                                <FaLocationArrow />
                                <p>Ahmedabad, Gujarat</p>
                            </div>
                            <div className="flex items-center gap-3 mt-6">
                                <FaMobileAlt />
                                <p>+91 123456789</p>
                            </div>
                            {/*Social links */}    
                            <div className="flex items-center gap-3 mt-6">
                                <a href="#">
                                    <FaInstagram className="text-3xl hover:text-primary duration-300"/>
                                </a>
                                <a href="#">
                                    <FaFacebook className="text-3xl hover:text-primary duration-300"/>
                                </a>
                                <a href="#">
                                    <FaLinkedin className="text-3xl hover:text-primary duration-300"/>
                                </a>
                            </div>  
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer