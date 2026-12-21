import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User } from 'lucide-react';

export default function AuthView({ onLogin, onGuest }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [name, setName] = useState('Molly Williams');
  const [email, setEmail] = useState('molly.w@hedonist-chicago.com');
  const [password, setPassword] = useState('hedonist2026');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ name: mode === 'signup' ? name : 'Molly Williams', email });
  };

  return (
    <div
      style={{
        minHeight: '100%',
        background: 'linear-gradient(160deg, #1A1816 0%, #3E1515 52%, #2C221E 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Brand Header */}
      <div style={{ padding: '28px 22px 24px', color: '#FFFFFF' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
          <svg width="26" height="26" viewBox="0 0 64 64" fill="none">
            <polygon
              points="32,4 56,18 56,46 32,60 8,46 8,18"
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            <text
              x="32"
              y="39"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="24"
              fontWeight="700"
            >
              H
            </text>
          </svg>
          <span style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '0.14em' }}>
            HEDONIST CHICAGO
          </span>
        </div>

        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>
          Welcome to Hedonist
        </h1>
        <p style={{ fontSize: '12px', color: '#D5CDC2', lineHeight: 1.4 }}>
          Full-Grain Leather Wallets, Belts &amp; Handmade Goods
        </p>
      </div>

      {/* Frosted Glass Form Card */}
      <div
        style={{
          flex: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.65)',
          boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.18)',
          borderTopLeftRadius: '24px',
          borderTopRightRadius: '24px',
          padding: '24px 20px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header + Sign In / Sign Up Toggle */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '22px',
          }}
        >
          <h2 style={{ fontSize: '20px', fontWeight: 700 }}>
            {mode === 'signin' ? 'Sign In' : 'Sign Up'}
          </h2>
          <div
            style={{
              display: 'flex',
              backgroundColor: '#F3EFE9',
              borderRadius: '999px',
              padding: '3px',
            }}
          >
            <button
              type="button"
              onClick={() => setMode('signin')}
              style={{
                fontSize: '11px',
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: '999px',
                backgroundColor: mode === 'signin' ? '#5A1E1E' : 'transparent',
                color: mode === 'signin' ? '#FFFFFF' : '#6E6862',
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              style={{
                fontSize: '11px',
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: '999px',
                backgroundColor: mode === 'signup' ? '#5A1E1E' : 'transparent',
                color: mode === 'signup' ? '#FFFFFF' : '#6E6862',
              }}
            >
              Sign Up
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {mode === 'signup' && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                backgroundColor: '#FAF8F5',
                border: '1px solid var(--border-light)',
                borderRadius: '10px',
                padding: '12px 14px',
              }}
            >
              <User size={18} color="#6E6862" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  backgroundColor: 'transparent',
                  fontSize: '13px',
                }}
              />
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#FAF8F5',
              border: '1px solid var(--border-light)',
              borderRadius: '10px',
              padding: '12px 14px',
            }}
          >
            <Mail size={18} color="#6E6862" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                backgroundColor: 'transparent',
                fontSize: '13px',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#FAF8F5',
              border: '1px solid var(--border-light)',
              borderRadius: '10px',
              padding: '12px 14px',
            }}
          >
            <Lock size={18} color="#6E6862" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                backgroundColor: 'transparent',
                fontSize: '13px',
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password"
            >
              {showPassword ? <EyeOff size={18} color="#6E6862" /> : <Eye size={18} color="#6E6862" />}
            </button>
          </div>

          <button
            type="submit"
            className="btn-shine"
            style={{
              marginTop: '8px',
              width: '100%',
              background: 'linear-gradient(135deg, #1A1816 0%, #5A1E1E 100%)',
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 700,
              padding: '14px',
              borderRadius: '10px',
              boxShadow: '0 6px 18px rgba(90, 30, 30, 0.28)',
            }}
          >
            {mode === 'signin' ? 'Continue' : 'Create Account'}
          </button>
        </form>

        <div style={{ marginTop: 'auto', paddingTop: '24px', textAlign: 'center' }}>
          <button
            type="button"
            onClick={onGuest}
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#5A1E1E',
            }}
          >
            Browse as Guest →
          </button>
        </div>
      </div>
    </div>
  );
}
