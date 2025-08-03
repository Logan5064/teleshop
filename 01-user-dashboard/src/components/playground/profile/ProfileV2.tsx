'use client';

import React from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons } from '../icons';

interface ProfileV2Props {
  className?: string;
}

const ProfileV2: React.FC<ProfileV2Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();

  const profileStats = [
    { label: 'Заказов', value: '12', icon: <InterfaceIcons.Clipboard size={20} color="rgba(255,255,255,0.9)" /> },
    { label: 'Баллов', value: '250', icon: <InterfaceIcons.Star size={20} color="rgba(255,255,255,0.9)" /> },
    { label: 'Уровень', value: 'Gold', icon: <InterfaceIcons.Gift size={20} color="rgba(255,255,255,0.9)" /> }
  ];

  const menuSections = [
    {
      title: 'Покупки',
      items: [
        { icon: <InterfaceIcons.Basket size={18} color={themeColors.primary} />, title: 'Мои заказы', badge: '3' },
        { icon: <InterfaceIcons.Star size={18} color={themeColors.primary} />, title: 'Избранное', badge: '7' },
        { icon: <InterfaceIcons.Gift size={18} color={themeColors.primary} />, title: 'Промокоды' },
      ]
    },
    {
      title: 'Настройки',
      items: [
        { icon: <InterfaceIcons.Camera size={18} color={themeColors.primary} />, title: 'Способы оплаты' },
        { icon: <InterfaceIcons.MapPin size={18} color={themeColors.primary} />, title: 'Адреса доставки' },
        { icon: <InterfaceIcons.Check size={18} color={themeColors.primary} />, title: 'Уведомления' },
      ]
    },
    {
      title: 'Поддержка',
      items: [
        { icon: <InterfaceIcons.Phone size={18} color={themeColors.primary} />, title: 'Чат с поддержкой' },
        { icon: <InterfaceIcons.Info size={18} color={themeColors.primary} />, title: 'Помощь и FAQ' },
        { icon: <InterfaceIcons.Star size={18} color={themeColors.primary} />, title: 'Оценить приложение' },
      ]
    }
  ];

  return (
    <div style={{ 
      width: '100%',
      maxWidth: '390px',
      margin: '0 auto',
      background: isDarkMode 
        ? 'linear-gradient(180deg, #1A1A1A 0%, #2D2D2D 100%)' 
        : 'linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)',
      minHeight: `${safeViewportHeight}px`,
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Header with enhanced gradient background */}
      <div style={{
        background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.link} 50%, ${themeColors.primary}E6 100%)`,
        padding: '32px 20px 40px 20px',
        position: 'relative',
        overflow: 'hidden',
        borderBottomLeftRadius: '24px',
        borderBottomRightRadius: '24px'
      }}>
        {/* Enhanced background patterns */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '160px',
          height: '160px',
          background: 'rgba(255,255,255,0.12)',
          borderRadius: '50%',
          filter: 'blur(2px)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '-30px',
          width: '100px',
          height: '100px',
          background: 'rgba(255,255,255,0.08)',
          borderRadius: '50%',
          filter: 'blur(1px)'
        }} />
        
        {/* Profile info */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <div style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.25)',
              border: '4px solid rgba(255,255,255,0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '20px',
              fontSize: '36px',
              fontWeight: '600',
              color: themeColors.primaryText,
              backdropFilter: 'blur(20px)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
              position: 'relative'
            }}>
              {user?.first_name?.charAt(0) || '👤'}
              <div style={{
                position: 'absolute',
                inset: '-2px',
                borderRadius: '50%',
                padding: '2px',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.2))',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
              }} />
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{
                margin: '0 0 4px 0',
                fontSize: '24px',
                fontWeight: '700',
                color: themeColors.primaryText
              }}>
                {user ? `${user.first_name}${user.last_name ? ' ' + user.last_name : ''}` : 'Иван Иванов'}
              </h1>
              <p style={{
                margin: 0,
                fontSize: '16px',
                color: 'rgba(255,255,255,0.8)'
              }}>
                {user?.username ? `@${user.username}` : '@username'}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex',
            gap: '16px'
          }}>
            {profileStats.map((stat, index) => (
              <div key={index} style={{
                flex: 1,
                background: 'linear-gradient(145deg, rgba(255,255,255,0.25), rgba(255,255,255,0.1))',
                borderRadius: '20px',
                padding: '16px 12px',
                textAlign: 'center',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
              }}>
                <div style={{ marginBottom: '8px' }}>{stat.icon}</div>
                <div style={{ 
                  fontSize: '20px', 
                  fontWeight: '800', 
                  color: themeColors.primaryText,
                  marginBottom: '4px',
                  letterSpacing: '-0.5px'
                }}>
                  {stat.value}
                </div>
                <div style={{ 
                  fontSize: '11px', 
                  color: 'rgba(255,255,255,0.85)',
                  fontWeight: '500',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px' }}>
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} style={{ marginBottom: '32px' }}>
            {/* Section title */}
            <h3 style={{
              fontSize: '13px',
              fontWeight: '700',
              color: themeColors.hint,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              margin: '0 0 16px 0',
              paddingLeft: '8px'
            }}>
              {section.title}
            </h3>

            {/* Section items */}
            <div style={{
              background: isDarkMode 
                ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
                : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: isDarkMode 
                ? '0 8px 32px rgba(0,0,0,0.3)' 
                : '0 8px 32px rgba(0,0,0,0.08)',
              border: isDarkMode 
                ? '1px solid rgba(255,255,255,0.1)' 
                : '1px solid rgba(0,0,0,0.05)'
            }}>
              {section.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  onClick={() => {
                    webApp?.HapticFeedback?.selectionChanged();
                    webApp?.showAlert(`Открыт раздел: ${item.title}`);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '20px',
                    border: 'none',
                    backgroundColor: 'transparent',
                    cursor: 'pointer',
                    borderBottom: itemIndex < section.items.length - 1 
                      ? `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}` 
                      : 'none',
                    transition: 'all 0.3s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = isDarkMode 
                      ? 'rgba(255,255,255,0.05)' 
                      : 'rgba(0,0,0,0.02)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.transform = 'translateX(0px)';
                  }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: `linear-gradient(145deg, ${themeColors.primary}20, ${themeColors.primary}10)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '16px',
                    boxShadow: `0 4px 12px ${themeColors.primary}15`,
                    border: `1px solid ${themeColors.primary}20`
                  }}>
                    {item.icon}
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{
                      fontSize: '16px',
                      fontWeight: '500',
                      color: themeColors.text
                    }}>
                      {item.title}
                    </div>
                  </div>
                  {item.badge && (
                    <div style={{
                      backgroundColor: themeColors.primary,
                      color: themeColors.primaryText,
                      fontSize: '12px',
                      fontWeight: '600',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      marginRight: '8px'
                    }}>
                      {item.badge}
                    </div>
                  )}
                  <div style={{
                    fontSize: '16px',
                    color: themeColors.hint
                  }}>
                    →
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <button
          onClick={() => {
            webApp?.HapticFeedback?.impactOccurred('medium');
            webApp?.showConfirm('Вы действительно хотите выйти?', (confirmed: boolean) => {
              if (confirmed) {
                webApp?.close();
              }
            });
          }}
          style={{
            width: '100%',
            padding: '16px',
            backgroundColor: themeColors.background,
            border: `2px solid #EF4444`,
            borderRadius: '16px',
            fontSize: '16px',
            fontWeight: '600',
            color: '#EF4444',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '80px'
          }}
        >
          <InterfaceIcons.Cross size={16} color="#EF4444" />
          Выйти из аккаунта
        </button>
      </div>
    </div>
  );
};

export default ProfileV2;