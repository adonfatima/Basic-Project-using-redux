import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'; 

import type { FoodItem } from '../food/foodSlice'; 

import type { RootState } from '../../app/store'; 

interface CartItem extends FoodItem {
    quantity: number;
}


interface CartState {
    cartItems: CartItem[];
    totalAmount: number;
    totalQuantity: number;
}


const initialState: CartState = {
    cartItems: [],
    totalAmount: 0,
    totalQuantity: 0,
};

const calculateTotals = (items: CartItem[]) => {
    let totalQuantity = 0;
    let totalAmount = 0;

    items.forEach(item => {
        totalQuantity += item.quantity;
        totalAmount += item.price * item.quantity;
    });

    return { totalQuantity, totalAmount };
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<FoodItem>) => {
            const newItem = action.payload;
            const existingItem = state.cartItems.find(item => item.id === newItem.id);

            if (existingItem) {
                
                existingItem.quantity++;
            } else {
             
                state.cartItems.push({ ...newItem, quantity: 1 });
            }
            
            const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
            state.totalQuantity = totalQuantity;
            state.totalAmount = totalAmount;
        },

      
        decreaseQuantity: (state, action: PayloadAction<number>) => {
            const id = action.payload;
            const existingItem = state.cartItems.find(item => item.id === id);

            if (existingItem) {
                if (existingItem.quantity === 1) {
                    
                    state.cartItems = state.cartItems.filter(item => item.id !== id);
                } else {
                   
                    existingItem.quantity--;
                }
            }
            
           
            const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
            state.totalQuantity = totalQuantity;
            state.totalAmount = totalAmount;
        },

        removeFromCart: (state, action: PayloadAction<number>) => {
            state.cartItems = state.cartItems.filter(item => item.id !== action.payload);

            const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
            state.totalQuantity = totalQuantity;
            state.totalAmount = totalAmount;
        },
    },
});

export const { addToCart, decreaseQuantity, removeFromCart } = cartSlice.actions;

export const selectCartTotal = (state: RootState) => state.cart.totalAmount;
export const selectCartItems = (state: RootState) => state.cart.cartItems;
// -------------------------------------

export default cartSlice.reducer;
