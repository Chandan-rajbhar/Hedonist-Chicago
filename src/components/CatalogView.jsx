import React, { useState, useMemo } from 'react';
import {
  ChevronLeft,
  Search,
  Heart,
  Plus,
  ArrowUpDown,
  SlidersHorizontal,
  LayoutGrid,
  Square,
  Grid3x3,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../data/hedonistData';

export default function CatalogView({
  title,
  filterType,
  searchQuery,
  onBack,
  onOpenSearch,
  onSelectProduct,
  onQuickAdd,
  wishlist,
  onToggleWishlist,
}) {
  const [activeChip, setActiveChip] = useState('ALL');
  const [sortBy, setSortBy] = useState('featured');
  const [columns, setColumns] = useState(2);

  const chips = ['ALL', 'PERSONALIZED', 'RFID', 'HANDMADE', 'UNDER $65'];

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (filterType === 'new') {
      list = list.filter((p) => p.isNew);
    } else if (filterType === 'bestsellers') {
      list = list.filter((p) => p.isBestSeller);
    } else if (filterType && filterType !== 'all' && filterType !== 'search') {
      list = list.filter((p) => p.category === filterType);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.leatherType.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (activeChip === 'PERSONALIZED') {
      list = list.filter((p) => p.personalizable);
    } else if (activeChip === 'RFID') {
      list = list.filter((p) => p.rfid);
    } else if (activeChip === 'HANDMADE') {
      list = list.filter((p) => p.category === 'handmade' || p.leatherType.includes('Hand'));
    } else if (activeChip === 'UNDER $65') {
      list = list.filter((p) => p.price < 65);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [filterType, searchQuery, activeChip, sortBy]);

  const cycleSort = () => {
    if (sortBy === 'featured') setSortBy('price-asc');
    else if (sortBy === 'price-asc') setSortBy('price-desc');
    else setSortBy('featured');
  };

  return (
    <div style={{ paddingBottom: '100px', backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      {/* Sticky Header + Filter Chips + Sort/Filter Bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          backgroundColor: '#FFFFFF',
          zIndex: 30,
        }}
      >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px',
          borderBottom: '1px solid var(--border-light)',
          backgroundColor: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={onBack} aria-label="Back">
            <ChevronLeft size={22} />
          </button>
          <h1 style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '0.06em' }}>
            {title}
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button onClick={onOpenSearch} aria-label="Search">
            <Search size={20} strokeWidth={1.7} />
          </button>
          <Heart size={20} strokeWidth={1.7} />
        </div>
      </header>

      {/* Horizontal Filter Chips */}
      <div
        className="no-scrollbar"
        style={{
          display: 'flex',
          gap: '18px',
          padding: '12px 16px',
          overflowX: 'auto',
          borderBottom: '1px solid var(--border-light)',
          whiteSpace: 'nowrap',
        }}
      >
        {chips.map((chip) => {
          const isActive = activeChip === chip;
          return (
            <button
              key={chip}
              onClick={() => setActiveChip(chip)}
              style={{
                fontSize: '12px',
                fontWeight: isActive ? 700 : 400,
                color: isActive ? '#1A1816' : 'var(--text-secondary)',
                borderBottom: isActive ? '2px solid #1A1816' : '2px solid transparent',
                paddingBottom: '4px',
              }}
            >
              {chip}
            </button>
          );
        })}
      </div>

      {/* View Switcher + Sort & Filter Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          borderBottom: '1px solid var(--border-light)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={() => setColumns(2)} aria-label="2 columns">
            <LayoutGrid size={18} color={columns === 2 ? '#1A1816' : '#9A938C'} />
          </button>
          <button onClick={() => setColumns(1)} aria-label="1 column">
            <Square size={18} color={columns === 1 ? '#1A1816' : '#9A938C'} />
          </button>
          <button onClick={() => setColumns(3)} aria-label="3 columns">
            <Grid3x3 size={18} color={columns === 3 ? '#1A1816' : '#9A938C'} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={cycleSort}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.06em',
            }}
          >
            <ArrowUpDown size={14} />
            SORT {sortBy === 'price-asc' ? '(LOW)' : sortBy === 'price-desc' ? '(HIGH)' : ''}
          </button>
          <span style={{ color: 'var(--border-strong)' }}>|</span>
          <button
            onClick={() => setActiveChip('ALL')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.06em',
            }}
          >
            <SlidersHorizontal size={14} />
            FILTER
          </button>
        </div>
      </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          No leather goods matched your filter.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: '12px',
            padding: '12px 16px',
          }}
        >
          {filteredProducts.map((product) => {
            const isWished = wishlist.includes(product.id);
            return (
              <div key={product.id} style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <div style={{ position: 'relative', backgroundColor: '#FAF8F5' }}>
                  <img
                    src={product.image}
                    alt={product.shortName}
                    onClick={() => onSelectProduct(product)}
                    style={{
                      width: '100%',
                      height: columns === 1 ? '280px' : columns === 3 ? '120px' : '195px',
                      objectFit: 'cover',
                      cursor: 'pointer',
                    }}
                  />
                  {product.originalPrice && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '8px',
                        left: '8px',
                        backgroundColor: '#FFFFFF',
                        color: '#6B2424',
                        fontSize: '9px',
                        fontWeight: 700,
                        padding: '2px 6px',
                        border: '1px solid var(--border-light)',
                      }}
                    >
                      SAVE ${product.originalPrice - product.price}
                    </span>
                  )}
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                    }}
                  >
                    <Heart
                      size={18}
                      fill={isWished ? '#6B2424' : 'rgba(255,255,255,0.6)'}
                      color={isWished ? '#6B2424' : '#1A1816'}
                    />
                  </button>
                </div>

                <div style={{ paddingTop: '8px' }}>
                  <div
                    onClick={() => onSelectProduct(product)}
                    style={{
                      fontSize: '12px',
                      fontWeight: 500,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      cursor: 'pointer',
                    }}
                  >
                    {product.shortName}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: '4px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 700 }}>
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span
                          style={{
                            fontSize: '11px',
                            color: 'var(--text-muted)',
                            textDecoration: 'line-through',
                          }}
                        >
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => onQuickAdd(product)}
                      aria-label="Add to bag"
                      style={{ padding: '2px' }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* Color Swatches */}
                  {columns !== 3 && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '6px',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {product.colors.slice(0, 4).map((hex, i) => (
                          <span
                            key={i}
                            style={{
                              width: '10px',
                              height: '10px',
                              backgroundColor: hex,
                              border: '1px solid #D5CDC2',
                            }}
                          />
                        ))}
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px',
                          fontSize: '10px',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <Star size={10} fill="#D4AF37" color="#D4AF37" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
