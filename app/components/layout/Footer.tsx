import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 px-4 relative z-50 ">
      <div className="max-w-7xl mx-auto" >
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8 '>
          <div>
            <h1 className='font-extrabold text-yellow-700 text-[18px] '>Products</h1>
            
            <ul className='mt-4 flex flex-col gap-5 '>
              <li><Link href="/shop" className="text-gray-400 hover:text-white transition" >All Products</Link></li>
              <li><Link href="/new" className="text-gray-400 hover:text-yellow-700 transition" >New Arrivals</Link></li>
              <li><Link href="/native" className="text-gray-400 hover:text-yellow-700 transition" >Native Wear</Link></li>
              <li><Link href="/corporate" className="text-gray-400 hover:text-yellow-700 transition" >Corporate Wear</Link></li>
            </ul>
            
          </div>

          <div>
            <h1 className='font-extrabold text-yellow-700 text-[18px] '>Company</h1>
            <ul className='mt-4 flex flex-col gap-5 '>
              <li><Link href="/about" className="text-gray-400 hover:text-yellow-700 transition" >About Us</Link></li>
              <li><Link href="/story"  className="text-gray-400 hover:text-yellow-700 transition" >Our Story</Link></li>
              <li><Link href="/contact"  className="text-gray-400 hover:text-yellow-700 transition" >Contact</Link></li>
              <li><Link href="/careers" className="text-gray-400 hover:text-yellow-700 transition" >Careers</Link></li>
            </ul>
          </div>

          <div>
            <h1 className='font-extrabold text-yellow-700 text-[18px] '>Support</h1>
            <ul className='mt-4 flex flex-col gap-5 '>
              <li><Link href="/shipping" className="text-gray-400 hover:text-yellow-700 transition" >Shipping Policy</Link></li>
              <li><Link href="/return" className="text-gray-400 hover:text-yellow-700 transition" >Returns</Link></li>
              <li><Link href="/size" className="text-gray-400 hover:text-yellow-700 transition" >Size Guide</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-yellow-700 transition" > FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h1 className='font-extrabold text-yellow-700 '>Follow Us</h1>
            <ul className='flex space-x-4 mt-4 '>
              <li><Link href="https://facebook.com/nokman">📘</Link></li>
              <li><Link href="https://instagram.com/nokman">📷</Link></li>
              <li><Link href="https://twitter.com/nokman">🐦</Link></li>
              <li><Link href="https://linkedin.com/company/nokman">💼</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <hr className='mt-8 text-gray-400' />

       <div className="mt-8 text-center text-gray-500">
          &copy; {new Date().getFullYear()} NOKMAN. All rights reserved. Crafted with pride in Nigeria.
        </div>
    </footer>
  )
}

export default Footer