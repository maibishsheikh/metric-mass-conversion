import React from 'react';

export default function StarRating({ stars = 0, size = 'md' }) {
  const count = Math.max(0, Math.min(3, stars || 0));
  const fontSize = size === 'sm' ? '0.9rem' : size === 'lg' ? '1.8rem' : '1.2rem';

  return (
    <div style={{ display: 'inline-flex', gap: '3px', fontSize }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            color: i < count ? '#ffd54f' : 'rgba(255,255,255,0.2)',
            filter: i < count ? 'drop-shadow(0 0 4px rgba(255,213,79,0.5))' : 'none',
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}
