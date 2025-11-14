"use client";

import Link from "next/link";
import Card from "../ui/Card";
import { Product } from "@/app/types/product";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";


interface ProductCardProps {
    product: Product; //This product card can ONLY accept product data that follows the Product blueprint

}


//I'm creating a ProductCard factory called 'ProductCard'
//When someone orders a ProductCard, they can specify: product But they MUST follow the rules I defined above(ProductCardProps)
export default function ProductCard({ product }: ProductCardProps) {
    const { id, name, price, imageUrl, badge } = product;
    const { addToCart } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation to product page
    e.stopPropagation(); // Prevent event bubbling
    addToCart(product);
    alert(`${name} added to cart!`);
  };

    return (
        <Link href={`/product/${id}`} className="group">
            <Card hover className="h-full">
                <div className="aspect-square bg-gray-200 relative overflow-hidden">
                    {/* Badge (if product has one) */}
                    {badge && (
                        <span className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded text-sm z-10">
                        {badge}
                        </span>
                    )}
                    

                    <Image 
                        src={imageUrl} 
                        alt={name}
                        width={300}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                </div>
                
                {/* Product Details */}
                <div className="p-4"> {/* Padding inside */}
                <h3 className="font-semibold text-lg mb-2 group-hover:text-yellow-600 transition-colors">
                    {name} {/* Name turns yellow on hover */}
                </h3>
                <p className="text-yellow-600 font-bold text-xl">
                    ₦{price.toLocaleString()} {/* Format: 75000 → 75,000 */}
                </p>
                </div>

                <button 
                    onClick={handleAddToCart}
                    className="w-full bg-yellow-600 text-white py-2 px-4 rounded hover:bg-yellow-700 transition-colors"
                >
                    Add to Cart
                </button>
            </Card>
        </Link>
    );
}