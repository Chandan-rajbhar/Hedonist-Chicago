import React, { useState } from 'react';
import { Search, Mic, Camera } from 'lucide-react';
import { MENU_ITEMS } from '../data/hedonistData';

export default function MenuView({ onSelectCategory, onSearchSubmit }) {
  const [query, setQuery] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      onSearchSubmit(query.trim());
    }
  };

  return (
    <div style={{ padding: '16px 16px 100px', backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      {/* Search Bar (Snitch-style) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          border: '1px solid #1A1816',
          padding: '10px 12px',
          marginBottom: '22px',
          backgroundColor: '#FFFFFF',
        }}
      >
        <Search size={18} strokeWidth={1.8} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Search "CROCO WALLET" or "RATCHET BELT"'
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            fontSize: '13px',
            backgroundColor: 'transparent',
          }}
        />
        <Mic size={18} strokeWidth={1.6} color="#6E6862" />
        <Camera size={18} strokeWidth={1.6} color="#6E6862" />
      </div>

      {/* Category List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {MENU_ITEMS.map((item) => {
          if (item.type === 'header') {
            return (
              <button
                key={item.id}
                onClick={() => onSelectCategory('all')}
                style={{
                  textAlign: 'left',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#9A938C',
                  letterSpacing: '0.04em',
                  paddingTop: '4px',
                }}
              >
                {item.label}
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onSelectCategory(item.target || item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                textAlign: 'left',
                fontSize: '14px',
                fontWeight: 500,
                letterSpacing: '0.04em',
                color: '#1A1816',
              }}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span
                  style={{
                    backgroundColor: '#6B2424',
                    color: '#FFFFFF',
                    fontSize: '9px',
                    fontWeight: 700,
                    padding: '2px 6px',
                    borderRadius: '2px',
                    letterSpacing: '0.06em',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
