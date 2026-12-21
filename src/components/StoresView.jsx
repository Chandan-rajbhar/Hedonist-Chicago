import React from 'react';
import { MapPin, ShieldCheck, Truck, Sparkles } from 'lucide-react';

export default function StoresView() {
  return (
    <div style={{ padding: '18px 16px 100px', backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '0.04em', marginBottom: '6px' }}>
        HEDONIST CHICAGO®
      </h1>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
        Designed in Chicago. Crafted in select artisan workshops for everyday carry.
      </p>

      <div
        style={{
          backgroundColor: '#FAF8F5',
          border: '1px solid var(--border-light)',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <MapPin size={18} color="#6B2424" />
          <strong style={{ fontSize: '14px' }}>Chicago Studio &amp; Fulfillment</strong>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Chicago, Illinois • Direct-to-Consumer
          <br />
          Support: contact@hedonist-chicago.com
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            padding: '14px',
            border: '1px solid var(--border-light)',
            borderRadius: '8px',
          }}
        >
          <Sparkles size={20} color="#3B5228" />
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700 }}>Free Monogramming</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Hot-stamped initials or foil stamping ships in 1–2 business days.
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '12px',
            padding: '14px',
            border: '1px solid var(--border-light)',
            borderRadius: '8px',
          }}
        >
          <Truck size={20} color="#3B5228" />
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700 }}>Free Insured US Shipping</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Plus 30-day US returns and easy exchanges.
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '12px',
            padding: '14px',
            border: '1px solid var(--border-light)',
            borderRadius: '8px',
          }}
        >
          <ShieldCheck size={20} color="#3B5228" />
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700 }}>1-Year Warranty</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Full coverage against manufacturing, stitching, or hardware defects.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
