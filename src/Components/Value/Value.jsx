import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import Basket from "../../assets/basket-full-vegetables.png"

const Value = () => {
    const leftvalues = value.slice(0, 2).map(item => {
        return (
            <div key={item.id} className='flex md:flex-row-reverse items-center gap-7'>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>

                <div className='md:text-right'>
                    <h3 className='text-zinc-800 text-3xl font-bold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })


    const rightvalues = value.slice(2).map(item => {
        return (
            <div key={item.id} className='flex  items-center gap-7'>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full'>
                        {item.icon}
                    </span>
                </div>

                <div className=''>
                    <h3 className='text-zinc-800 text-3xl font-bold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })

    return (
        <section>
            <div className='max-w-[1200px] mx-auto px-10 py-20'>
                <Heading highlight='Our' heading='Value' />

                <div className='md:flex-row grid md:grid-cols-2  lg:grid-cols-3 gap-15 md:gap-5 mt-15'>
                    {/* Left Values */}
                    <div className='md:min-h-100 gap-15 flex flex-col justify-between' >
                        {leftvalues}
                    </div>

                    <div className='hidden lg:flex'>
                        <img src={Basket} />
                    </div>
                    {/* Right Values */}
                    <div className='md:min-h-100 gap-15 flex flex-col justify-between'>
                        {rightvalues}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Value

const value = [
    {
        id: 1,
        title: 'Trust',
        para: 'We earn your trust with every delivery by committing to unparalleled freshness,  and service that always puts you first.',
        icon: <FaHeart />
    },
    {
        id: 2,
        title: 'Always Fresh',
        para: 'Always Fresh Grocify is the smart way to get fresh, high-quality groceries delivered to your door.',
        icon: <FaLeaf />
    },
    {
        id: 3,
        title: 'Food Safety',
        para: 'Proper food handling, storage, and waste disposal are essential for maintaining a healthy and hygienic work environment.',
        icon: <FaShieldAlt />
    },
    {
        id: 4,
        title: '100% Organic',
        para: 'Your online destination for 100% certified organic groceries, hand-picked and delivered fresh to your door.',
        icon: <FaSeedling />
    },
]