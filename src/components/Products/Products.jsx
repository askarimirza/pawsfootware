import React from 'react'
import Heading from '../Shared/Heading'
import ProductCard from '../Products/ProductCard';
import cardwb1 from '../../assets/product/cardwb1.jpg'
import cardwb2 from '../../assets/product/cardwb2.jpg'
import cardwb3 from '../../assets/product/cardwb3.jpg'
import cardwb4 from '../../assets/product/cardwb4.jpg'
import cardwb5 from '../../assets/product/cardwb5.jpg'
import cardwb6 from '../../assets/product/cardwb6.jpg'
import cardwb7 from '../../assets/product/cardwb7.jpg'
import cardwb8 from '../../assets/product/cardwb8.jpg'


const productsData = [
    {
        id: 1,
        img: cardwb1,
        title: "Best Shoe Deals",
        price: "120",
        aosDelay: "0",
    },
     {
        id: 2,
        img: cardwb2,
        title: "Best Shoe Deals",
        price: "120",
        aosDelay: "200",
    },
     {
        id: 3,
        img: cardwb3,
        title: "Best Shoe Deals",
        price: "120",
        aosDelay: "400",
    },
     {
        id: 4,
        img: cardwb4,
        title: "Best Shoe Deals",
        price: "120",
        aosDelay: "600",
    },
]
const productsData2 = [
    {
        id: 1,
        img: cardwb5,
        title: "Best Shoe Deals",
        price: "120",
        aosDelay: "800",
    },
     {
        id: 2,
        img: cardwb6,
        title: "Best Shoe Deals",
        price: "120",
        aosDelay: "1000",
    },
     {
        id: 3,
        img: cardwb7,
        title: "Best Shoe Deals",
        price: "120",
        aosDelay: "1200",
    },
     {
        id: 4,
        img: cardwb8,
        title: "Best Shoe Deals",
        price: "120",
        aosDelay: "1400",
    },
]

const Products = () => {
  return (
    <div>
        <div className="container">
            {/*Header Section */}
            <Heading title="Our Products" subtitle="Explore Our Products"/>
            {/*Body section */}
            <ProductCard data={productsData} />
            <ProductCard data={productsData2} />
        </div>
    </div>
  )
}

export default Products