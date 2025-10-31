import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
// store.ts থেকে RootState এবং AppDispatch টাইপগুলি ইম্পোর্ট করা হলো
import type { RootState, AppDispatch } from './store'; 

// সম্পূর্ণ অ্যাপে useDispatch এর পরিবর্তে এটি ব্যবহার করুন
export const useAppDispatch: () => AppDispatch = useDispatch;

// সম্পূর্ণ অ্যাপে useSelector এর পরিবর্তে এটি ব্যবহার করুন
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
