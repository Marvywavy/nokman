// app/cart/page.tsx
"use client";
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map(item => (
            <div key={item.product.id} className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center space-x-4">
                <img 
                  src={item.product.imageUrl} 
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold">{item.product.name}</h3>
                  <p className="text-yellow-600">₦{item.product.price.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  className="px-2 py-1 border rounded"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  className="px-2 py-1 border rounded"
                >
                  +
                </button>
                <button 
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-red-600 ml-4"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          
          <div className="text-xl font-bold mt-8">
            Total: ₦{getTotalPrice().toLocaleString()}
          </div>
        </div>
      )}
    </div>
  );
}