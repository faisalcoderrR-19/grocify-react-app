import React, { useEffect, useState } from 'react'
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";
import { IoIosSearch } from "react-icons/io";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import {  Link, NavLink } from 'react-router-dom';


const Navbar = () => {
    const [showmenu, setShowmenu] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const toggleMenu = () => {
        setShowmenu(!showmenu);
    }

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll', handleScroll)

         return () => {
    window.removeEventListener("scroll", handleScroll);
  };
    }, [])
    return (
        <header className={`bg-white fixed top-0 right-0 left-0  z-50  ${isScrolled ? 'shadow-lg' : ''}`}>
            <nav className='max-w-[1200px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center '>
                {/* Logo */}
                <Link to='/' className='text-3xl font-bold'>
                    Gr<span className='text-orange-500'>O</span>cify
                </Link>

                {/* Desktop Menu */}

                <ul className='md:flex items-center gap-x-15 hidden'>
                    <li>
                        <NavLink to='/' className={({isActive}) => isActive ? 'text-orange-500' : 'font-semibold tracking-wider  hover:text-orange-500'}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to='/aboutus' className={({isActive}) => isActive ? 'text-orange-500' : 'font-semibold tracking-wider text-zinc-800 hover:text-orange-500 '}>About Us</NavLink>
                    </li>
                    <li>
                        <NavLink to='/process' className={({isActive}) => isActive ? 'text-orange-500' : 'font-semibold tracking-wider text-zinc-800 hover:text-orange-500'}>Process</NavLink>
                    </li>
                    <li>
                        <NavLink to='/contactus' className={({isActive}) => isActive ? 'text-orange-500' : 'font-semibold tracking-wider  text-zinc-800  hover:text-orange-500'}>Contact Us</NavLink>
                    </li>
                </ul>

                {/* Navbar Action  */}
                <div className='flex items-center gap-x-5'>
                    {/* Input Field */}
                    <div className='md:flex p-1 border-2 border-orange-500 rounded-full hidden'>
                        <input type='text' name='text' id='text' placeholder='Search....' autoComplete='off'
                            className='flex-1 h-[5vh] px-3 focus:outline-none ' />
                        <button className='bg-gradient-to-b from-orange-400 to-orange-500 w-10 h-10 text-white flex  justify-center 
                                            items-center rounded-full text-xl'>
                            <IoIosSearch />
                        </button>
                    </div>
                    <Link to='/' className='text-zinc-800 text-2xl' >
                        <GoHeartFill />
                    </Link>
                    <Link to='/' className='text-zinc-800 text-2xl' >
                        <HiShoppingBag />
                    </Link>
                    {/* Hamburger */}
                    <Link to='/' className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
                        {showmenu ? <TbMenu3 /> : <TbMenu2 />}
                    </Link>
                </div>

                {/* Mobile Menu */}
                <ul className={`flex flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl shadow-xl p-10 items-center 
                                   gap-x-15 md:hidden absolute top-30  -translate-x-1/2 transition-all duration-500 ${showmenu ? 'left-1/2' : "-left-full"}`}>
                    <li>
                        <Link to='/' className='font-semibold tracking-wider text-orange-500'>Home</Link>
                    </li>
                    <li>
                        <Link to='/' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</Link>
                    </li>
                    <li>
                        <Link to='/' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</Link>
                    </li>
                    <li>
                        <Link to='/' className='font-semibold tracking-wider  text-zinc-800 hover:text-orange-500'>Contact Us</Link>
                    </li>
                    <li className='flex p-1 border-2 border-orange-500 rounded-full md:hidden'>
                        <input type='text' name='text' id='text' placeholder='Search....' autoComplete='off'
                            className='flex-1 h-[5vh] px-3 focus:outline-none ' />
                        <button className='bg-gradient-to-b from-orange-400 to-orange-500 w-10 h-10 text-white flex  justify-center items-center rounded-full text-xl'>
                            <IoIosSearch />
                        </button>
                    </li>
                </ul>

            </nav>
        </header>
    )
}

export default Navbar