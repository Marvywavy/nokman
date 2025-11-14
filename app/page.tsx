import React from 'react'
import DynamicHero from './components/layout/DynamicHero'
import AboutText from './components/home/AboutText'
import ProductCard from './components/product/ProductCard'
import { getProductByCategory } from './data/products'
import NewsLetter from './components/home/NewsLetter'

const page = () => {
  // Take  6 products for home page
  const nativeProducts = getProductByCategory('native').slice(0,3);
  const casualProducts = getProductByCategory('casual').slice(0,3);
  return (
    <>
      <DynamicHero/>
      <AboutText />

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-yellow-700 " >Native Wears</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {nativeProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-yellow-700 ">Casual Wear</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {casualProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <NewsLetter />
    </>
    

  )
}

export default page