import React from 'react'
import Heading from '../Shared/Heading'
//import images
import blog1 from '../../assets/Blogs/blog1.jpg'
import blog2 from '../../assets/Blogs/blog2.jpg'
import blog3 from '../../assets/Blogs/blog3.jpg'

const BlogData = [
{
    title: "Latest Sneakers",
    subtitle: "Explore the latest sneakers at Campus Shoes, featuring trendy styles like chunky, high-top, retro, and low-top sneakers. With fresh colors like olive green, dark brown, black, and white, these sneakers offer style, comfort, and versatility for 2025.",
    published: "Jan 20, by Nazz",
    image: blog1,
    aosDelay: "0",
},
{
    title: "Latest Sneakers",
    subtitle: "Explore the latest sneakers at Campus Shoes, featuring trendy styles like chunky, high-top, retro, and low-top sneakers. With fresh colors like olive green, dark brown, black, and white, these sneakers offer style, comfort, and versatility for 2025.",
    published: "Jun 16, by Askari",
    image: blog2,
    aosDelay: "200",
},
{
    title: "Latest Sneakers",
    subtitle: "Explore the latest sneakers at Campus Shoes, featuring trendy styles like chunky, high-top, retro, and low-top sneakers. With fresh colors like olive green, dark brown, black, and white, these sneakers offer style, comfort, and versatility for 2025.",
    published: "May 25, by Nazz",
    image: blog3,
    aosDelay: "400",
},
];


const Blogs = () => {
  return (
    <div className="my-12">
        <div className="container">
            {/*Header Section */}
            <Heading title="Recent News" subtitle="Explore Our Blogs"/>
            {/*Blog section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 gap-y-8 sm:gap-4 md:gap-7">
            {/*BlogCard Section */}
            {BlogData.map((data) => (
                <div data-aos="fade-up" data-aos-delay={data.aosDelay} key={data.title} className="bg-white dark:bg-gray-900">
                    {/*Image Section */}
                    <div className="overflow-hidden rounded-2xl mb-2">
                        <img src={data.image} alt="Blog" 
                        className="w-full h-[220px] object-cover rounded-2xl hover:scale-105 duration-500"
                        />
                    </div>
                    {/*Content Setion */}
                    <div className="space-y-2">
                        <p className="text-xl text-gray-500">{data.published}</p>
                        <p className="font-bold line-clamp-1">{data.title}</p>
                        <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">{data.subtitle}</p>
                    </div>
                </div>
            ))}
        
            </div>
        </div>
    </div>
  )
}

export default Blogs