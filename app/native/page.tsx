// app/native/page.tsx
"use client";
import React, { useState } from 'react';
import ProductCard from '../components/product/ProductCard';
import { getProductByCategory } from '../data/products';
import DynamicHero from '../components/layout/DynamicHero';

const NativePage = () => {
  // Get only native products
  const nativeProducts = getProductByCategory('native');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');

  return (
    <div className=''> 
      <DynamicHero />
      {/* Page Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900">Native Wear Collection</h1> 
          <p className="text-gray-600 mt-2">Traditional attire with modern elegance</p> 
        </div>
      </div>

      {/* Main Content */}
      <div className='max-w-7xl mx-auto px-4 py-8'> {/* ← ADD THIS CONTAINER */}
        
        {/* Products Display */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">{nativeProducts.length} native products found</p> 
          </div>
          
          {/* ADD THESE CLASSES TO CENTER THE GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            {nativeProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div> 
      </div>
    </div>
  );
};

export default NativePage;