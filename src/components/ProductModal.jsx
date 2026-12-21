import React, { useState } from 'react';
import { X, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { FOIL_OPTIONS } from '../data/hedonistData';

export default function ProductModal({ product, onClose, onAddToBag }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [monogram, setMonogram] = useState('');
  const [foil, setFoil] = useState(FOIL_OPTIONS[1].id);

  const handleAdd = () => {
    onAddToBag({
      ...product,
      selectedColor,
      monogram: monogram.trim(),
      foil: monogram.trim() ? foil : null,
      quantity: 1,
    });
    onClose();
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(26,24,22,0.55)',
        zIndex: 80,
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <div
        className="animate-slide-up"
        style={{
          width: '100%',
          maxHeight: '92%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: '18px',
          borderTopRightRadius: '18px',
          padding: '16px 16px 18px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: '#3B5228',
              textTransform: 'uppercase',
            }}
          >
            {product.leatherType}
          </span>
          <button onClick={onClose} aria-label="Close">
            <X size={22} />
          </button>
        </div>

        <div className="no-scrollbar" style={{ overflowY: 'auto', flex: 1, paddingBottom: '10px' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: 'clamp(150px, 24vh, 210px)',
            objectFit: 'cover',
            borderRadius: '8px',
            marginBottom: '12px',
          }}
        />

        <h2 style={{ fontSize: '16px', fontWeight: 700, lineHeight: 1.35, marginBottom: '6px' }}>
          {product.name}
        </h2>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px', fontWeight: 700 }}>${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span
                style={{
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                  textDecoration: 'line-through',
                }}
              >
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
            <Star size={13} fill="#D4AF37" color="#D4AF37" />
            <strong>{product.rating}</strong>
            <span style={{ color: 'var(--text-secondary)' }}>({product.reviews} verified)</span>
          </div>
        </div>

        <p
          style={{
            fontSize: '13px',
            color: 'var(--text-secondary)',
            lineHeight: 1.5,
            marginBottom: '16px',
          }}
        >
          {product.description}
        </p>

        {/* Color Selector */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, marginBottom: '8px' }}>
            LEATHER COLOR
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            {product.colors.map((hex) => (
              <button
                key={hex}
                onClick={() => setSelectedColor(hex)}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '4px',
                  backgroundColor: hex,
                  border:
                    selectedColor === hex ? '2px solid #1A1816' : '1px solid var(--border-strong)',
                  outline: selectedColor === hex ? '2px solid #FFFFFF' : 'none',
                  outlineOffset: '-3px',
                }}
              />
            ))}
          </div>
        </div>

        {/* Free Personalization */}
        {product.personalizable && (
          <div
            style={{
              backgroundColor: '#FAF8F5',
              border: '1px solid var(--border-light)',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '16px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: 700,
                marginBottom: '8px',
              }}
            >
              <Sparkles size={15} color="#3B5228" />
              FREE MONOGRAMMING (OPTIONAL)
            </div>
            <input
              type="text"
              maxLength={14}
              value={monogram}
              onChange={(e) => setMonogram(e.target.value)}
              placeholder="Add initials, name, or short message"
              style={{
                width: '100%',
                padding: '9px 10px',
                fontSize: '13px',
                border: '1px solid var(--border-strong)',
                borderRadius: '4px',
                marginBottom: '10px',
                backgroundColor: '#FFFFFF',
              }}
            />
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {FOIL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setFoil(opt.id)}
                  style={{
                    fontSize: '11px',
                    padding: '5px 8px',
                    borderRadius: '4px',
                    border: foil === opt.id ? '1.5px solid #1A1816' : '1px solid var(--border-light)',
                    backgroundColor: foil === opt.id ? '#FFFFFF' : 'transparent',
                    fontWeight: foil === opt.id ? 600 : 400,
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '11px',
            color: 'var(--text-secondary)',
            marginBottom: '6px',
          }}
        >
          <ShieldCheck size={16} color="#3B5228" />
          <span>1-Year Warranty • Free US Insured Shipping • Ships in 1–2 Days</span>
        </div>
        </div>

        <button
          onClick={handleAdd}
          style={{
            width: '100%',
            flexShrink: 0,
            backgroundColor: '#1A1816',
            color: '#FFFFFF',
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            padding: '14px',
            borderRadius: '4px',
            marginTop: '6px',
          }}
        >
          ADD TO BAG — ${product.price.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
