import React from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks'; // Custom hooks
import { decreaseQuantity, addToCart, removeFromCart } from '../features/cart/cartSlice'; // Action creators
import { Trash2 } from 'lucide-react'; // Trash icon
import { useNavigate } from 'react-router-dom'; // <--- useNavigate imported

const CartList: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    
    const { cartItems, totalAmount, totalQuantity } = useAppSelector(state => state.cart);
    // Auth State থেকে isAuthenticated স্ট্যাটাস আনা
    const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

    // Place Order ক্লিক হ্যান্ডলার
    const handlePlaceOrder = () => {
        if (cartItems.length === 0) {
            alert("Your cart is empty. Please add some items before ordering.");
            return;
        }

        if (!isAuthenticated) {
            // যদি লগইন না করা থাকে, তবে লগইন পেজে রিডাইরেক্ট করো
            alert("You need to log in to place an order.");
            navigate('/login'); // লগইন পেজে রিডাইরেক্ট
        } else {
            // যদি লগইন করা থাকে, তবে অর্ডার প্রসেস শুরু করো
            alert("Order placed successfully! (Mock Checkout)");
            // navigate('/checkout'); 
        }
    };

    // কার্টে কোনো আইটেম না থাকলে
    if (cartItems.length === 0) {
        return (
            <div className="p-6 bg-gray-50 rounded-lg shadow-xl text-center">
                <h3 className="text-2xl font-bold mb-4 text-indigo-700">আপনার কার্ট খালি</h3>
                <p className="text-gray-600">দয়া করে অর্ডার করার জন্য কিছু খাবার যোগ করুন।</p>
            </div>
        );
    }

    return (
        <div className="p-6 bg-gray-50 rounded-lg shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-indigo-700">আপনার অর্ডার ({totalQuantity} টি আইটেম)</h3>
            
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {cartItems.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm transition duration-150 hover:bg-indigo-50">
                        <div className="flex items-center space-x-4">
                            <img 
                                src={item.image} 
                                alt={item.name} 
                                className="w-12 h-12 object-cover rounded-md"
                            />
                            <div>
                                <p className="font-semibold text-gray-800">{item.name}</p>
                                <p className="text-sm text-gray-500">মূল্য: ${item.price.toFixed(2)}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            {/* Quantity Controls (Plus and Minus Buttons) */}
                            <div className="flex items-center border border-gray-300 rounded-lg">
                                {/* MINUS BUTTON: decreaseQuantity ডিসপ্যাচ করছে */}
                                <button
                                    onClick={() => dispatch(decreaseQuantity(item.id))}
                                    className="px-3 py-1 text-lg text-indigo-600 hover:bg-indigo-100 rounded-l-lg transition duration-100"
                                >
                                    -
                                </button>
                                
                                <span className="px-3 py-1 font-medium text-gray-900 border-l border-r border-gray-300">
                                    {item.quantity}
                                </span>
                                
                                {/* PLUS BUTTON: addToCart ডিসপ্যাচ করছে (যা quantity বাড়াবে) */}
                                <button
                                    onClick={() => dispatch(addToCart(item))}
                                    className="px-3 py-1 text-lg text-indigo-600 hover:bg-indigo-100 rounded-r-lg transition duration-100"
                                >
                                    +
                                </button>
                            </div>

                            {/* Delete Button */}
                            <button
                                onClick={() => dispatch(removeFromCart(item.id))}
                                className="p-2 text-red-500 hover:bg-red-100 rounded-full transition duration-150"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Totals Section */}
            <div className="mt-6 pt-4 border-t-2 border-indigo-200">
                <div className="flex justify-between font-bold text-xl text-gray-800">
                    <span>মোট:</span>
                    <span>${totalAmount.toFixed(2)}</span>
                </div>
                <button
                    className="w-full mt-4 py-3 font-semibold rounded-lg shadow-md transition duration-200"
                    onClick={handlePlaceOrder}
                    style={{
                        backgroundColor: isAuthenticated ? '#4f46e5' : '#9ca3af',
                        color: 'white',
                        cursor: 'pointer'
                    }}
                >
                    {isAuthenticated ? 'Place Order' : 'Log In to Checkout'}
                </button>
            </div>
        </div>
    );
};

export default CartList;