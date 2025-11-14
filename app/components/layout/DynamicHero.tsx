// app/components/layout/DynamicHero.tsx
'use client';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Button from '../ui/Button';
import Link from 'next/link';

const DynamicHero = () => {
  const pathname = usePathname();

  // Define hero content for each page
  const heroContent = {
    '/': {
      image: "/images/products/agada4.png",
      title: 'Elevate Your Style with NOKMAN',
      subtitle: 'Discover the Finest in Traditional and Corporate Wear'
    },
    '/native': {
      image: "/images/products/native-hero.png",
      title: 'Authentic Native Wear',
      subtitle: 'Traditional attire with modern elegance'
    },
    '/corporate': {
      image: "/images/products/baggisuit.png",
      title: 'Professional Corporate Wear', 
      subtitle: 'Sharp and sophisticated for the modern professional'
    },
    '/casual': {
      image: "/images/products/hero-casual.png",
      title: 'Comfortable Casual Wear',
      subtitle: 'Everyday style with African flair'
    },
    '/shop': {
      image: "/images/products/agada10.png",
      title: 'Shop All Collections',
      subtitle: 'Discover our complete range of African fashion'
    },
    '/new': {
      image: "/images/products/hero-new.png",
      title: 'Shop new Collections',
      subtitle: 'Discover our new range of African fashion'
    }
  };

  const content = heroContent[pathname as keyof typeof heroContent] || heroContent['/'];

  return (
    <section>
      <div className='relative h-[600px] w-full flex flex-col justify-center items-center text-center px-4'>
        <Image 
          src={content.image} 
          alt="Hero Background" 
          fill
          className="absolute z-0 opacity-60 object-cover"
          style={{ objectPosition: 'center 2%' }}
        />
        <div className='opacity-100 z-50 text-center items-center mt-60'>
          <h1 className='text-4xl md:text-6xl font-extrabold text-[#1f1f1f] mb-4'>{content.title}</h1>
          <p className='text-lg md:text-2xl text-[#1f1f1f] mb-6 font-extrabold'>{content.subtitle}</p>
          <div className='flex gap-5 justify-center'>
            <Link href="/shop">
              <Button variant='primary'>
                Shop Now
              </Button>
            </Link>
            <Link href="/new">
              <Button variant='secondary'>
                New Arrivals
              </Button>
            </Link>
          </div>
        </div>
</div>
    </section>
  );
};

export default DynamicHero;