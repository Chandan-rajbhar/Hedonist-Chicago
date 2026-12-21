import React, { useState } from 'react';
import { ChevronLeft, Heart, Coins, Percent, Gift, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function BagView({
  bag,
  onBack,
  onUpdateQty,
  onRemoveItem,
  onMoveToWishlist,
  onClearBag,
}) {
  const [useCredits, setUseCredits] = useState(false);
  const [couponApplied, setCouponApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const threshold = 120;
  const awayFromDiscount = Math.max(0, threshold - subtotal);
  const couponDiscount = couponApplied && subtotal >= threshold ? subtotal * 0.1 : 0;
  const creditDiscount = useCredits && subtotal > 0 ? Math.min(10, subtotal - couponDiscount) : 0;
  const total = Math.max(0, subtotal - couponDiscount - creditDiscount);

  if (orderPlaced) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          textAlign: 'center',
          backgroundColor: '#FFFFFF',
        }}
      >
        <CheckCircle2 size={54} color="#3B5228" style={{ marginBottom: '16px' }} />
        <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>
          ORDER CONFIRMED
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '22px' }}>
          Thank you for shopping Hedonist Chicago®. Your full-grain leather goods will ship with
          insured US delivery within 1–2 business days.
        </p>
        <button
          onClick={() => {
            setOrderPlaced(false);
            onBack();
          }}
          style={{
            backgroundColor: '#1A1816',
            color: '#FFFFFF',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            padding: '14px 28px',
          }}
        >
          CONTINUE SHOPPING
        </button>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '110px', backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px',
          borderBottom: '1px solid var(--border-light)',
          position: 'sticky',
          top: 0,
          backgroundColor: '#FFFFFF',
          zIndex: 30,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={onBack} aria-label="Back">
            <ChevronLeft size={22} />
          </button>
          <h1 style={{ fontSize: '16px', fontWeight: 700, letterSpacing: '0.06em' }}>BAG</h1>
        </div>
        <Heart size={20} strokeWidth={1.7} />
      </header>

      {bag.length === 0 ? (
        <div style={{ padding: '64px 24px', textAlign: 'center' }}>
          <p style={{ fontSize: '15px', fontWeight: 600, marginBottom: '8px' }}>
            Your Hedonist Bag is empty
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Explore full-grain leather wallets, ratchet belts & handmade accessories.
          </p>
          <button
            onClick={onBack}
            style={{
              backgroundColor: '#1A1816',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              padding: '12px 24px',
            }}
          >
            EXPLORE COLLECTION
          </button>
        </div>
      ) : (
        <>
          {/* Bag Items */}
          <div>
            {bag.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '14px 16px',
                  borderBottom: '1px solid var(--border-light)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.shortName}
                  style={{
                    width: '100px',
                    height: '125px',
                    objectFit: 'cover',
                    backgroundColor: '#FAF8F5',
                  }}
                />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div
                    style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      marginBottom: '4px',
                      lineHeight: 1.35,
                    }}
                  >
                    {item.shortName}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '4px' }}>
                    ${item.price.toFixed(2)}
                  </div>
                  {item.monogram && (
                    <div style={{ fontSize: '11px', color: '#3B5228', marginBottom: '6px' }}>
                      Monogram: &ldquo;{item.monogram}&rdquo; ({item.foil})
                    </div>
                  )}

                  {/* Quantity */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      marginTop: '4px',
                      fontSize: '14px',
                    }}
                  >
                    <button
                      onClick={() => onUpdateQty(idx, -1)}
                      style={{ fontSize: '16px', padding: '2px 6px' }}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQty(idx, 1)}
                      style={{ fontSize: '16px', padding: '2px 6px' }}
                    >
                      +
                    </button>
                  </div>

                  {/* Wishlist / Delete */}
                  <div
                    style={{
                      display: 'flex',
                      gap: '16px',
                      marginTop: 'auto',
                      paddingTop: '10px',
                      fontSize: '11px',
                      fontWeight: 500,
                      letterSpacing: '0.06em',
                    }}
                  >
                    <button onClick={() => onMoveToWishlist(idx)}>WISHLIST</button>
                    <button onClick={() => onRemoveItem(idx)}>DELETE</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Hedonist Credits */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px',
              borderBottom: '1px solid var(--border-light)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Coins size={20} strokeWidth={1.6} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600 }}>Use Hedonist Credits</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  $10.00 reward balance available
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={useCredits}
              onChange={(e) => setUseCredits(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: '#1A1816' }}
            />
          </div>

          {/* Coupon Row */}
          <div
            onClick={() => {
              if (subtotal >= threshold) setCouponApplied(!couponApplied);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px',
              borderBottom: '1px solid var(--border-light)',
              cursor: 'pointer',
            }}
          >
            <Percent size={20} strokeWidth={1.6} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600 }}>
                {awayFromDiscount > 0 ? (
                  <>
                    Only ${awayFromDiscount.toFixed(2)} Away from{' '}
                    <span style={{ color: '#B84A32' }}>HEDONIST10</span>
                  </>
                ) : (
                  <span style={{ color: '#2F6B3B' }}>
                    {couponApplied ? 'HEDONIST10 Applied (10% Off)' : 'Tap to apply HEDONIST10'}
                  </span>
                )}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11px',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>View all Coupons</span>
                <ChevronRight size={13} />
              </div>
            </div>
          </div>

          {/* Redeem Gift Card */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px',
              borderBottom: '1px solid var(--border-light)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Gift size={20} strokeWidth={1.6} />
              <span style={{ fontSize: '13px', fontWeight: 600 }}>Redeem Gift Card</span>
            </div>
            <button
              style={{
                backgroundColor: '#1A1816',
                color: '#FFFFFF',
                fontSize: '11px',
                fontWeight: 700,
                padding: '8px 14px',
                letterSpacing: '0.06em',
              }}
            >
              ADD
            </button>
          </div>

          {/* Order Summary */}
          <div style={{ padding: '20px 16px' }}>
            <h2
              style={{
                fontSize: '17px',
                fontWeight: 500,
                letterSpacing: '0.06em',
                marginBottom: '16px',
              }}
            >
              ORDER SUMMARY
            </h2>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '13px',
                marginBottom: '10px',
              }}
            >
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '13px',
                marginBottom: '10px',
              }}
            >
              <span>Coupon & Credit Discount</span>
              <span style={{ color: '#2F6B3B' }}>
                -${(couponDiscount + creditDiscount).toFixed(2)}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '13px',
                marginBottom: '14px',
              }}
            >
              <span>Insured US Shipping</span>
              <span style={{ color: '#2F6B3B' }}>FREE</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                paddingTop: '10px',
                borderTop: '1px solid var(--border-light)',
              }}
            >
              <div>
                <span style={{ fontSize: '14px', fontWeight: 700 }}>TOTAL </span>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  *1-Year Warranty Included
                </span>
              </div>
              <span style={{ fontSize: '15px', fontWeight: 700 }}>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Sticky Checkout Button */}
          <div
            style={{
              position: 'fixed',
              bottom: '84px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'calc(100% - 32px)',
              maxWidth: '398px',
              zIndex: 40,
            }}
          >
            <button
              onClick={() => {
                onClearBag();
                setOrderPlaced(true);
              }}
              style={{
                width: '100%',
                backgroundColor: '#0A0908',
                color: '#FFFFFF',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                padding: '15px',
              }}
            >
              SELECT ADDRESS TO CONTINUE
            </button>
          </div>
        </>
      )}
    </div>
  );
}
