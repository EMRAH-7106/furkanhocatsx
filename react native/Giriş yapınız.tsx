// components/LoginScreen.tsx

import React from 'react';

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

const inputGroupStyles: React.CSSProperties = {
  marginBottom: '18px',
  width: '100%',
};

const labelStyles: React.CSSProperties = {
  display: 'block',
  marginBottom: '8px',
  fontSize: '14px',
  color: '#555',
  fontWeight: 500,
};

const inputStyles: React.CSSProperties = {
  width: '100%',
  padding: '12px',
  boxSizing: 'border-box',
  borderRadius: '6px',
  border: '1px solid #ccc',
  fontSize: '16px',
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
  transition: 'background-color 0.2s ease',
};

const LoginScreen: React.FC = () => {
  const handleLogin = () => {
    console.log("Giriş butonu tetiklendi.");
  };

  return (
    <div style={containerStyles}>
      
      <h2 style={titleStyles}>Giriş Yap</h2>
      
      <div style={{ width: '100%' }}>
        
        <div style={inputGroupStyles}>
          <label htmlFor="email" style={labelStyles}>E-posta</label>
          <input
            id="email"
            type="email"
            placeholder="example@domain.com"
            style={inputStyles}
          />
        </div>

        <div style={inputGroupStyles}>
          <label htmlFor="password" style={labelStyles}>Şifre</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            style={inputStyles}
          />
        </div>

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