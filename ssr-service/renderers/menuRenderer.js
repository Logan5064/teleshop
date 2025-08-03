const React = require('react');
const ReactDOMServer = require('react-dom/server');
const { getMenuIcon } = require('../icons');

/**
 * Map menu icons - теперь используем систему SVG иконок
 */
function mapMenuIcons(items, iconSet = 'outline') {
  const mappedItems = items.map(item => {
    // Получаем SVG иконку из системы
    const svgIcon = getMenuIcon(item.id, iconSet, {
      size: 24,
      color: 'rgba(0,0,0,0.6)'
    });
    
    console.log(`🎨 SVG иконка для ${item.id}:`, svgIcon ? 'найдена' : 'НЕ найдена');
    
    return {
      ...item,
      icon: svgIcon || item.icon || '📱' // fallback на оригинальную иконку
    };
  });
  
  console.log('🎯 Финальные items с SVG иконками:', mappedItems.length, 'пунктов');
  return mappedItems;
}

/**
 * Render menu based on type
 */
function renderMenu(type, data) {
  const { items = [], iconSet = 'outline' } = data;
  const mappedItems = mapMenuIcons(items, iconSet);
  
  switch(type) {
    // 🌟 НОВЫЕ ПАРЯЩИЕ МЕНЮ
    case 'floating-modern':
      return renderFloatingModern(mappedItems, data);
    case 'floating-wave':
      return renderFloatingWave(mappedItems, data);
    case 'floating-bubble':
      return renderFloatingBubble(mappedItems, data);
    case 'floating-minimal':
      return renderFloatingMinimal(mappedItems, data);
    case 'floating-centered':
      return renderFloatingCentered(mappedItems, data);
    // 📐 НОВЫЕ ПРИЖАТЫЕ МЕНЮ
    case 'fullwidth-wave':
      return renderFullwidthWave(mappedItems, data);
    case 'fullwidth-tab':
      return renderFullwidthTab(mappedItems, data);
    case 'fullwidth-dock':
      return renderFullwidthDock(mappedItems, data);
    // 🗑️ СТАРЫЕ МЕНЮ (удалены, fallback на floating-wave)
    case 'wave-menu':
    case 'floating-menu':
    case 'bottom-menu':
    case 'tab-menu':
    case 'dock-menu':
    case 'minimal-menu':
    case 'icon-menu':
    case 'segmented-menu':
    case 'animated-menu':
    case 'glow-menu':
    case 'shadow-menu':
      return renderFloatingWave(mappedItems, data); // fallback
    default:
      return renderFloatingWave(mappedItems, data);
  }
}

/**
 * 🌊 FLOATING WAVE MENU - Парящее волновое меню
 */
function renderFloatingWave(items, data) {
  return React.createElement('div', { 
    className: 'floating-wave-menu',
    style: {
      position: 'fixed',
      bottom: '8px',
      left: '16px',
      right: '16px',
      width: 'calc(100% - 32px)',
      background: data.backgroundColor || '#8B5CF6',
      padding: '5px 16px 5px',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
      zIndex: 1000,
      overflow: 'hidden'
    }
  },
    React.createElement('div', { 
      className: 'wave-background',
      style: {
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        right: '-50%',
        bottom: '-50%',
        background: `radial-gradient(circle at center, ${data.waveColor || '#8B5CF6'}80 0%, transparent 70%)`,
        opacity: 0.3,
        pointerEvents: 'none'
      }
    }),
    React.createElement('div', { 
      className: 'floating-wave-menu-items',
      style: {
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1
      }
    },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id,
          style: {
            padding: '9px',
            borderRadius: '10.8px',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            color: data.primaryColor || '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            minWidth: '50px'
          }
        },
          React.createElement('div', { 
            className: 'menu-icon',
            style: {
              fontSize: '21.6px',
              marginBottom: '3.6px'
            }
          }, item.icon),
          React.createElement('div', { 
            className: 'menu-label',
            style: {
              fontSize: '10.8px',
              fontWeight: 500,
              textAlign: 'center'
            }
          }, item.label)
        )
      )
    )
  );
}

/**
 * ✨ FLOATING MODERN MENU - Современное парящее меню
 */
function renderFloatingModern(items, data) {
  const isDarkMode = false; // В SSR пока светлая тема
  
  console.log('🎨 renderFloatingModern получил данные:', { items, data });
  
  return React.createElement('div', { 
    className: 'floating-modern-menu',
    style: {
      backgroundColor: 'transparent',
      background: 'transparent',
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      pointerEvents: 'none'
    }
  },
    React.createElement('div', {
      style: {
        position: 'fixed',
        bottom: '16px',
        left: '16px',
        right: '16px',
        margin: '16px',
        width: 'calc(100% - 32px)',
        height: '70px',
        background: isDarkMode 
          ? 'linear-gradient(135deg, rgba(30,30,30,0.95) 0%, rgba(45,45,45,0.98) 100%)'
          : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.98) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '35px',
        padding: '0 16px',
        boxShadow: isDarkMode
          ? '0 8px 25px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
          : '0 8px 25px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8)',
        border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        overflow: 'hidden',
        pointerEvents: 'auto',
        zIndex: 1000
      }
    },
      items.map((item, index) =>
        React.createElement('div', {
          key: item.id,
          className: 'floating-modern-item',
          'data-action': item.id,
          style: {
            padding: '12px',
            minWidth: '50px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            gap: '4px'
          }
        },
          // Icon - теперь SVG через dangerouslySetInnerHTML
          React.createElement('div', { 
            style: {
              fontSize: '24px',
              color: isDarkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            },
            dangerouslySetInnerHTML: { __html: item.icon }
          }),
          
          // Label
          React.createElement('span', { 
            style: {
              fontSize: '10px',
              fontWeight: '600',
              color: isDarkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)',
              textAlign: 'center',
              lineHeight: 1,
              transition: 'all 0.3s ease'
            }
          }, item.title || item.label),

          // Badge
          item.badge ? React.createElement('div', {
            style: {
              position: 'absolute',
              top: '4px',
              right: '4px',
              background: '#EF4444',
              color: '#FFFFFF',
              borderRadius: '8px',
              minWidth: '16px',
              height: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              fontWeight: '600',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }
          }, item.badge > 9 ? '9+' : item.badge) : null
        )
      )
    )
  );
}

/**
 * 🫧 FLOATING BUBBLE MENU - Парящее пузырьковое меню
 */
function renderFloatingBubble(items, data) {
  return React.createElement('div', { 
    className: 'floating-bubble-menu',
    style: {
      position: 'fixed',
      bottom: '8px',
      left: '16px',
      right: '16px',
      width: 'calc(100% - 32px)',
      background: data.backgroundColor || '#4F46E5',
      padding: '5px 16px 5px',
      borderRadius: '20px',
      boxShadow: '0 8px 32px rgba(79, 70, 229, 0.3)',
      zIndex: 1000,
      overflow: 'hidden',
      backdropFilter: 'blur(20px)'
    }
  },
    React.createElement('div', { 
      className: 'bubble-background',
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `radial-gradient(circle at 20% 50%, ${data.bubbleColor || '#6366F1'}40 0%, transparent 30%), radial-gradient(circle at 80% 20%, ${data.bubbleColor || '#6366F1'}30 0%, transparent 40%)`,
        pointerEvents: 'none'
      }
    }),
    React.createElement('div', { 
      className: 'floating-bubble-menu-items',
      style: {
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1
      }
    },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id,
          style: {
            padding: '9px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            color: data.primaryColor || '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            minWidth: '50px'
          }
        },
          React.createElement('div', { 
            className: 'menu-icon',
            style: {
              fontSize: '21.6px',
              marginBottom: '3.6px'
            }
          }, item.icon),
          React.createElement('div', { 
            className: 'menu-label',
            style: {
              fontSize: '10.8px',
              fontWeight: 500,
              textAlign: 'center'
            }
          }, item.label)
        )
      )
    )
  );
}

/**
 * ⚪ FLOATING MINIMAL MENU - Парящее минимальное меню
 */
function renderFloatingMinimal(items, data) {
  return React.createElement('div', { 
    className: 'floating-minimal-menu',
    style: {
      position: 'fixed',
      bottom: '8px',
      left: '16px',
      right: '16px',
      width: 'calc(100% - 32px)',
      background: data.backgroundColor || '#F9FAFB',
      padding: '5px 16px 5px',
      borderRadius: '16px',
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)',
      border: '1px solid rgba(0, 0, 0, 0.05)',
      zIndex: 1000,
      overflow: 'hidden'
    }
  },
    React.createElement('div', { 
      className: 'floating-minimal-menu-items',
      style: {
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1
      }
    },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id,
          style: {
            padding: '9px',
            borderRadius: '12px',
            background: 'transparent',
            color: data.primaryColor || '#1F2937',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            minWidth: '50px'
          }
        },
          React.createElement('div', { 
            className: 'menu-icon',
            style: {
              fontSize: '21.6px',
              marginBottom: '3.6px',
              opacity: 0.7
            }
          }, item.icon),
          React.createElement('div', { 
            className: 'menu-label',
            style: {
              fontSize: '10.8px',
              fontWeight: 500,
              textAlign: 'center',
              opacity: 0.6
            }
          }, item.label)
        )
      )
    )
  );
}

/**
 * 🎯 FLOATING CENTERED MENU - Парящее меню с центральной кнопкой
 */
function renderFloatingCentered(items, data) {
  // Разделяем элементы на левую и правую части (по 2 элемента)
  const leftItems = items.slice(0, 2);
  const rightItems = items.slice(2, 4);
  
  return React.createElement('div', { 
    className: 'floating-centered-menu',
    style: {
      position: 'fixed',
      bottom: '8px',
      left: '16px',
      right: '16px',
      width: 'calc(100% - 32px)',
      zIndex: 1000
    }
  },
    // Основная панель с вырезом
    React.createElement('div', {
      className: 'menu-panel',
      style: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        padding: '12px 20px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
        height: '70px',
        overflow: 'visible'
      }
    },
      // Левая группа иконок
      React.createElement('div', {
        className: 'left-items',
        style: {
          display: 'flex',
          gap: '24px',
          alignItems: 'center'
        }
      },
        leftItems.map(item =>
          React.createElement('div', {
            key: item.id,
            className: 'menu-item',
            'data-action': item.id,
            style: {
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              padding: '8px',
              cursor: 'pointer'
            }
          },
            React.createElement('div', {
              className: 'menu-icon',
              style: {
                fontSize: '20px',
                color: data.primaryColor || '#10B981'
              }
            }, item.icon),
            React.createElement('span', {
              className: 'menu-label',
              style: {
                fontSize: '10px',
                fontWeight: '500',
                color: data.primaryColor || '#10B981'
              }
            }, item.label)
          )
        )
      ),
      
      // Пространство для центральной кнопки
      React.createElement('div', { style: { width: '80px' } }),
      
      // Правая группа иконок  
      React.createElement('div', {
        className: 'right-items',
        style: {
          display: 'flex',
          gap: '24px',
          alignItems: 'center'
        }
      },
        rightItems.map(item =>
          React.createElement('div', {
            key: item.id,
            className: 'menu-item',
            'data-action': item.id,
            style: {
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              padding: '8px',
              cursor: 'pointer'
            }
          },
            React.createElement('div', {
              className: 'menu-icon',
              style: {
                fontSize: '20px',
                color: data.primaryColor || '#9CA3AF'
              }
            }, item.icon),
            React.createElement('span', {
              className: 'menu-label',
              style: {
                fontSize: '10px',
                fontWeight: '500',
                color: data.primaryColor || '#9CA3AF'
              }
            }, item.label)
          )
        )
      )
    ),
    
    // Центральная круглая кнопка
    React.createElement('div', {
      className: 'center-button',
      'data-action': 'center',
      style: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '64px',
        height: '64px',
        backgroundColor: data.primaryColor || '#10B981',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)',
        cursor: 'pointer',
        border: '4px solid #FFFFFF',
        zIndex: 10
      }
    },
      React.createElement('div', {
        style: {
          fontSize: '24px',
          color: '#FFFFFF'
        }
      }, '🛍️')
    )
  );
}

/**
 * 🌊 FULLWIDTH WAVE MENU - Прижатое волновое меню
 */
function renderFullwidthWave(items, data) {
  return React.createElement('div', { 
    className: 'fullwidth-wave-menu',
    style: {
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      width: '100%',
      background: data.backgroundColor || '#8B5CF6',
      padding: '5px 16px 5px',
      borderRadius: 0,
      zIndex: 1000,
      overflow: 'hidden'
    }
  },
    React.createElement('div', { 
      className: 'wave-background',
      style: {
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        right: '-50%',
        bottom: '-50%',
        background: `radial-gradient(circle at center, ${data.waveColor || '#8B5CF6'}80 0%, transparent 70%)`,
        opacity: 0.3,
        pointerEvents: 'none'
      }
    }),
    React.createElement('div', { 
      className: 'fullwidth-wave-menu-items',
      style: {
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1
      }
    },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id,
          style: {
            padding: '9px',
            borderRadius: '10.8px',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            color: data.primaryColor || '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            flex: 1,
            maxWidth: 'none'
          }
        },
          React.createElement('div', { 
            className: 'menu-icon',
            style: {
              fontSize: '21.6px',
              marginBottom: '3.6px'
            }
          }, item.icon),
          React.createElement('div', { 
            className: 'menu-label',
            style: {
              fontSize: '10.8px',
              fontWeight: 500,
              textAlign: 'center'
            }
          }, item.label)
        )
      )
    )
  );
}

/**
 * 📑 FULLWIDTH TAB MENU - Прижатое табовое меню
 */
function renderFullwidthTab(items, data) {
  return React.createElement('div', { 
    className: 'fullwidth-tab-menu',
    style: {
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      width: '100%',
      background: data.backgroundColor || '#FFFFFF',
      padding: '5px 16px 5px',
      borderTop: `1px solid ${data.borderColor || '#E2E8F0'}`,
      borderRadius: 0,
      zIndex: 1000,
      overflow: 'hidden'
    }
  },
    React.createElement('div', { 
      className: 'fullwidth-tab-menu-items',
      style: {
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1
      }
    },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id,
          style: {
            padding: '9px',
            borderRadius: '8px',
            background: 'transparent',
            color: data.primaryColor || '#64748B',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            flex: 1,
            position: 'relative'
          }
        },
          React.createElement('div', { 
            className: 'menu-icon',
            style: {
              fontSize: '21.6px',
              marginBottom: '3.6px',
              opacity: 0.6
            }
          }, item.icon),
          React.createElement('div', { 
            className: 'menu-label',
            style: {
              fontSize: '10.8px',
              fontWeight: 400,
              textAlign: 'center',
              opacity: 0.7
            }
          }, item.label)
        )
      )
    )
  );
}

/**
 * ⚫ FULLWIDTH DOCK MENU - Прижатое dock-меню
 */
function renderFullwidthDock(items, data) {
  return React.createElement('div', { 
    className: 'fullwidth-dock-menu',
    style: {
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      width: '100%',
      background: data.backgroundColor || '#1F2937',
      padding: '5px 16px 5px',
      borderRadius: 0,
      boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.2)',
      zIndex: 1000,
      overflow: 'hidden',
      height: '60px'
    }
  },
    React.createElement('div', { 
      className: 'dock-background',
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `linear-gradient(180deg, ${data.dockColor || '#374151'} 0%, ${data.backgroundColor || '#1F2937'} 100%)`,
        opacity: 0.8,
        pointerEvents: 'none'
      }
    }),
    React.createElement('div', { 
      className: 'fullwidth-dock-menu-items',
      style: {
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
        height: '60px'
      }
    },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id,
          style: {
            padding: '9px',
            borderRadius: '16px',
            background: 'transparent',
            backdropFilter: 'none',
            color: data.primaryColor || '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            flex: 1,
            transformOrigin: 'bottom center'
          }
        },
          React.createElement('div', { 
            className: 'menu-icon',
            style: {
              fontSize: '21.6px',
              marginBottom: '3.6px'
            }
          }, item.icon),
          React.createElement('div', { 
            className: 'menu-label',
            style: {
              fontSize: '10.8px',
              fontWeight: 500,
              textAlign: 'center',
              textShadow: '0 1px 2px rgba(0,0,0,0.5)'
            }
          }, item.label)
        )
      )
    )
  );
}

/**
 * Render floating menu (СТАРАЯ ФУНКЦИЯ - оставляем для совместимости)
 */
function renderFloatingMenu(items, data) {
  return React.createElement('div', { className: 'floating-menu' },
    React.createElement('div', { className: 'floating-menu-items' },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id
        },
          React.createElement('div', { className: 'menu-icon' }, item.icon)
        )
      )
    )
  );
}

/**
 * Render bottom menu
 */
function renderBottomMenu(items, data) {
  return React.createElement('div', { className: 'bottom-menu' },
    React.createElement('div', { className: 'bottom-menu-items' },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: `menu-item ${item.active ? 'active' : ''}`,
          'data-action': item.id
        },
          React.createElement('div', { className: 'menu-icon' }, item.icon),
          React.createElement('div', { className: 'menu-label' }, item.label)
        )
      )
    )
  );
}

/**
 * Render tab menu
 */
function renderTabMenu(items, data) {
  return React.createElement('div', { className: 'tab-menu' },
    React.createElement('div', { className: 'tab-menu-items' },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: `menu-item ${item.active ? 'active' : ''}`,
          'data-action': item.id
        },
          React.createElement('div', { className: 'menu-icon' }, item.icon),
          React.createElement('div', { className: 'menu-label' }, item.label)
        )
      )
    )
  );
}

/**
 * Render dock menu
 */
function renderDockMenu(items, data) {
  return React.createElement('div', { className: 'dock-menu' },
    React.createElement('div', { className: 'dock-menu-items' },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: 'menu-item',
          'data-action': item.id
        },
          React.createElement('div', { className: 'menu-icon' }, item.icon)
        )
      )
    )
  );
}

/**
 * Render minimal menu
 */
function renderMinimalMenu(items, data) {
  return React.createElement('div', { className: 'minimal-menu' },
    React.createElement('div', { className: 'minimal-menu-items' },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: `menu-item ${item.active ? 'active' : ''}`,
          'data-action': item.id
        },
          React.createElement('div', { className: 'menu-icon' }, item.icon)
        )
      )
    )
  );
}

/**
 * Render icon menu
 */
function renderIconMenu(items, data) {
  return React.createElement('div', { className: 'icon-menu' },
    React.createElement('div', { className: 'icon-menu-items' },
      items.map(item =>
        React.createElement('div', {
          key: item.id,
          className: `menu-item ${item.active ? 'active' : ''}`,
          'data-action': item.id
        },
          React.createElement('div', { className: 'menu-icon' }, item.icon)
        )
      )
    )
  );
}

module.exports = {
  renderMenu,
  mapMenuIcons
};