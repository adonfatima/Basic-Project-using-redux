// src/components/Login.tsx
import React, { useState } from 'react';
import { useAppDispatch } from '../app/hooks';
import { loginSuccess } from '../features/auth/authSlice';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // **MOCK AUTHENTICATION LOGIC**
    if (username === 'test' && password === '123') {
      // In a real app: axios.post('/api/login', { username, password })
      // Then: dispatch(loginSuccess({ token: response.data.token }))
      dispatch(loginSuccess({ token: 'mock-jwt-token-12345' }));
    } else {
      alert('Invalid credentials (Use test/123)');
    }
  };

  return (
    <form onSubmit={handleLogin} className="login-form">
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username (test)"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password (123)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Log In</button>
    </form>
  );
};

export default Login;