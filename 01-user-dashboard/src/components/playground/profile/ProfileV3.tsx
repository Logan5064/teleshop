'use client';

import React from 'react';
import { useTelegram } from '../TelegramProvider';
import { InterfaceIcons } from '../icons';

interface ProfileV3Props {
  className?: string;
}

const ProfileV3: React.FC<ProfileV3Props> = ({ className = '' }) => {
  const { themeColors, isDarkMode, viewportHeight, safeViewportHeight, webApp, user } = useTelegram();

  const quickActions = [
    { icon: <InterfaceIcons.Basket size={28} color={themeColors.primary} />, title: 'Заказы', description: 'История покупок' },
    { icon: <InterfaceIcons.Star size={28} color={themeColors.primary} />, title: 'Избранное', description: 'Сохраненные товары' },
    { icon: <InterfaceIcons.Gift size={28} color={themeColors.primary} />, title: 'Бонусы', description: 'Промокоды и скидки' },
    { icon: <InterfaceIcons.Camera size={28} color={themeColors.primary} />, title: 'Настройки', description: 'Профиль и уведомления' }
  ];

  const menuItems = [
    { 
      icon: <InterfaceIcons.Camera size={20} color={themeColors.hint} />, 
      title: 'Способы оплаты', 
      subtitle: 'Банковские карты и кошельки',
      hasArrow: true 
    },
    { 
      icon: <InterfaceIcons.MapPin size={20} color={themeColors.hint} />, 
      title: 'Адреса доставки', 
      subtitle: '2 сохраненных адреса',
      hasArrow: true 
    },
    { 
      icon: <InterfaceIcons.Check size={20} color={themeColors.hint} />, 
      title: 'Уведомления', 
      subtitle: 'Push и Email уведомления',
      hasArrow: true 
    },
    { 
      icon: <InterfaceIcons.Camera size={20} color={themeColors.hint} />, 
      title: 'Приватность', 
      subtitle: 'Безопасность аккаунта',
      hasArrow: true 
    },
    { 
      icon: <InterfaceIcons.Phone size={20} color={themeColors.hint} />, 
      title: 'Поддержка', 
      subtitle: 'Помощь и обратная связь',
      hasArrow: true 
    },
    { 
      icon: <InterfaceIcons.Info size={20} color={themeColors.hint} />, 
      title: 'О приложении', 
      subtitle: 'Версия 1.0.0',
      hasArrow: true 
    }
  ];

  return (
    <div style={{ 
      width: '100%',
      maxWidth: '390px',
      margin: '0 auto',
      background: isDarkMode 
        ? 'linear-gradient(180deg, #1A1A1A 0%, #0F0F0F 100%)'
        : 'linear-gradient(180deg, #FAFAFA 0%, #F0F0F0 100%)',
      minHeight: `${safeViewportHeight}px`,
      fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Minimal Header */}
      <div style={{
        padding: '20px 24px 32px 24px',
        textAlign: 'center',
        borderBottom: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`
      }}>
        {/* Large Avatar */}
        <div style={{
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          backgroundColor: themeColors.primary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto',
          fontSize: '40px',
          color: themeColors.primaryText,
          boxShadow: `0 8px 32px ${themeColors.primary}40`
        }}>
          {user?.first_name?.charAt(0) || '👤'}
        </div>

        {/* User Info */}
        <h1 style={{
          margin: '0 0 4px 0',
          fontSize: '28px',
          fontWeight: '300',
          color: themeColors.text,
          letterSpacing: '-0.5px'
        }}>
          {user ? `${user.first_name}${user.last_name ? ' ' + user.last_name : ''}` : 'Иван Иванов'}
        </h1>
        <p style={{
          margin: '0 0 20px 0',
          fontSize: '16px',
          color: themeColors.hint,
          fontWeight: '400'
        }}>
          {user?.username ? `@${user.username}` : '@username'}
        </p>

        {/* Status Badge */}
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          backgroundColor: `${themeColors.primary}15`,
          borderRadius: '20px',
          fontSize: '14px',
          color: themeColors.primary,
          fontWeight: '500'
        }}>
          ✨ Premium пользователь
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: '24px' }}>
        <h2 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: themeColors.text,
          margin: '0 0 16px 0'
        }}>
          Быстрые действия
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: '32px'
        }}>
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => {
                webApp?.HapticFeedback?.impactOccurred('light');
                webApp?.showAlert(`Открыт раздел: ${action.title}`);
              }}
              style={{
                padding: '24px 20px',
                background: isDarkMode 
                  ? 'linear-gradient(145deg, #2A2A2A 0%, #1F1F1F 100%)'
                  : 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
                border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`,
                borderRadius: '20px',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                boxShadow: isDarkMode 
                  ? '0 8px 32px rgba(0,0,0,0.4)' 
                  : '0 8px 32px rgba(0,0,0,0.08)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = isDarkMode 
                  ? '0 12px 48px rgba(0,0,0,0.6)' 
                  : '0 12px 48px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = isDarkMode 
                  ? '0 8px 32px rgba(0,0,0,0.4)' 
                  : '0 8px 32px rgba(0,0,0,0.08)';
              }}
            >
              <div style={{ 
                fontSize: '28px', 
                marginBottom: '8px' 
              }}>
                {action.icon}
              </div>
              <div style={{
                fontSize: '14px',
                fontWeight: '600',
                color: themeColors.text,
                marginBottom: '4px'
              }}>
                {action.title}
              </div>
              <div style={{
                fontSize: '11px',
                color: themeColors.hint,
                lineHeight: '1.3'
              }}>
                {action.description}
              </div>
            </button>
          ))}
        </div>

        {/* Settings Menu */}
        <h2 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: themeColors.text,
          margin: '0 0 16px 0'
        }}>
          Настройки
        </h2>

        <div style={{ marginBottom: '24px' }}>
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                webApp?.HapticFeedback?.selectionChanged();
                webApp?.showAlert(`Открыт раздел: ${item.title}`);
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                padding: '16px 0',
                border: 'none',
                backgroundColor: 'transparent',
                cursor: 'pointer',
                borderBottom: index < menuItems.length - 1 
                  ? `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}` 
                  : 'none'
              }}
            >
              <div style={{
                fontSize: '20px',
                marginRight: '16px',
                width: '24px',
                textAlign: 'center',
                opacity: 0.8
              }}>
                {item.icon}
              </div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{
                  fontSize: '16px',
                  fontWeight: '500',
                  color: themeColors.text,
                  marginBottom: '2px'
                }}>
                  {item.title}
                </div>
                <div style={{
                  fontSize: '13px',
                  color: themeColors.hint,
                  lineHeight: '1.3'
                }}>
                  {item.subtitle}
                </div>
              </div>
              {item.hasArrow && (
                <div style={{
                  fontSize: '14px',
                  color: themeColors.hint,
                  opacity: 0.6
                }}>
                  →
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Logout Section */}
        <div style={{
          textAlign: 'center',
          paddingTop: '24px',
          borderTop: `1px solid ${isDarkMode ? '#2B2B2B' : '#F0F0F0'}`
        }}>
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
              padding: '12px 24px',
              backgroundColor: 'transparent',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '500',
              color: '#EF4444',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              margin: '0 auto'
            }}
          >
            <InterfaceIcons.Cross size={16} color="#EF4444" />
            Выйти
          </button>

          {/* Version */}
          <div style={{
            fontSize: '12px',
            color: themeColors.hint,
            marginTop: '24px',
            marginBottom: '80px',
            opacity: 0.7
          }}>
            Telegram WebApp • v1.0.0
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileV3;