"use client"
import React, { useState } from 'react';
import ProductCard from '../components/product/ProductCard';
import { products } from '../data/products';
import DynamicHero from '../components/layout/DynamicHero';
import { usePathname } from 'next/navigation';

const ShopPage = () => {
  // ========== STATE MANAGEMENT ==========
  // STATE: A way for React to remember data that can change
  const [selectedCategory, setSelectedCategory] = useState('all');
  // EXPLANATION:
  // - 'selectedCategory' = The CURRENT selected category (starts as 'all')
  // - 'setSelectedCategory' = Function to CHANGE the selected category
  // - useState('all') = Start with 'all' as the default category
  
  const pathname = usePathname(); // Gets current page URL (not used here but available)

  // ========== PRODUCT FILTERING ==========
  // FILTER: Create a new array with only the products we want to show
  const filteredProducts = products.filter(product => {
    // LOGIC: If selectedCategory is 'all', show EVERY product (return true)
    if (selectedCategory === 'all') return true; 
    
    // LOGIC: Otherwise, only show products that match the selected category
    return product.category === selectedCategory; 
  });
  // EXPLANATION:
  // - .filter() goes through each product and checks our condition
  // - If condition is TRUE, product stays in filteredProducts
  // - If condition is FALSE, product is removed from filteredProducts

  return (
    <div className=''> 
      <DynamicHero /> 
      
      {/* PAGE HEADER */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900">Shop All Products</h1> 
          <p className="text-gray-600 mt-2">Discover our complete collection of African fashion</p> 
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className='grid grid-cols-4 gap-3'>
        
        {/* ========== SIDEBAR FILTERS ========== */}
        <div className="col-span-1 bg-white p-6 rounded-lg shadow-sm h-fit">
          <h3 className="font-bold text-lg mb-4">Filter by Category</h3> 

          <div className="space-y-6">

            {/* ALL PRODUCTS BUTTON */}
            <div>
              <button 
                // ========== CLICK HANDLER ==========
                onClick={() => setSelectedCategory('all')}
                // EXPLANATION: When clicked, call setSelectedCategory('all')
                // This UPDATES the state and triggers a re-render
                
                // ========== CONDITIONAL STYLING ==========
                className={`block w-full text-left py-2 px-3 rounded ${
                  // CHECK: Is 'all' the currently selected category?
                  selectedCategory === 'all' 
                    // IF YES: Show active styles (yellow background)
                    ? 'bg-yellow-100 text-yellow-700 font-bold border border-yellow-300'
                    // IF NO: Show normal styles (hover effects only)
                    : 'hover:bg-yellow-50 hover:text-yellow-700 text-gray-700'
                }`}
              >
                All Products
              </button>
            </div>

            {/* NATIVE WEAR BUTTON */}
            <div>
              <button 
                onClick={() => setSelectedCategory('native')}
                // EXPLANATION: When clicked, set category to 'native'
                
                className={`block w-full text-left py-2 px-3 rounded ${
                  selectedCategory === 'native' 
                    ? 'bg-yellow-100 text-yellow-700 font-bold border border-yellow-300'
                    : 'hover:bg-yellow-50 hover:text-yellow-700 text-gray-700'
                }`}
              >
                Native Wear
              </button>
              <div className="ml-4 mt-2 space-y-1">
                {/* SUB-CATEGORIES (Not functional yet) */}
                <button className="block w-full text-left py-1 px-3 text-sm rounded hover:bg-yellow-50 hover:text-yellow-700">
                  Agbada
                </button>
                <button className="block w-full text-left py-1 px-3 text-sm rounded hover:bg-yellow-50 hover:text-yellow-700">
                  Senator
                </button>
                <button className="block w-full text-left py-1 px-3 text-sm rounded hover:bg-yellow-50 hover:text-yellow-700">
                  Danshiki
                </button>
              </div>
            </div>

            {/* CORPORATE WEAR BUTTON */}
            <div>
              <button 
                onClick={() => setSelectedCategory('corporate')}
                className={`block w-full text-left py-2 px-3 rounded ${
                  selectedCategory === 'corporate' 
                    ? 'bg-yellow-100 text-yellow-700 font-bold border border-yellow-300'
                    : 'hover:bg-yellow-50 hover:text-yellow-700 text-gray-700'
                }`}
              >
                Corporate Wear
              </button>
              <div className="ml-4 mt-2 space-y-1">
                <button className="block w-full text-left py-1 px-3 text-sm rounded hover:bg-yellow-50 hover:text-yellow-700">
                  Suit
                </button>
                <button className="block w-full text-left py-1 px-3 text-sm rounded hover:bg-yellow-50 hover:text-yellow-700">
                  Blazer
                </button>
                <button className="block w-full text-left py-1 px-3 text-sm rounded hover:bg-yellow-50 hover:text-yellow-700">
                  Shirt
                </button>
              </div>
            </div>

            {/* CASUAL WEAR BUTTON */}
            <div>
              <button 
                onClick={() => setSelectedCategory('casual')}
                className={`block w-full text-left py-2 px-3 rounded ${
                  selectedCategory === 'casual' 
                    ? 'bg-yellow-100 text-yellow-700 font-bold border border-yellow-300'
                    : 'hover:bg-yellow-50 hover:text-yellow-700 text-gray-700'
                }`}
              >
                Casual Wear
              </button>
              <div className="ml-4 mt-2 space-y-1">
                <button className="block w-full text-left py-1 px-3 text-sm rounded hover:bg-yellow-50 hover:text-yellow-700">
                  T-shirt
                </button>
                <button className="block w-full text-left py-1 px-3 text-sm rounded hover:bg-yellow-50 hover:text-yellow-700">
                  Jeans
                </button>
                <button className="block w-full text-left py-1 px-3 text-sm rounded hover:bg-yellow-50 hover:text-yellow-700">
                  Hoodie
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* ========== PRODUCTS DISPLAY ========== */}
        <div className="col-span-3">
          <div className="flex justify-between items-center mb-6">
            {/* SHOW COUNT OF FILTERED PRODUCTS */}
            <p className="text-gray-600">{filteredProducts.length} products found</p> 
            {/* FIXED: Was showing products.length (ALL products) instead of filteredProducts.length */}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* ========== DISPLAY FILTERED PRODUCTS ========== */}
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
            {/* FIXED: Was showing ALL products instead of FILTERED products */}
            {/* EXPLANATION: 
                - filteredProducts contains ONLY the products that match our selected category
                - When selectedCategory changes, filteredProducts automatically updates
                - The .map() then displays the new filtered list
            */}
          </div>
        </div> 
      </div>
    </div>
  );
};

export default ShopPage;