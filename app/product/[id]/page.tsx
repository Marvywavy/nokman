// app/product/[id]/page.tsx
"use client"; // ← ADD THIS

import { use } from 'react'; // ← ADD THIS
import { getProductById } from '@/app/data/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { useCart } from '@/app/context/CartContext';


// ↓ CREATE RULES: "This page expects to receive an object called 'params' with an 'id' property"
interface Props {
  params: {
    id: string;  // The product ID from the URL (like "1", "2", "3")
  };
}

// ↓ CREATE THE PRODUCT DETAIL PAGE
export default function ProductDetailPage({ params }: Props) {
  // ↓ WAIT FOR PARAMS TO BE READY, THEN GET THE ID
  const { id } = use(params);
  // EXPLANATION: 
  // - 'params' is like a package that hasn't arrived yet (Promise)
  // - 'use(params)' waits for the package to arrive, then opens it
  // - '{ id }' takes out just the ID from the package
  
  // ↓ CONVERT THE ID FROM TEXT TO NUMBER
  const productId = Number(id);
  // REASON: URL gives us "1" (text), but our product IDs are 1 (number)
  // EXAMPLE: "1" (from URL) → 1 (number for searching)
  
  // ↓ FIND THE PRODUCT USING THE ID
  const product = getProductById(productId);
  // EXPLANATION: 
  // - Looks through all products to find one with matching ID
  // - Returns the product object if found, or 'undefined' if not found
  
  const { addToCart } = useCart();

  // ↓ CHECK IF PRODUCT EXISTS
  if (!product) {
    notFound(); // ← SHOW "404 PAGE NOT FOUND" ERROR
    // REASON: If product doesn't exist, don't continue - show error page
  }

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Product Image */}
        <div>
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={600}
            height={600}
            className="w-full rounded-lg shadow-md"
          />
        </div>
        
        {/* Product Info */}
        <div className="flex flex-col justify-center">
          {product.badge && (
            <span className="bg-black text-white px-3 py-1 rounded text-sm w-fit mb-4">
              {product.badge}
            </span>
          )}
          
          <h1 className="text-3xl font-bold mb-4 text-gray-900">
            {product.name}
          </h1>
          
          <p className="text-gray-600 mb-6 text-lg leading-relaxed">
            {product.description}
          </p>
          
          <p className="text-3xl font-bold text-yellow-600 mb-6">
            ₦{product.price.toLocaleString()}
          </p>
          
          <p className="text-gray-500 mb-2">
            <strong>Category:</strong> {product.category}
          </p>
          
          <p className="text-gray-500 mb-6">
            <strong>Availability:</strong> {product.inStock ? 'In Stock' : 'Out of Stock'}
          </p>
          
          <button
          onClick={handleAddToCart}
          className="bg-yellow-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-700 transition-colors w-full max-w-xs">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}