import React from 'react'
import { IoIosArrowForward } from "react-icons/io";

const Footer = () => {
    return (
        <footer className='bg-zinc-100 py-20'>
            <div className=' flex flex-wrap gap-y-12 max-w-[1200px] mx-auto px-10  gap-x-10 '>
                <div className='flex-1 basis-[300px] '>
                    <a href='#' className='text-3xl font-bold'>
                        Gr<span className='text-orange-500'>O</span>cify
                    </a>
                    <p className='text-zinc-600 mt-6 max-w-[350px]'>
                        Bred for a high content of beneficial substances. Our products are all fresh and healthy.
                    </p>
                    <p className='text-zinc-800 mt-6'>
                        2025 &copy;  All Right Reserved
                    </p>
                </div>

                <ul className='sm:flex-1' >
                    <li>
                        <h5 className='text-zinc-800 text-2xl font-bold'>Company</h5>
                    </li>
                    <li className='mt-6'>
                        <a href='#' className='text-zinc-800 hover:text-orange-500' >About</a>
                    </li>
                    <li className='mt-6'>
                        <a href='#' className='text-zinc-800 hover:text-orange-500' >FAQ'S</a>
                    </li>
                </ul>

                <ul className='flex-1'>
                    <li>
                        <h5 className='text-zinc-800 text-2xl font-bold'>Support</h5>
                    </li>
                    <li className='mt-6'>
                        <a href='#' className='text-zinc-800 hover:text-orange-500' >Support center</a>
                    </li>
                    <li className='mt-6'>
                        <a href='#' className='text-zinc-800 hover:text-orange-500' >Feedback</a>
                    </li>
                    <li className='mt-6'>
                        <a href='#' className='text-zinc-800 hover:text-orange-500' >Contact Us</a>
                    </li>
                </ul>

                <div className='flex-1'>
                    <ul>
                        <li>
                            <h5 className='text-zinc-800 text-2xl font-bold'>Stay Connected</h5>
                        </li>

                        <p className='mt-6 text-zinc-600'>
                            Question Or Feedback?<br />
                            We'd Love To Hear From You.
                        </p>

                        <div className=' flex bg-white mt-6 rounded-lg'>
                            <input name='email' type='email' placeholder='Email' id='email' autoComplete='off' className='h-[5vh] pl-4  flex-1 focus:outline-none ' />
                            <button className='bg-gradient-to-b from-orange-400 to-orange-500 p-2 text-white rounded-lg text-2xl hover:to-orange-600 cursor-pointer'>
                                <IoIosArrowForward />
                            </button>
                        </div>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default Footer 