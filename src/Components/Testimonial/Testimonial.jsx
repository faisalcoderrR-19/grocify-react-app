import React from 'react'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';


import Heading from '../Heading/Heading'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import Custumer1 from "../../assets/customer1.jpg"
import Custumer2 from "../../assets/customer2.jpg"
import Custumer3 from "../../assets/customer3.jpg"
import Custumer4 from "../../assets/customer4.jpg"
import Custumer5 from "../../assets/customer5.jpg"
import { FaStar } from 'react-icons/fa';



const Testimonial = () => {
    return (
        <section>
            <div className='max-w-[1200px] mx-auto  px-10  py-20'>

                <Heading highlight="Custumer" heading="Saying" />

                <div className=' flex justify-end py-5  mt-5 gap-x-3 '>
                    <button className='  custom-prev flex justify-center  text-zinc-800 items-center  text-2xl rounded-lg w-11 h-11
             bg-zinc-100 not-odd  hover:bg-gradient-to-b from-orange-400 to-orange-500 hover:text-white cursor-pointer'>
                        <IoIosArrowBack />
                    </button>

                    <button className=' custom-next flex justify-center items-center text-2xl rounded-lg w-11 h-11
              bg-zinc-100 hover:bg-gradient-to-b from-orange-400 to-orange-500 hover:text-white cursor-pointer '>
                        <IoIosArrowForward />
                    </button>
                </div>

                <Swiper
                    navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
                    breakpoints={{
                        640: { slidesPerView: 1, spaceBetween: 20 },
                        768: { slidesPerView: 2, spaceBetween: 20 },
                        1024: { slidesPerView: 3, spaceBetween: 20 },
                    }}

                    loop={true} modules={[Navigation]} className="mySwiper">

                    {
                        review.map(item => {
                            return ( 
                                <  SwiperSlide  key={item.id} className='bg-zinc-100 rounded-xl p-8'>
                                    <div className='flex gap-5 items-center'>
                                        <div className='w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden '>
                                            <img  src={item.image} className=' w-full h-full' />
                                        </div>
                                        <div>
                                            <h5 className='text-xl font-bold'>{item.name}</h5>
                                            <p className='text-zinc-600'>{item.profession}</p>
                                            <span className='flex text-yellow-400 text-xl mt-2 gap-1'>
                                                {Array.from({ length: item.rating }, (_, index) => (
                                                    <FaStar  key={index} />
                                                ))}
                                            </span>
                                        </div>
                                    </div>

                                    <div className='mt-10 min-h-[18vh]'>
                                        <p className='text-zinc-600'>{item.para}</p>
                                    </div>
                                </SwiperSlide>
                            )
                        })
                    }
                </Swiper>


            </div>
        </section>
    )
}

export default Testimonial

const review = [
    {
        id: 1,
        name: 'Emily Johnson',
        profession: 'Food Blogger',
        rating: 3,
        para: 'FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!',
        image: Custumer1,
    },
    {
        id: 2,
        name: 'David Smith',
        profession: 'Chef',
        rating: '4',
        para: 'As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!',
        image: Custumer2,

    },
    {
        id: 3,
        name: 'Alya Zahra',
        profession: 'Model',
        rating: '5',
        para: 'Shopping online with FreshBasket has saved me so much time. I trust them for my family s weekly groceries—always fresh, affordable, and reliable.',
        image: Custumer3,
    },
    {
        id: 4,
        name: 'Carlos Mendes',
        profession: 'Fitness Coach',
        rating: '4',
        para: 'I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!',
        image: Custumer4,
    },
    {
        id: 5,
        name: 'Natcha Phongchai',
        profession: 'Nutritionist',
        rating: '5',
        para: 'FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch.',
        image: Custumer5,
    },

]