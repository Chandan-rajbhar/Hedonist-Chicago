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
  Check,
  Copy,
} from 'lucide-react';
import { COUPONS } from '../data/hedonistData';

export default function AccountView({ onBack }) {
  const [subPage, setSubPage] = useState(null);
  const [profile, setProfile] = useState({
    name: 'Molly Williams',
    email: 'molly.w@example.com',
    phone: '+1 (312) 555-0194',
    defaultMonogram: 'M.W.',
  });
  const [savedMsg, setSavedMsg] = useState('');
  const [copiedCode, setCopiedCode] = useState('');
  const [claimSubmitted, setClaimSubmitted] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSent, setReviewSent] = useState(false);
  const [themeMode, setThemeMode] = useState('parchment');

  const sections = [
    {
      title: 'ACCOUNT',
      items: [
        { id: 'profile', icon: User, label: 'PROFILE' },
        { id: 'addresses', icon: MapPin, label: 'SAVED ADDRESSES' },
      ],
    },
    {
      title: 'SHOPPING',
      items: [
        { id: 'orders', icon: Box, label: 'ORDERS' },
        { id: 'refunds', icon: RotateCcw, label: 'REFUNDS & EXCHANGES' },
        { id: 'gifting', icon: Gift, label: 'GIFTING & MONOGRAMMING' },
        { id: 'warranty', icon: ShieldCheck, label: '1-YEAR WARRANTY' },
        { id: 'review', icon: Star, label: 'RATE AND REVIEW' },
        { id: 'coupons', icon: Tag, label: 'STORE COUPONS', badge: 'NEW' },
      ],
    },
    {
      title: 'COMMUNITY',
      items: [
        { id: 'care', icon: Sparkles, label: 'LEATHER CARE GUIDE' },
        { id: 'workshops', icon: Award, label: 'ARTISAN WORKSHOPS' },
      ],
    },
    {
      title: 'MORE',
      items: [{ id: 'appearance', icon: Sun, label: 'APPEARANCE' }],
    },
  ];

  const cardStyle = {
    backgroundColor: '#FAF8F5',
    border: '1px solid var(--border-light)',
    borderRadius: '8px',
    padding: '14px',
    marginBottom: '12px',
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    fontSize: '13px',
    border: '1px solid var(--border-strong)',
    borderRadius: '4px',
    backgroundColor: '#FFFFFF',
    marginTop: '4px',
    marginBottom: '12px',
  };

  const primaryBtn = {
    width: '100%',
    backgroundColor: '#1A1816',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.1em',
    padding: '13px',
    borderRadius: '4px',
  };

  const renderSubPage = () => {
    switch (subPage.id) {
      case 'profile':
        return (
          <div style={{ padding: '16px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              FULL NAME
            </div>
            <input
              style={inputStyle}
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            />
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              EMAIL
            </div>
            <input
              style={inputStyle}
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            />
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              PHONE
            </div>
            <input
              style={inputStyle}
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            />
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>
              DEFAULT MONOGRAM INITIALS
            </div>
            <input
              style={inputStyle}
              maxLength={10}
              value={profile.defaultMonogram}
              onChange={(e) => setProfile({ ...profile, defaultMonogram: e.target.value })}
            />
            <button
              style={primaryBtn}
              onClick={() => {
                setSavedMsg('Profile updated');
                setTimeout(() => setSavedMsg(''), 2000);
              }}
            >
              SAVE PROFILE
            </button>
            {savedMsg && (
              <p style={{ marginTop: '10px', fontSize: '12px', color: '#2F6B3B', textAlign: 'center' }}>
                ✓ {savedMsg}
              </p>
            )}
          </div>
        );

      case 'addresses':
        return (
          <div style={{ padding: '16px' }}>
            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <strong style={{ fontSize: '13px' }}>Home (Default)</strong>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    color: '#3B5228',
                    backgroundColor: '#E9EFE4',
                    padding: '2px 8px',
                    borderRadius: '4px',
                  }}
                >
                  US INSURED
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {profile.name}
                <br />
                412 N Michigan Ave, Apt 8B
                <br />
                Chicago, IL 60611 • United States
              </p>
            </div>
            <div style={cardStyle}>
              <strong style={{ fontSize: '13px', display: 'block', marginBottom: '4px' }}>
                Studio / Work
              </strong>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                225 W Wacker Dr, Suite 1400
                <br />
                Chicago, IL 60606 • United States
              </p>
            </div>
          </div>
        );

      case 'orders':
        return (
          <div style={{ padding: '16px' }}>
            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <strong style={{ fontSize: '13px' }}>Order #HC-48219</strong>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#2F6B3B' }}>
                  DELIVERED
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Large Green Croco Leather Trifold Wallet • Monogram: &ldquo;M.W.&rdquo; (Gold Foil)
              </p>
              <strong style={{ fontSize: '13px' }}>$89.00</strong>
            </div>
            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <strong style={{ fontSize: '13px' }}>Order #HC-47902</strong>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#6B2424' }}>
                  IN TRANSIT
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Black Leather Dress Ratchet Belt • 1.38&quot; Silver Frame
              </p>
              <strong style={{ fontSize: '13px' }}>$44.00</strong>
            </div>
          </div>
        );

      case 'refunds':
        return (
          <div style={{ padding: '16px' }}>
            <div style={cardStyle}>
              <strong style={{ fontSize: '14px', display: 'block', marginBottom: '6px' }}>
                30-Day US Returns &amp; Easy Exchanges
              </strong>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                Unused, non-personalized items may be returned or exchanged within 30 days of
                delivery. Custom monogrammed items are final sale unless there is a manufacturing
                defect.
              </p>
            </div>
            <button style={primaryBtn} onClick={() => setSavedMsg('Return portal link sent to your email')}>
              START A RETURN OR EXCHANGE
            </button>
            {savedMsg && (
              <p style={{ marginTop: '10px', fontSize: '12px', color: '#2F6B3B', textAlign: 'center' }}>
                ✓ {savedMsg}
              </p>
            )}
          </div>
        );

      case 'gifting':
        return (
          <div style={{ padding: '16px' }}>
            <div style={cardStyle}>
              <strong style={{ fontSize: '14px', display: 'block', marginBottom: '6px' }}>
                Free Monogramming
              </strong>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                Add initials, a name, or a short message at no extra cost. Choose Blind (no foil),
                Gold, Silver, or Black foil stamping. Personalized orders ship in 1–2 business days.
              </p>
            </div>
            <div style={cardStyle}>
              <strong style={{ fontSize: '14px', display: 'block', marginBottom: '6px' }}>
                Signature Gift Packaging
              </strong>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                Every Hedonist Chicago® wallet and belt arrives in a keepsake presentation box,
                ready for gifting.
              </p>
            </div>
          </div>
        );

      case 'warranty':
        return (
          <div style={{ padding: '16px' }}>
            <div style={cardStyle}>
              <strong style={{ fontSize: '14px', display: 'block', marginBottom: '6px' }}>
                1-Year Manufacturing Defect Warranty
              </strong>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                Covers stitching, hardware, snaps, and zippers for 1 year from purchase. Normal
                wear, patina, and water/heat damage are excluded.
              </p>
            </div>
            {claimSubmitted ? (
              <div style={{ ...cardStyle, borderColor: '#3B5228', color: '#2F6B3B', fontSize: '12px' }}>
                ✓ Warranty claim submitted. Our Chicago team will reply from
                contact@hedonist-chicago.com within 1 business day.
              </div>
            ) : (
              <>
                <input style={inputStyle} placeholder="Order Number (e.g. #HC-48219)" />
                <input style={inputStyle} placeholder="Describe the issue" />
                <button style={primaryBtn} onClick={() => setClaimSubmitted(true)}>
                  SUBMIT WARRANTY CLAIM
                </button>
              </>
            )}
          </div>
        );

      case 'review':
        return (
          <div style={{ padding: '16px' }}>
            <div style={cardStyle}>
              <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>
                Rate Your Hedonist Leather Goods
              </div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} onClick={() => setReviewRating(n)}>
                    <Star
                      size={24}
                      fill={n <= reviewRating ? '#D4AF37' : 'none'}
                      color={n <= reviewRating ? '#D4AF37' : '#9A938C'}
                    />
                  </button>
                ))}
              </div>
              <textarea
                rows={4}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share how your wallet or belt is aging..."
                style={{ ...inputStyle, resize: 'none' }}
              />
              <button style={primaryBtn} onClick={() => setReviewSent(true)}>
                SUBMIT REVIEW
              </button>
              {reviewSent && (
                <p style={{ marginTop: '10px', fontSize: '12px', color: '#2F6B3B', textAlign: 'center' }}>
                  ✓ Thank you for your verified review!
                </p>
              )}
            </div>
          </div>
        );

      case 'coupons':
        return (
          <div style={{ padding: '16px' }}>
            {COUPONS.map((c) => (
              <div key={c.code} style={cardStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ fontSize: '14px', letterSpacing: '0.06em' }}>{c.code}</strong>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      {c.description}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setCopiedCode(c.code);
                      setTimeout(() => setCopiedCode(''), 1800);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      backgroundColor: '#1A1816',
                      color: '#FFFFFF',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '8px 12px',
                      borderRadius: '4px',
                    }}
                  >
                    {copiedCode === c.code ? <Check size={13} /> : <Copy size={13} />}
                    {copiedCode === c.code ? 'COPIED' : 'COPY'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        );

      case 'care':
        return (
          <div style={{ padding: '16px' }}>
            <div style={cardStyle}>
              <strong style={{ fontSize: '14px', display: 'block', marginBottom: '6px' }}>
                Full-Grain Vegetable-Tanned Leather
              </strong>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                • Wipe gently with a dry, soft cloth after daily carry.
                <br />• Avoid prolonged exposure to water or direct heat.
                <br />• Apply a light coat of natural leather balm every 6–12 months to nourish the
                fibers and deepen the patina.
              </p>
            </div>
          </div>
        );

      case 'workshops':
        return (
          <div style={{ padding: '16px' }}>
            <div style={cardStyle}>
              <strong style={{ fontSize: '14px', display: 'block', marginBottom: '6px' }}>
                Hand Saddle-Stitched Craftsmanship
              </strong>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Our Handmade collection is crafted in small batches by independent artisan workshops
                using traditional two-needle saddle stitching—ensuring seams never unravel even if
                a single thread wears through.
              </p>
            </div>
          </div>
        );

      case 'appearance':
        return (
          <div style={{ padding: '16px' }}>
            {[
              { id: 'parchment', label: 'Warm Parchment & Espresso (Default)' },
              { id: 'white', label: 'Crisp Studio White' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setThemeMode(opt.id)}
                style={{
                  ...cardStyle,
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderColor: themeMode === opt.id ? '#1A1816' : 'var(--border-light)',
                }}
              >
                <span style={{ fontSize: '13px', fontWeight: 500 }}>{opt.label}</span>
                {themeMode === opt.id && <Check size={16} color="#3B5228" />}
              </button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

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
        <button
          onClick={() => (subPage ? setSubPage(null) : onBack())}
          aria-label="Back"
        >
          <ChevronLeft size={22} />
        </button>
        <h1 style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '0.08em' }}>
          {subPage ? subPage.label : 'MY HEDONIST ACCOUNT'}
        </h1>
      </header>

      {subPage ? (
        renderSubPage()
      ) : (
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
                      key={item.id}
                      onClick={() => {
                        setSavedMsg('');
                        setSubPage(item);
                      }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '14px 14px',
                        backgroundColor: '#FFFFFF',
                        borderBottom:
                          idx < section.items.length - 1
                            ? '1px solid var(--border-light)'
                            : 'none',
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
      )}
    </div>
  );
}
