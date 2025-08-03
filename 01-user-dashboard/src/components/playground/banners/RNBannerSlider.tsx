'use client';

import React from 'react';

export interface BannerItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  backgroundColor: string;
  textColor?: string;
  buttonText?: string;
  discount?: string;
}

export interface RNBannerSliderProps {
  banners: BannerItem[];
  onBannerClick?: (bannerId: string) => void;
  showTitle?: boolean;
  title?: string;
}

const RNBannerSlider: React.FC<RNBannerSliderProps> = ({
  banners,
  onBannerClick,
  showTitle = true,
  title = "Hot offers"
}) => {
  const handleBannerClick = (bannerId: string) => {
    if (onBannerClick) {
      onBannerClick(bannerId);
    }
  };

  return (
    <div style={{ marginBottom: '5px' }}>
      {showTitle && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 16px',
            marginBottom: '8px'
          }}
        >
          <h3
            style={{
              fontSize: '32px',
              lineHeight: '38.4px', // 32 * 1.2
              color: '#000000',
              fontWeight: '600',
              fontFamily: '"Lato", system-ui, sans-serif',
              margin: 0
            }}
          >
            {title}
          </h3>
          <button
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              color: '#10B981'
            }}
            onClick={() => console.log('View all clicked')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      )}
      
      <div
        style={{
          display: 'flex',
          overflowX: 'auto',
          gap: '10px',
          padding: '0 16px',
          scrollbarWidth: 'none', // Firefox
          msOverflowStyle: 'none' // IE
        }}
        className="rn-banner-scroll"
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            onClick={() => handleBannerClick(banner.id)}
            style={{
              minWidth: '323px',
              width: '323px',
              height: '160px',
              borderRadius: '20px',
              background: banner.imageUrl 
                ? `url(${banner.imageUrl}) center/cover` 
                : banner.backgroundColor,
              cursor: 'pointer',
              position: 'relative' as const,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
            }}
            className="rn-banner-item"
          >
            {/* Gradient overlay для лучшей читаемости текста */}
            {banner.imageUrl && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(45deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 100%)',
                  borderRadius: '20px'
                }}
              />
            )}
            
            {/* Discount badge */}
            {banner.discount && (
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  backgroundColor: '#FF4757',
                  color: '#FFFFFF',
                  padding: '6px 12px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '600',
                  fontFamily: '"Lato", system-ui, sans-serif'
                }}
              >
                {banner.discount}
              </div>
            )}
            
            {/* Content */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                textAlign: 'center' as const,
                padding: '0 20px'
              }}
            >
              <h4
                style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: banner.textColor || '#FFFFFF',
                  margin: '0 0 8px 0',
                  fontFamily: '"Lato", system-ui, sans-serif',
                  textShadow: banner.imageUrl ? '0 2px 4px rgba(0,0,0,0.3)' : 'none'
                }}
              >
                {banner.title}
              </h4>
              
              {banner.subtitle && (
                <p
                  style={{
                    fontSize: '16px',
                    fontWeight: '400',
                    color: banner.textColor || '#FFFFFF',
                    margin: '0 0 16px 0',
                    opacity: 0.9,
                    fontFamily: '"Lato", system-ui, sans-serif',
                    textShadow: banner.imageUrl ? '0 1px 2px rgba(0,0,0,0.3)' : 'none'
                  }}
                >
                  {banner.subtitle}
                </p>
              )}
              
              {banner.buttonText && (
                <button
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: banner.backgroundColor,
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontFamily: '"Lato", system-ui, sans-serif',
                    transition: 'transform 0.2s ease',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log(`Button clicked for banner: ${banner.id}`);
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  {banner.buttonText}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        .rn-banner-scroll::-webkit-scrollbar {
          display: none;
        }
        .rn-banner-item:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15) !important;
        }
        .rn-banner-item:active {
          transform: translateY(0px) !important;
        }
      `}</style>
    </div>
  );
};

export default RNBannerSlider;