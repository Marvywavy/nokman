// app/corporate/page.tsx
"use client";
import React from 'react';
import ProductCard from '../components/product/ProductCard';
import { getProductByCategory } from '../data/products';
import DynamicHero from '../components/layout/DynamicHero';

const CorporatePage = () => {
  // Get only corporate products
  const corporateProducts = getProductByCategory('corporate');

  return (
    <div className=''> 
      <DynamicHero />
      {/* Page Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900">Corporate Wear Collection</h1> 
          <p className="text-gray-600 mt-2">Sharp and sophisticated for the modern professional</p> 
        </div>
      </div>

      {/* Main Content */}
      <div className='max-w-7xl mx-auto px-4 py-8'> {/* ← ADDED CENTERING CONTAINER */}
        
        {/* Products Display */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">{corporateProducts.length} corporate products found</p> 
          </div>
          
          {/* ADDED justify-items-center TO CENTER PRODUCTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            {corporateProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div> 
      </div>
    </div>
  );
};

export default CorporatePage;