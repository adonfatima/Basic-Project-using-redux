// src/App.tsx
import { useAppSelector, useAppDispatch } from './app/hooks';
import { logout } from './features/auth/authSlice';
import Login from './components/Login'; // Login component এখনও ব্যবহার হবে
import FoodList from './components/FoodList';
//import CartView from './components/CartView';
import './App.css'; 

function App() {
  const { isAuthenticated } = useAppSelector(state => state.auth);
  const totalQuantity = useAppSelector(state => state.cart.totalQuantity);
  const dispatch = useAppDispatch();
  
  // Login কম্পোনেন্টটি state হিসেবে না রেখে একটি modal বা সাইডবারে রাখা ভালো।
  // আপাতত আমরা একটি সিম্পল হেডার ব্যবহার করব।
  
  return (
    <div className="App">
      <header>
        <h1>Food Ordering App (Guest Shopping)</h1>
        <div className="header-actions">
          {isAuthenticated ? (
            <>
              {/* লগইন করা থাকলে */}
              <span style={{ marginRight: '15px' }}>Hello, User!</span> 
              <button onClick={() => dispatch(logout())}>Logout</button>
            </>
          ) : (
            // লগইন করা না থাকলে
            <LoginButton /> // নিচে দেখুন এই কম্পোনেন্ট
          )}
          <button className="cart-button">
            🛒 Cart ({totalQuantity})
          </button>
        </div>
      </header>
      
      {/* Food List এবং Cart View এখন সব সময় রেন্ডার হবে */}
      <div className="main-content">
        <FoodList />
        
      </div>
    </div>
  );
}

export default App;

// Login বাটনের জন্য একটি সিম্পল কম্পোনেন্ট, যা লগইন ফর্ম টগল করবে
const LoginButton: React.FC = () => {
  // Production-এ Modal বা Toggle logic লাগবে।
  // আপাতত একটি প্লেইন বাটন দিয়ে দিচ্ছি
  return (
    <button onClick={() => alert("Please log in to place an order!")}>
      Login / Sign Up
    </button>
  );
};