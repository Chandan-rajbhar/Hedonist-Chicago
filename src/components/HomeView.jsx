import React from 'react';
import { Search, User, Heart, Plus, ArrowRight } from 'lucide-react';
import { ANNOUNCEMENTS, CATEGORIES, PRODUCTS } from '../data/hedonistData';

export default function HomeView({
  onOpenSearch,
  onOpenAccount,
  onSelectCategory,
  onSelectProduct,
  onQuickAdd,
  wishlist,
  onToggleWishlist,
}) {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div style={{ paddingBottom: '100px', backgroundColor: '#FFFFFF' }}>
      {/* Top Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px',
          backgroundColor: '#FFFFFF',
          position: 'sticky',
          top: 0,
          zIndex: 30,
          borderBottom: '1px solid var(--border-light)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="24" height="24" viewBox="0 0 64 64" fill="none">
            <polygon
              points="32,4 56,18 56,46 32,60 8,46 8,18"
              stroke="#1A1816"
              strokeWidth="4"
            />
            <text
              x="32"
              y="39"
              textAnchor="middle"
              fill="#1A1816"
              fontSize="24"
              fontWeight="700"
            >
              H
            </text>
          </svg>
          <div>
            <div
              style={{
                fontSize: '16px',
                fontWeight: 800,
                letterSpacing: '0.14em',
                lineHeight: 1,
              }}
            >
              HEDONIST
            </div>
            <div
              style={{
                fontSize: '8px',
                fontWeight: 600,
                letterSpacing: '0.26em',
                color: 'var(--text-secondary)',
                marginTop: '2px',
              }}
            >
              CHICAGO
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={onOpenSearch} aria-label="Search">
            <Search size={21} strokeWidth={1.7} />
          </button>
          <button onClick={onOpenAccount} aria-label="Account">
            <User size={21} strokeWidth={1.7} />
          </button>
        </div>
      </header>

      {/* Hero Banner (Snitch-style full-bleed editorial) */}
      <div
        style={{
          position: 'relative',
          height: '420px',
          backgroundColor: '#FAF8F5',
          overflow: 'hidden',
        }}
      >
        <img
          src="/images/hero-leather.jpg"
          alt="Hedonist Chicago Full-Grain Leather"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.86)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(26,24,22,0.18) 0%, rgba(26,24,22,0.72) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '24px 18px',
            color: '#FFFFFF',
          }}
        >
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.18em',
              backgroundColor: '#3B5228',
              alignSelf: 'flex-start',
              padding: '4px 10px',
              borderRadius: '4px',
              marginBottom: '10px',
            }}
          >
            FREE MONOGRAMMING
          </span>
          <h1
            style={{
              fontSize: '30px',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              marginBottom: '8px',
            }}
          >
            MADE
            <br />
            PERSONAL.
          </h1>
          <p
            style={{
              fontSize: '13px',
              color: '#EAE4DC',
              marginBottom: '16px',
              maxWidth: '280px',
              lineHeight: 1.4,
            }}
          >
            Full-grain vegetable-tanned leather wallets, belts & handmade goods.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => onSelectCategory('womens-wallets')}
              style={{
                backgroundColor: '#3B5228',
                color: '#FFFFFF',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                padding: '10px 14px',
                borderRadius: '4px',
              }}
            >
              FOR HER
            </button>
            <button
              onClick={() => onSelectCategory('mens-wallets')}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#1A1816',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                padding: '10px 14px',
                borderRadius: '4px',
              }}
            >
              FOR HIM
            </button>
          </div>
        </div>
      </div>

      {/* SHOP BY CATEGORY (Snitch 3x3 Grid) */}
      <section style={{ padding: '22px 16px 12px' }}>
        <div style={{ marginBottom: '14px' }}>
          <div
            style={{
              fontSize: '13px',
              fontWeight: 500,
              letterSpacing: '0.08em',
              color: 'var(--text-secondary)',
            }}
          >
            SHOP BY
          </div>
          <h2
            style={{
              fontSize: '22px',
              fontWeight: 800,
              letterSpacing: '0.02em',
            }}
          >
            CATEGORY
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            borderTop: '1px solid #C86D51',
            borderLeft: '1px solid var(--border-light)',
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '10px 6px 12px',
                borderRight: '1px solid var(--border-light)',
                borderBottom: '1px solid var(--border-light)',
                backgroundColor: '#FFFFFF',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginBottom: '6px',
                  minHeight: '16px',
                }}
              >
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    color: '#1A1816',
                  }}
                >
                  {cat.title}
                </span>
                {cat.badge && (
                  <span
                    style={{
                      fontSize: '7px',
                      fontWeight: 700,
                      color: '#B84A32',
                      border: '1px solid #E5B4A8',
                      borderRadius: '999px',
                      padding: '1px 4px',
                    }}
                  >
                    {cat.badge}
                  </span>
                )}
              </div>
              <img
                src={cat.image}
                alt={cat.title}
                style={{
                  width: '100%',
                  height: '86px',
                  objectFit: 'cover',
                  borderRadius: '4px',
                }}
              />
            </button>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <button
            onClick={() => onSelectCategory('all')}
            style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
            }}
          >
            SHOP ALL
          </button>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section style={{ padding: '16px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px',
          }}
        >
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, letterSpacing: '0.04em' }}>
              BEST SELLERS
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
              The leather goods our customers buy most.
            </p>
          </div>
          <button
            onClick={() => onSelectCategory('bestsellers')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '11px',
              fontWeight: 600,
            }}
          >
            VIEW ALL <ArrowRight size={14} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
          }}
        >
          {bestSellers.map((product) => {
            const isWished = wishlist.includes(product.id);
            return (
              <div
                key={product.id}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--border-light)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                }}
              >
                <div style={{ position: 'relative' }}>
                  <img
                    src={product.image}
                    alt={product.shortName}
                    onClick={() => onSelectProduct(product)}
                    style={{
                      width: '100%',
                      height: '165px',
                      objectFit: 'cover',
                      cursor: 'pointer',
                    }}
                  />
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      backgroundColor: 'rgba(255,255,255,0.9)',
                      borderRadius: '999px',
                      width: '28px',
                      height: '28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Heart
                      size={15}
                      fill={isWished ? '#6B2424' : 'none'}
                      color={isWished ? '#6B2424' : '#1A1816'}
                    />
                  </button>
                </div>
                <div style={{ padding: '10px' }}>
                  <div
                    onClick={() => onSelectProduct(product)}
                    style={{
                      fontSize: '12px',
                      fontWeight: 500,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      cursor: 'pointer',
                      marginBottom: '4px',
                    }}
                  >
                    {product.shortName}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span style={{ fontSize: '13px', fontWeight: 700 }}>
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => onQuickAdd(product)}
                      aria-label="Quick add"
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '4px',
                        border: '1px solid var(--border-strong)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
