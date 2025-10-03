import React from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import Category from '../Category/Category'
import Value from '../Value/Value'
import Products from '../Products/Products'
import Discount from '../Discount/Discount'
import Process from '../Process/Process'
import Testimonial from '../Testimonial/Testimonial'
import Footer from '../Footer/Footer'

const Home = () => {
    return (
        <div>
            <Hero />
            <Category/>
            <Value/>
            <Products/>
            <Discount/>
            <Process/>
            <Testimonial/>
        </div>
    )
}

export default Home