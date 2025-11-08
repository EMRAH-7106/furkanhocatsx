// components/LoginScreen.tsx

import React, { useState } from 'react';
import CustomInput from './CustomInput'; 

const containerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '30px',
  border: '1px solid #e0e0e0',
  borderRadius: '12px',
  maxWidth: '420px',
  margin: '80px auto',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  backgroundColor: '#ffffff',
};

const titleStyles: React.CSSProperties = {
  fontSize: '28px',
  marginBottom: '30px',
  color: '#333',
  fontWeight: 600,
};

const buttonStyles: React.CSSProperties = {
  width: '100%',
  padding: '12px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '16px',
  fontWeight: 600,
  marginTop: '10px'
};

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    console.log("Giriş Denemesi:");
    console.log("E-posta:", email);
    console.log("Şifre:", password);
  };

  return (
    <div style={containerStyles}>
      
      <h2 style={titleStyles}>Giriş Yap</h2>
      
      <div style={{ width: '100%' }}>
        
        <CustomInput
          label="E-posta"
          placeholder="example@domain.com"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <CustomInput
          label="Şifre"
          placeholder="••••••••"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button 
          onClick={handleLogin}
          style={buttonStyles}
        >
          Giriş Yap
        </button>

      </div>
    </div>
  );
};

export default LoginScreen;