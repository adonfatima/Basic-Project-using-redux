import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// 1. লোকাল ইমেজ ইম্পোর্ট:
import noodlesImage from '../../assets/noodles.jpg';
import fishfryImage from '../../assets/fishfry.jpg';
import stakeImage from '../../assets/stake.jpg';
import kababImage from '../../assets/kabab.jpg';
import macaronImage from '../../assets/mecaron.jpg';
import chococakeImage from '../../assets/chococake.jpg';
import pizzaImage from '../../assets/pizza.jpg';
import dumplingsoupImage from '../../assets/dumplingsoup.jpg';
import breadImage from '../../assets/bread.jpg';
import desertImage from '../../assets/desert.jpg';
import cheesecakeImage from '../../assets/cheesecake.jpg';


export interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string; // Image field
}

// --- CRITICAL FIX: FoodState ইন্টারফেস ---
interface FoodState {
  items: FoodItem[]; // এটি অবশ্যই অ্যারে হতে হবে
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
}

// --- CRITICAL FIX: initialState ---
const initialState: FoodState = {
  items: [], // <-- এখন এটি undefined নয়, বরং একটি খালি অ্যারে, তাই length এরর দেবে না।
  loading: 'idle',
  error: null,
};

export const fetchFoodItems = createAsyncThunk(
  'food/fetchFoodItems',
  async (_, { rejectWithValue }) => {
    try {
      // 2. ইম্পোর্ট করা ইমেজগুলি ব্যবহার করে Mock Data আপডেট:
      const mockData: FoodItem[] = [
        { id: 1, name: 'Pizza', description: 'Classic pepperoni pizza', price: 15.99, image: pizzaImage },
        { id: 2, name: 'Burger', description: 'Cheese and bacon burger', price: 10.50, image: fishfryImage },
        { id: 3, name: 'Stake', description: 'Juicy T-bone steak', price: 25.00, image: stakeImage },
        { id: 4, name: 'Kabab', description: 'Spicy chicken kebab', price: 12.00, image: kababImage },
        { id: 5, name: 'Macaron', description: 'French dessert macaron', price: 6.50, image: macaronImage },
        { id: 6, name: 'Chocolate Cake', description: 'Rich choco cake', price: 8.00, image: chococakeImage },
        { id: 7, name: 'Noodles Soup', description: 'Hot noodle soup', price: 9.50, image: noodlesImage },
        { id: 8, name: 'Dumpling Soup', description: 'Steamed dumpling soup', price: 11.00, image: dumplingsoupImage },
        { id: 9, name: 'Bread Loaf', description: 'Freshly baked bread', price: 3.00, image: breadImage },
        { id: 10, name: 'Cheesecake', description: 'Creamy New York cheesecake', price: 7.50, image: cheesecakeImage },
        { id: 11, name: 'Dessert Bowl', description: 'Mixed fruit dessert', price: 5.00, image: desertImage },
      ];
      return mockData;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

const foodSlice = createSlice({
  name: 'food',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFoodItems.pending, (state) => {
        state.loading = 'pending';
        state.error = null;
      })
      .addCase(fetchFoodItems.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchFoodItems.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload as string;
      });
  },
});

export default foodSlice.reducer;
