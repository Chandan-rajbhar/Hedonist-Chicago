import React, { useState, useMemo } from 'react';
import { Search, Mic, Camera, X, ArrowUpRight } from 'lucide-react';
import { MENU_ITEMS, PRODUCTS } from '../data/hedonistData';

const TRENDING_SEARCHES = [
  'Croco Wallet',
  'Ratchet Belt',
  'Handmade',
  'Watch Band',
  'Trifold',
  'Luggage Tag',
];

export default function MenuView({ onSelectCategory, onSearchSubmit, onSelectProduct }) {
  const [query, setQuery] = useState('');

  const liveResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.leatherType.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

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
          marginBottom: '14px',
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
        {query ? (
          <button onClick={() => setQuery('')} aria-label="Clear search">
            <X size={18} strokeWidth={1.8} color="#1A1816" />
          </button>
        ) : (
          <>
            <Mic size={18} strokeWidth={1.6} color="#6E6862" />
            <Camera size={18} strokeWidth={1.6} color="#6E6862" />
          </>
        )}
      </div>

      {/* Live Search Results when typing */}
      {query.trim() ? (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px',
            }}
          >
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {liveResults.length} {liveResults.length === 1 ? 'RESULT' : 'RESULTS'} FOR &ldquo;
              {query.toUpperCase()}&rdquo;
            </span>
            {liveResults.length > 0 && (
              <button
                onClick={() => onSearchSubmit(query.trim())}
                style={{ fontSize: '11px', fontWeight: 700, textDecoration: 'underline' }}
              >
                VIEW ALL
              </button>
            )}
          </div>

          {liveResults.length === 0 ? (
            <div
              style={{
                padding: '32px 12px',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                fontSize: '13px',
              }}
            >
              No matching leather goods found. Try &ldquo;Wallet&rdquo;, &ldquo;Belt&rdquo;, or
              &ldquo;Handmade&rdquo;.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {liveResults.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectProduct(item)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px',
                    border: '1px solid var(--border-light)',
                    borderRadius: '6px',
                    textAlign: 'left',
                    backgroundColor: '#FAF8F5',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.shortName}
                    style={{
                      width: '52px',
                      height: '52px',
                      objectFit: 'cover',
                      borderRadius: '4px',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.shortName}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                      {item.leatherType} • ${item.price.toFixed(2)}
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="#6E6862" />
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Trending Searches */}
          <div style={{ marginBottom: '20px' }}>
            <div
              style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: 'var(--text-secondary)',
                marginBottom: '8px',
              }}
            >
              TRENDING SEARCHES
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {TRENDING_SEARCHES.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  style={{
                    fontSize: '11px',
                    fontWeight: 500,
                    padding: '6px 10px',
                    borderRadius: '999px',
                    backgroundColor: '#FAF8F5',
                    border: '1px solid var(--border-light)',
                    color: '#1A1816',
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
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
        </>
      )}
    </div>
  );
}
