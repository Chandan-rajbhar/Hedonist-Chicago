import React from 'react';

export default function SplashScreen() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        maxWidth: '430px',
        margin: '0 auto',
        backgroundColor: '#0A0908',
        color: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <div style={{ marginBottom: '28px' }}>
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <polygon
            points="32,4 56,18 56,46 32,60 8,46 8,18"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="20"
            fontWeight="700"
            letterSpacing="2"
          >
            H
          </text>
        </svg>
      </div>
      <div
        style={{
          fontSize: '22px',
          fontWeight: 700,
          letterSpacing: '0.14em',
          lineHeight: 1.35,
          textTransform: 'uppercase',
        }}
      >
        YOUR EVERYDAY
        <br />
        <span style={{ color: '#C86D51' }}>NEXT</span> HEIRLOOM
      </div>
      <div
        style={{
          marginTop: '14px',
          fontSize: '11px',
          letterSpacing: '0.25em',
          color: '#9A938C',
          textTransform: 'uppercase',
        }}
      >
        HEDONIST CHICAGO®
      </div>
    </div>
  );
}
