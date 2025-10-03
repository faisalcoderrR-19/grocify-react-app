import React from 'react'
import Button from '../Botton/Button'
import Freshfruits from "../../assets/fresh-fruits.png"

const Discount = () => {
    return (
        <section className='bg-zinc-100 bg-no-repeat bg-right bg-contain' style={{ backgroundImage: `url(${Freshfruits})` }} >
            <div className=' md:bg-transparent bg-zinc-100 flex md:flex-row flex-col max-w-[1200px] mx-auto px-10 py-10'>
                <span className='md:text-9xl text-6xl font-bold text-orange-500 transform md:-rotate-90 md:self-center' >20%</span>
                <div className='max-w-[500px]'>
                    <h3 className='md:text-7xl  text-4xl text-zinc-800 font-bold mt-2'>First Order discount!</h3>
                    <p className='text-zinc-600 my-6'>
                        Enjoy an exclusive first order discount on our grocery website! Shop fresh essentials and save big on your first purchase. Fast delivery and quality guaranteed.
                    </p>
                    <Button content="Get a discount" />
                </div>

            </div>
        </section>
    )
}

export default Discount