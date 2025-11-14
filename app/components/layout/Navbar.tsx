"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from '@/app/context/CartContext'; 


const Navbar = () => {
    const pathname = usePathname(); 
    const { getTotalItems } = useCart(); // ← GET CART COUNT

  return (
    <div className='w-full  flex flex-col items-center text-sm font-semibold  relative z-50"'>
        <div className='bg-black py-5  text-white w-full flex justify-center '>
            <p>FREE SHIPPING ON ORDERS OVER ₦100,000 | USE CODE: <span className='text-yellow-700' >WELCOME10</span> </p>
        </div>
        <nav className='flex h-20 justify-between w-full  items-center px-20 '>
            <div className='flex items-center gap-2 '>
                <div className='bg-yellow-700 py-2 px-4 rounded-md '>
                    <span className='text-white text-[20px] font-extrabold '>N</span>
                </div>
                <Link href='/' className='text-4xl  font-extrabold ' >NOKMAN</Link>
            </div>
            <div className='flex gap-10 items-center ' >
                <Link href='/' className={` hover:text-yellow-700  font-bold text-[16px] ${pathname === '/' ? 'text-yellow-700' : 'text-black' } `} >Home</Link>
                <Link href='/shop' className={` hover:text-yellow-700  font-bold text-[16px] ${pathname === '/shop' ? 'text-yellow-700' : 'text-black' } `} >Shop</Link>
                <Link href='/native' className={` hover:text-yellow-700  font-bold text-[16px] ${pathname === '/native' ? 'text-yellow-700' : 'text-black' } `} >Native</Link>
                <Link href='/corporate' className={` hover:text-yellow-700  font-bold text-[16px] ${pathname === '/corporate' ? 'text-yellow-700' : 'text-black' } `} >Corporate</Link>
                <Link href='/casual' className={` hover:text-yellow-700  font-bold text-[16px] ${pathname === '/casual' ? 'text-yellow-700' : 'text-black' } `} >Casual</Link>
                <Link href='/new' className={` hover:text-yellow-700  font-bold text-[16px] ${pathname === '/new' ? 'text-yellow-700' : 'text-black' } `} >New Arrivals</Link>
            </div>

            <div className='flex gap-10 items-center '>
                <Link href='/'
                className='focus:text-yellow-600 hover:text-yellow-600 text-[18px] font-bold  '>
                    🔍
                </Link>

                <Link href="/cart" className="focus:text-yellow-600 hover:text-yellow-600 text-[18px] font-bold relative">
          🛒
                {/* CART COUNT BADGE */}
                {getTotalItems() > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getTotalItems()}
                    </span>
                )}
                </Link>

                <Link href='/'
                className='focus:text-yellow-600 hover:text-yellow-600 text-[18px] font-bold  '>
                    👤
                </Link>
                
            </div>

        </nav>
    </div>
  )
}

export default Navbar
