import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';

// ভ্যালু (ফাংশন) ইম্পোর্ট
import { fetchFoodItems } from '../features/food/foodSlice'; 
// টাইপ ইম্পোর্ট
import type { FoodItem } from '../features/food/foodSlice'; 

import { addToCart } from '../features/cart/cartSlice';

const FoodList: React.FC = () => {
    const dispatch = useAppDispatch();
    
    // Food State থেকে ডেটা আনা
    const { items, loading, error } = useAppSelector(state => state.foods);
    
    // Auth State থেকে isAuthenticated স্ট্যাটাস আনা - এখন আর প্রয়োজন নেই, তাই বাদ দিলাম
    // const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated); 

    useEffect(() => {
        // Fetch items when the component mounts
        dispatch(fetchFoodItems());
    }, [dispatch]);

    // Add to Cart বাটন ক্লিক হ্যান্ডলার
    // এটি এখন লগইন চেক ছাড়াই সরাসরি কার্টে যোগ করবে
    const handleAddToCart = (item: FoodItem) => {
      console.log("Adding to Cart:", item.name, item.id); //
        dispatch(addToCart(item));
    };

    // --- Loading and Error Status Check ---
    if (loading === 'pending') return <p>Loading food items...</p>;
    if (loading === 'failed') return <p style={{ color: 'red' }}>Error loading food items: {error}</p>;

    // If no items are loaded
    if (items.length === 0) return <p>No food items available.</p>; 

    return (
        <div className="food-list" style={{ flex: 2, padding: '20px', borderRight: '1px solid #eee' }}>
            <h3>Available Food Items (Browse & Add to Cart)</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {items.map((item: FoodItem) => (
                    <div key={item.id} className="food-item-card" style={{ 
                        border: '1px solid #ddd', 
                        padding: '10px', 
                        width: '200px', 
                        borderRadius: '8px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        {/* IMAGE DISPLAY */}
                        <img 
                            src={item.image} 
                            alt={item.name} 
                            style={{ 
                                width: '100%', 
                                height: '150px', 
                                objectFit: 'cover', 
                                borderRadius: '4px',
                                marginBottom: '10px'
                            }} 
                        />
                        <h4 style={{ margin: '5px 0' }}>{item.name}</h4>
                        <p style={{ fontSize: '0.9em', color: '#555' }}>{item.description}</p>
                        <p className="price" style={{ fontWeight: 'bold', color: '#333' }}>${item.price.toFixed(2)}</p>
                        
                        {/* বাটন এখন সরাসরি handleAddToCart কল করবে */}
                        <button
                            onClick={() => handleAddToCart(item)} 
                            style={{ 
                                width: '100%', 
                                padding: '8px', 
                                background: '#FF5733', // নির্দিষ্ট রঙ
                                color: 'white', 
                                border: 'none', 
                                borderRadius: '4px', 
                                cursor: 'pointer',
                                marginTop: '10px'
                            }}
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FoodList;