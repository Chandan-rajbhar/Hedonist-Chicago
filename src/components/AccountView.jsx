import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  User,
  MapPin,
  Box,
  RotateCcw,
  Gift,
  ShieldCheck,
  Star,
  Tag,
  Sparkles,
  Award,
  Sun,
} from 'lucide-react';

export default function AccountView({ onBack }) {
  const [notice, setNotice] = useState(null);

  const sections = [
    {
      title: 'ACCOUNT',
      items: [
        { icon: User, label: 'PROFILE', info: 'Chicago, IL • Verified Member' },
        { icon: MapPin, label: 'SAVED ADDRESSES', info: 'Manage US & International shipping' },
      ],
    },
    {
      title: 'SHOPPING',
      items: [
        { icon: Box, label: 'ORDERS', info: 'Track insured US & global deliveries' },
        { icon: RotateCcw, label: 'REFUNDS & EXCHANGES', info: '30-Day US Returns • Easy Exchanges' },
        { icon: Gift, label: 'GIFTING & MONOGRAMMING', info: 'Free hot-stamping & foil options' },
        { icon: ShieldCheck, label: '1-YEAR WARRANTY', info: 'Claim via contact@hedonist-chicago.com' },
        { icon: Star, label: 'RATE AND REVIEW', info: 'Share your patina & leather story' },
        { icon: Tag, label: 'STORE COUPONS', badge: 'NEW', info: 'HEDONIST10 — 10% off $120+' },
      ],
    },
    {
      title: 'COMMUNITY',
      items: [
        { icon: Sparkles, label: 'LEATHER CARE GUIDE', info: 'Full-grain vegetable-tanned care' },
        { icon: Award, label: 'ARTISAN WORKSHOPS', info: 'Hand saddle-stitched small batches' },
      ],
    },
    {
      title: 'MORE',
      items: [{ icon: Sun, label: 'APPEARANCE', info: 'Warm Parchment & Espresso Theme' }],
    },
  ];

  return (
    <div style={{ paddingBottom: '100px', backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 16px',
          borderBottom: '1px solid var(--border-light)',
          position: 'sticky',
          top: 0,
          backgroundColor: '#FFFFFF',
          zIndex: 30,
        }}
      >
        <button onClick={onBack} aria-label="Back">
          <ChevronLeft size={22} />
        </button>
        <h1 style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '0.08em' }}>
          MY HEDONIST ACCOUNT
        </h1>
      </header>

      {notice && (
        <div
          style={{
            margin: '12px 16px 0',
            padding: '10px 12px',
            backgroundColor: '#FAF8F5',
            border: '1px solid var(--border-light)',
            borderRadius: '6px',
            fontSize: '12px',
            color: '#1A1816',
          }}
        >
          {notice}
        </div>
      )}

      <div style={{ padding: '16px' }}>
        {sections.map((section) => (
          <div key={section.title} style={{ marginBottom: '22px' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                letterSpacing: '0.08em',
                marginBottom: '8px',
              }}
            >
              {section.title}
            </div>

            <div
              style={{
                border: '1px solid var(--border-light)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              {section.items.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={() => setNotice(`${item.label}: ${item.info}`)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 14px',
                      backgroundColor: '#FFFFFF',
                      borderBottom:
                        idx < section.items.length - 1 ? '1px solid var(--border-light)' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <Icon size={19} strokeWidth={1.6} color="#1A1816" />
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 400,
                          letterSpacing: '0.04em',
                          color: '#1A1816',
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {item.badge && (
                        <span
                          style={{
                            backgroundColor: '#F7E6DF',
                            color: '#B84A32',
                            fontSize: '10px',
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: '4px',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight size={16} color="#9A938C" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
