import React from 'react';
import { Home, Search, Tag, ShoppingBag, Store } from 'lucide-react';

export default function BottomNav({ activeTab, onSelectTab, bagCount }) {
  const mainTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'menu', label: 'Menu', icon: Search },
    { id: 'new', label: 'New', icon: Tag },
    { id: 'bag', label: 'Bag', icon: ShoppingBag, badge: bagCount },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '14px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 28px)',
        maxWidth: '402px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        zIndex: 50,
      }}
    >
      {/* Main 4-tab floating pill */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          padding: '6px 8px',
          boxShadow: 'var(--shadow-nav)',
          border: '1px solid var(--border-light)',
        }}
      >
        {mainTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px 12px',
                borderRadius: '12px',
                backgroundColor: isActive ? '#F7E6DF' : 'transparent',
                color: isActive ? '#B84A32' : '#1A1816',
                transition: 'all 0.2s ease',
              }}
            >
              <Icon size={20} strokeWidth={1.8} />
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: isActive ? 600 : 500,
                  marginTop: '3px',
                }}
              >
                {tab.label}
              </span>
              {tab.badge > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '2px',
                    right: '6px',
                    backgroundColor: '#6B2424',
                    color: '#FFFFFF',
                    fontSize: '9px',
                    fontWeight: 700,
                    minWidth: '15px',
                    height: '15px',
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 4px',
                  }}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Separate Stores pill (matching Snitch layout) */}
      <button
        onClick={() => onSelectTab('stores')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: activeTab === 'stores' ? '#F7E6DF' : '#FFFFFF',
          color: activeTab === 'stores' ? '#B84A32' : '#1A1816',
          borderRadius: '16px',
          padding: '10px 14px',
          boxShadow: 'var(--shadow-nav)',
          border: '1px solid var(--border-light)',
        }}
      >
        <Store size={20} strokeWidth={1.8} />
        <span style={{ fontSize: '10px', fontWeight: 500, marginTop: '3px' }}>
          Stores
        </span>
      </button>
    </div>
  );
}
