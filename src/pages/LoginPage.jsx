import React, { useState } from 'react';
import { useLogin } from '../hooks/useAuth';
import './LoginPage.css'; // Bunu mütləq əlavə et!

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { mutate, isPending } = useLogin(); 

  const handleLogin = (e) => {
    e.preventDefault();
    mutate({ email, password }); 
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h2 className="login-title">Giriş</h2>
        <input 
          className="input-field"
          type="email" 
          placeholder="Email" 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <input 
          className="input-field"
          type="password" 
          placeholder="Şifrə" 
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button className="login-button" type="submit" disabled={isPending}>
          {isPending ? 'Giriş edilir...' : 'Daxil ol'}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;