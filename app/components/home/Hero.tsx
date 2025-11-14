'use client';
import React from 'react'
import Image from 'next/image'
import Button from '../ui/Button'
import { usePathname } from 'next/navigation';

const Hero = () => {

    const pathname = usePathname();// Gets current page URL

    // Define hero content for each page
    const heroContent = {
        '/': {
            image: '/images/products/hero.png',
            title: 'Elevate Your Style with NOKMAN',
            subtitle: 'Discover the Finest in Traditional and Corporate Wear'
        },

        '/native': {
            image: '/images/products/hero.png',
            title: 'Authentic Native Wear',
            subtitle: 'Traditional attire with modern elegance'
        },

        '/corporate': {
            image: '/images/products/hero.png',
            title: 'rofessional Corporate Wear',
            subtitle: 'Sharp and sophisticated for the modern professional'
        },

        '/casual': {
            image: '/images/products/hero.png',
            title: 'Comfortable Casual Wear',
            subtitle: 'Everyday style with African flair'
        },

        '/shop': {
            image: '/images/products/hero.png',
            title: 'Shop All Collections',
            subtitle: 'Discover our complete range of African fashion'
        },
    };

    // Get content for current page or default to home
    const content = heroContent[pathname as keyof heroContent] || heroContent['/'];

  return (
    <section>
      <div className='relative bg-hero-pattern bg-cover bg-center h-[600px] w-full flex flex-col justify-center items-center text-center px-4'>
        <Image 
          src={content.image} 
          alt="Hero Background" 
          layout="fill" 
          objectFit="contain" 
          className="absolute z-0 opacity-60" 
        />
        <div className='opacity-100 z-50'>
          <h1 className='text-4xl md:text-6xl font-extrabold text-[#1f1f1f] mb-4'>{content.title}</h1>
          <p className='text-lg md:text-2xl text-[#1f1f1f] mb-6'>{content.subtitle}</p>
          <Button variant='primary'>
            Shop Now
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Hero


//<section className="relative h-[400px] w-full flex items-center justify-center text-white">
        {/* Background Image */}
        
       // <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `url(${content.image})`}}></div>
          {/* Dark Overlay */}
      
        {/* Content */}
      //  <div className="relative z-10 text-center">
       //     <h1 className="text-4xl md:text-6xl font-bold mb-4">{content.title}</h1>
      //      <p className="text-xl md:text-2xl">{content.subtitle}</p>
      //  </div>
    //</section>