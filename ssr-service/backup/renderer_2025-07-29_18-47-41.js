const React = require('react')
const ReactDOMServer = require('react-dom/server')

// 🎯 Импортируем НАСТОЯЩИЕ React компоненты (новые блоки) ✅
const SpringSale = require('./blocks/discounts/SpringSale')
const PromoCode = require('./blocks/discounts/PromoCode')
const FlashSale = require('./blocks/discounts/FlashSale')
const SaleTimer = require('./blocks/discounts/SaleTimer')
const ElegantOffer = require('./blocks/discounts/ElegantOffer')
const RetroCoupon = require('./blocks/discounts/RetroCoupon')

// 📞 CONTACTS блоки ✅
const ContactsBlock = require('./blocks/contacts/ContactsBlock')

// 📱 COMPONENTS ✅
// BottomMenu удален - теперь используем существующие menu блоки

// 🎯 Импортируем компоненты (пока заглушки, потом заменим на реальные)
// Когда настроим симлинк, эти импорты будут работать с реальными компонентами

async function renderBlock(type, data) {
  console.log(`🎭 Rendering block: ${type}`)
  
  try {
    let component = null
    
    // 🎨 Универсальный маппинг иконок для меню блоков
    const iconMap = {
      'home': '🏠',
      'search': '🔍', 
      'heart': '❤️',
      'cart': '🛒',
      'user': '👤',
      'settings': '⚙️',
      'info': 'ℹ️',
      'phone': '📞',
      'favorites': '❤️',
      'profile': '👤'
    }
    
    // Функция для преобразования иконок в элементах меню
    const mapMenuIcons = (items) => {
      return (items || []).map(item => ({
        ...item,
        icon: iconMap[item.icon] || item.icon || '🔘'
      }))
    }
    
    // 📱 CSS стили для Telegram Web App
    const telegramStyles = `
      <style>
        :root {
          --tg-theme-bg-color: #ffffff;
          --tg-theme-text-color: #000000;
          --tg-theme-button-color: #2563eb;
          --tg-theme-button-text-color: #ffffff;
          --tg-theme-secondary-bg-color: #f4f4f5;
        }
        
        body {
          margin: 0;
          padding: 8px;
          background: var(--tg-theme-bg-color);
          color: var(--tg-theme-text-color);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
        }
        
        .block-wrapper {
          position: relative;
          width: 100%;
          margin: 8px 0;
        }
        
        .block-content {
          width: 100%;
          padding: 4px;
        }
        
        /* Общие стили для блоков */
        .gradient-orange { background: linear-gradient(135deg, #FF6B35, #FFA726); color: white; }
        .gradient-blue { background: linear-gradient(135deg, #2196F3, #1976D2); color: white; }
        .gradient-green { background: linear-gradient(135deg, #10b981, #059669); color: white; }
        .gradient-purple { background: linear-gradient(135deg, #8B5CF6, #7C3AED); color: white; }
        
        .block-card {
          padding: 16px;
          border-radius: 12px;
          margin: 8px 0;
        }
        
        .timer {
          display: flex;
          gap: 16px;
          justify-content: center;
          margin: 16px 0;
        }
        
        .timer-item {
          text-align: center;
          background: rgba(255,255,255,0.2);
          padding: 8px 12px;
          border-radius: 8px;
        }
        
        .discount-badge {
          background: rgba(255,255,255,0.3);
          padding: 4px 12px;
          border-radius: 8px;
          font-size: 20px;
          font-weight: bold;
        }
        
        .categories-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        
        .category-item {
          padding: 16px;
          border-radius: 12px;
          text-align: center;
          position: relative;
        }
      </style>
    `
    
    // 🎛️ Рендерим компоненты (пока простые HTML заглушки, потом заменим на React)
    switch (type) {
      // 💰 СКИДКИ - SaleTimer компонент ✅
      case 'sale-timer':
        component = React.createElement(SaleTimer, { data })
        break
        
      // 🎟️ PROMO CODE - Используем настоящий компонент ✅
      case 'promo-code':
        const promoCodeData = {
          title: data.title || 'Промо-код',
          description: data.description || 'Скидка 25% на первый заказ',
          discount: data.discount || '25%',
          primaryColor: data.primaryColor || '#8B5CF6',
          secondaryColor: data.secondaryColor || '#A78BFA',
          code: data.code || 'FIRST25'
        }
        
        // Создаем обертку для hydration с data атрибутами
        component = React.createElement('div', {
          'data-hydrate': 'promo-code',
          'data-props': JSON.stringify(promoCodeData),
          style: { position: 'relative' }
        }, 
          React.createElement(PromoCode, { data: promoCodeData })
        )
        break
        
      // 🌸 SPRING SALE - Используем настоящий компонент ✅
      case 'spring-sale':
        component = React.createElement(SpringSale, { data })
        break
        
      // 📱 VIDEO CARD CATEGORIES - Видео категории (полная реализация)
      case 'video-card-categories':
        const videoCategories = data.categories || [
          { id: 'electronics', title: 'Электроника', icon: '📱', color: '#007AFF' },
          { id: 'fashion', title: 'Одежда', icon: '👕', color: '#FF3B30' },
          { id: 'home', title: 'Дом и сад', icon: '🏠', color: '#34C759' },
          { id: 'sports', title: 'Спорт', icon: '⚽', color: '#FF9500' },
          { id: 'books', title: 'Книги', icon: '📚', color: '#AF52DE' },
          { id: 'beauty', title: 'Красота', icon: '💄', color: '#FF2D92' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px'
          }
        }, videoCategories.map(category => 
          React.createElement('div', {
            key: category.id,
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '16px 12px',
              textAlign: 'center',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
              border: `2px solid ${category.color}20`,
              position: 'relative',
              overflow: 'hidden'
            }
          }, [
            React.createElement('div', {
              key: 'bg',
              style: {
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                backgroundColor: category.color
              }
            }),
            React.createElement('div', {
              key: 'icon',
              style: {
                fontSize: '32px',
                marginBottom: '8px'
              }
            }, category.icon),
            React.createElement('div', {
              key: 'title',
              style: { 
                fontSize: '13px', 
                fontWeight: '600',
                color: '#1D1D1F'
              }
            }, category.title)
          ])
        ))
        break

      // 🎠 CAROUSEL CATEGORIES - Карусель категорий (полная реализация)
      case 'carousel-categories':
        const carouselCategories = data.categories || [
          { id: 'trending', title: 'Тренды', icon: '🔥', description: 'Сейчас популярно' },
          { id: 'new', title: 'Новинки', icon: '✨', description: 'Только поступили' },
          { id: 'sale', title: 'Скидки', icon: '💥', description: 'До -70%' },
          { id: 'premium', title: 'Премиум', icon: '👑', description: 'Эксклюзивные товары' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }
        }, [
          React.createElement('div', {
            key: 'carousel',
            style: {
              display: 'flex',
              gap: '12px',
              paddingBottom: '8px'
            }
          }, carouselCategories.map(category => 
            React.createElement('div', {
              key: category.id,
              style: {
                minWidth: '140px',
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '20px 16px',
                textAlign: 'center',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#FFFFFF'
              }
            }, [
              React.createElement('div', {
                key: 'icon',
                style: {
                  fontSize: '28px',
                  marginBottom: '8px'
                }
              }, category.icon),
              React.createElement('div', {
                key: 'title',
                style: { 
                  fontSize: '16px', 
                  fontWeight: '600',
                  marginBottom: '4px'
                }
              }, category.title),
              React.createElement('div', {
                key: 'desc',
                style: { 
                  fontSize: '12px', 
                  opacity: 0.8
                }
              }, category.description)
            ])
          ))
        ])
        break

      // 🎯 GRID CATEGORIES - Сетка категорий
      case 'grid-categories':
        const gridCategories = data.categories || [
          { id: 'electronics', title: 'Электроника', icon: '📱', count: 1245 },
          { id: 'fashion', title: 'Мода', icon: '👗', count: 867 },
          { id: 'home', title: 'Дом', icon: '🏠', count: 523 },
          { id: 'beauty', title: 'Красота', icon: '💄', count: 398 },
          { id: 'sports', title: 'Спорт', icon: '⚽', count: 234 },
          { id: 'toys', title: 'Игрушки', icon: '🧸', count: 189 }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px'
          }
        }, gridCategories.map(category => 
          React.createElement('div', {
            key: category.id,
            className: 'category-item',
            'data-category-id': category.id,
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '20px 16px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              cursor: 'pointer'
            }
          }, [
            React.createElement('div', {
              key: 'icon',
              style: {
                fontSize: '32px',
                marginBottom: '8px'
              }
            }, category.icon),
            React.createElement('div', {
              key: 'title',
              style: { 
                fontSize: '14px', 
                fontWeight: '600',
                marginBottom: '4px',
                color: '#1D1D1F'
              }
            }, category.title),
            React.createElement('div', {
              key: 'count',
              style: { 
                fontSize: '12px', 
                color: '#8E8E93'
              }
            }, `${category.count} товаров`)
          ])
        ))
        break

      // 📋 LIST CATEGORIES - Список категорий
      case 'list-categories':
        const listCategoriesData = data.categories || [
          { id: 'electronics', title: 'Электроника', icon: '📱', count: 1245 },
          { id: 'fashion', title: 'Мода', icon: '👗', count: 867 },
          { id: 'home', title: 'Дом', icon: '🏠', count: 523 },
          { id: 'beauty', title: 'Красота', icon: '💄', count: 398 }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0'
          }
        }, listCategoriesData.map(category => 
          React.createElement('div', {
            key: category.id,
            className: 'category-item',
            'data-category-id': category.id,
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              cursor: 'pointer'
            }
          }, [
            React.createElement('div', {
              key: 'icon',
              style: {
                fontSize: '24px',
                width: '48px',
                height: '48px',
                backgroundColor: '#F2F2F7',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }
            }, category.icon),
            React.createElement('div', {
              key: 'info',
              style: { flex: 1 }
            }, [
              React.createElement('div', {
                key: 'title',
                style: { 
                  fontSize: '16px', 
                  fontWeight: '600',
                  marginBottom: '2px',
                  color: '#1D1D1F'
                }
              }, category.title),
              React.createElement('div', {
                key: 'count',
                style: { 
                  fontSize: '14px', 
                  color: '#8E8E93'
                }
              }, `${category.count} товаров`)
            ]),
            React.createElement('div', {
              key: 'arrow',
              style: {
                fontSize: '20px',
                color: '#C7C7CC'
              }
            }, '›')
          ])
        ))
        break

      // 🎯 CARD STYLE CATEGORIES - Стиль карточек (полная реализация)
      case 'card-style-categories':
        const cardCategories = data.categories || [
          { id: 'electronics', title: 'Электроника', icon: '📱', count: 1245, color: '#007AFF' },
          { id: 'fashion', title: 'Мода', icon: '👗', count: 867, color: '#FF3B30' },
          { id: 'home', title: 'Дом', icon: '🏠', count: 523, color: '#34C759' },
          { id: 'beauty', title: 'Красота', icon: '💄', count: 398, color: '#FF2D92' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px'
          }
        }, cardCategories.map(category => 
          React.createElement('div', {
            key: category.id,
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '20px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
              position: 'relative',
              overflow: 'hidden'
            }
          }, [
            React.createElement('div', {
              key: 'bg-pattern',
              style: {
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '60px',
                height: '60px',
                backgroundColor: `${category.color}15`,
                borderRadius: '50%'
              }
            }),
            React.createElement('div', {
              key: 'icon',
              style: {
                fontSize: '40px',
                marginBottom: '12px',
                position: 'relative',
                zIndex: 2
              }
            }, category.icon),
            React.createElement('div', {
              key: 'title',
              style: { 
                fontSize: '18px', 
                fontWeight: '600',
                marginBottom: '4px',
                color: '#1D1D1F'
              }
            }, category.title),
            React.createElement('div', {
              key: 'count',
              style: { 
                fontSize: '14px', 
                color: '#8E8E93'
              }
            }, `${category.count} товаров`)
          ])
        ))
        break
        
      // 🎠 CAROUSEL 3D SLIDER - 3D карусель (полная реализация)
      case 'carousel-3d-slider':
        const carouselSlides = data.slides || [
          { id: 1, title: 'Продукт 1', icon: '📱', color: '#007AFF', price: '29 990₽' },
          { id: 2, title: 'Продукт 2', icon: '💻', color: '#34C759', price: '89 990₽' },
          { id: 3, title: 'Продукт 3', icon: '🎧', color: '#FF3B30', price: '15 990₽' },
          { id: 4, title: 'Продукт 4', icon: '⌚', color: '#FF9500', price: '42 990₽' },
          { id: 5, title: 'Продукт 5', icon: '📷', color: '#AF52DE', price: '67 990₽' }
        ]
        const centerIndex = data.centerIndex || 2
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            height: '200px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '1000px',
            position: 'relative',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '20px',
            overflow: 'hidden'
          }
        }, [
          React.createElement('div', {
            key: 'carousel-container',
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              transformStyle: 'preserve-3d'
            }
          }, carouselSlides.map((slide, index) => {
            const offset = index - centerIndex
            const isCenter = index === centerIndex
            const scale = isCenter ? 1 : 0.8
            const rotateY = offset * 15
            const translateZ = isCenter ? 0 : -50
            const opacity = Math.abs(offset) > 2 ? 0 : (isCenter ? 1 : 0.6)
            
            return React.createElement('div', {
              key: slide.id,
              style: {
                width: '120px',
                height: '160px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'center',
                boxShadow: isCenter ? '0 20px 40px rgba(0, 0, 0, 0.3)' : '0 10px 20px rgba(0, 0, 0, 0.2)',
                transform: `scale(${scale}) rotateY(${rotateY}deg) translateZ(${translateZ}px)`,
                opacity: opacity,
                transition: 'all 0.5s ease',
                position: 'relative',
                display: opacity === 0 ? 'none' : 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }
            }, [
              React.createElement('div', {
                key: 'top-line',
                style: {
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  backgroundColor: slide.color,
                  borderRadius: '16px 16px 0 0'
                }
              }),
              React.createElement('div', {
                key: 'icon',
                style: {
                  fontSize: '48px',
                  marginBottom: '12px'
                }
              }, slide.icon),
              React.createElement('div', {
                key: 'content',
                style: { flex: 1 }
              }, [
                React.createElement('div', {
                  key: 'title',
                  style: { 
                    fontSize: '14px', 
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#1D1D1F'
                  }
                }, slide.title),
                React.createElement('div', {
                  key: 'price',
                  style: { 
                    fontSize: '16px', 
                    fontWeight: '700',
                    color: slide.color
                  }
                }, slide.price)
              ])
            ])
          })),
          React.createElement('div', {
            key: 'indicators',
            style: {
              position: 'absolute',
              bottom: '16px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '8px'
            }
          }, carouselSlides.map((_, index) => 
            React.createElement('div', {
              key: index,
              style: {
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: index === centerIndex ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)',
                transition: 'all 0.3s ease'
              }
            })
          ))
        ])
        break
        
      // 🎈 FLOATING MENU - Плавающее меню (полная реализация)
      case 'floating-menu':
        const floatingItems = mapMenuIcons(data.items || [
          { id: 'home', title: 'Главная', icon: 'home' },
          { id: 'search', title: 'Поиск', icon: 'search' },
          { id: 'favorites', title: 'Избранное', icon: 'heart' },
          { id: 'cart', title: 'Корзина', icon: 'cart' },
          { id: 'profile', title: 'Профиль', icon: 'user' }
        ])
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            padding: '16px',
            backgroundColor: data.backgroundColor || '#FFFFFF',
            borderRadius: '24px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)',
            position: 'relative'
          }
        }, [
          React.createElement('div', {
            key: 'menu',
            style: {
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center'
            }
          }, floatingItems.map((item, index) => 
            React.createElement('div', {
              key: item.id,
              className: 'menu-item',
              'data-action': item.id,
              style: {
                textAlign: 'center',
                padding: '12px 8px',
                borderRadius: '16px',
                backgroundColor: index === (data.selectedIndex || 0) ? (data.primaryColor || '#007AFF') : 'transparent',
                color: index === (data.selectedIndex || 0) ? '#FFFFFF' : '#8E8E93',
                transition: 'all 0.3s ease',
                position: 'relative',
                cursor: 'pointer'
              }
            }, [
              React.createElement('div', {
                key: 'icon',
                style: { 
                  fontSize: '22px', 
                  marginBottom: '4px',
                  transform: index === (data.selectedIndex || 0) ? 'scale(1.1)' : 'scale(1)'
                }
              }, item.icon),
              React.createElement('div', {
                key: 'title',
                style: { 
                  fontSize: '11px', 
                  fontWeight: index === (data.selectedIndex || 0) ? '600' : '500',
                  opacity: index === (data.selectedIndex || 0) ? 1 : 0.8
                }
              }, item.title)
            ])
          ))
        ])
        break

      // 🌊 WAVE MENU - Волновое меню (полная реализация)
      case 'wave-menu':
        const waveItems = mapMenuIcons(data.items || [
          { id: 'home', title: 'Главная', icon: 'home' },
          { id: 'search', title: 'Поиск', icon: 'search' },
          { id: 'favorites', title: 'Избранное', icon: 'heart' },
          { id: 'cart', title: 'Корзина', icon: 'cart' },
          { id: 'profile', title: 'Профиль', icon: 'user' }
        ])
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            padding: '5px 16px 5px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '20px',
            position: 'relative',
            overflow: 'hidden'
          }
        }, [
          // Анимированный волновой фон
          React.createElement('div', {
            key: 'wave',
            style: {
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '200%',
              height: '40px',
              background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.3) 25%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.3) 75%, rgba(255,255,255,0.1) 100%)',
              clipPath: 'polygon(0 50%, 12.5% 0%, 25% 50%, 37.5% 0%, 50% 50%, 62.5% 0%, 75% 50%, 87.5% 0%, 100% 50%, 100% 100%, 0 100%)',
              animation: 'waveFlow 4s ease-in-out infinite, waveGlow 2s ease-in-out infinite alternate'
            }
          }),
          React.createElement('div', {
            key: 'menu',
            style: {
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center',
              position: 'relative',
              zIndex: 2
            }
          }, waveItems.map((item, index) => 
            React.createElement('div', {
              key: item.id,
              className: 'menu-item',
              'data-action': item.id,
              style: {
                textAlign: 'center',
                padding: '7.2px',
                borderRadius: '10.8px',
                backgroundColor: index === (data.selectedIndex || 0) ? 'rgba(255, 255, 255, 0.25)' : 'transparent',
                color: '#FFFFFF',
                backdropFilter: index === (data.selectedIndex || 0) ? 'blur(10px)' : 'none',
                cursor: 'pointer'
              }
            }, [
              React.createElement('div', {
                key: 'icon',
                style: { fontSize: '18px', marginBottom: '3.6px' }
              }, item.icon),
              React.createElement('div', {
                key: 'title',
                style: { fontSize: '10.8px', fontWeight: '500' }
              }, item.title)
            ])
          ))
        ])
        break

      // 📊 SEGMENTED MENU - Сегментированное меню (полная реализация)  
      case 'segmented-menu':
        const segmentedItems = data.items || [
          { id: 'all', title: 'Все' },
          { id: 'popular', title: 'Популярное' },
          { id: 'new', title: 'Новинки' },
          { id: 'sale', title: 'Скидки' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            padding: '4px',
            backgroundColor: '#F2F2F7',
            borderRadius: '12px',
            display: 'flex',
            position: 'relative'
          }
        }, segmentedItems.map((item, index) => 
          React.createElement('div', {
            key: item.id,
            style: {
              flex: 1,
              textAlign: 'center',
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: index === (data.selectedIndex || 0) ? '#FFFFFF' : 'transparent',
              color: index === (data.selectedIndex || 0) ? '#000000' : '#8E8E93',
              fontSize: '14px',
              fontWeight: index === (data.selectedIndex || 0) ? '600' : '400',
              boxShadow: index === (data.selectedIndex || 0) ? '0 2px 4px rgba(0, 0, 0, 0.1)' : 'none',
              transition: 'all 0.2s ease'
            }
          }, item.title)
        ))
        break

      // 🎫 ELEGANT OFFER - Используем настоящий компонент ✅
      case 'elegant-offer':
        component = React.createElement(ElegantOffer, { data })
        break

      // ⚡ FLASH SALE - Используем настоящий компонент ✅
      case 'flash-sale':
        const flashSaleData = {
          title: data.title || '⚡ FLASH SALE',
          description: data.description || 'Мгновенные скидки',
          discount: data.discount || '60%',
          primaryColor: data.primaryColor || '#F59E0B',
          secondaryColor: data.secondaryColor || '#FDE68A',
          oldPrice: data.oldPrice || '1999₽',
          newPrice: data.newPrice || '799₽'
        }
        
        // Создаем обертку для hydration с data атрибутами
        component = React.createElement('div', {
          'data-hydrate': 'flash-sale',
          'data-props': JSON.stringify(flashSaleData),
          style: { position: 'relative' }
        }, 
          React.createElement(FlashSale, { data: flashSaleData })
        )
        break

      // 🎟️ RETRO COUPON - Используем настоящий компонент ✅
      case 'retro-coupon':
        component = React.createElement(RetroCoupon, { data })
        break

      // ✨ ANIMATED MENU - Анимированное меню
      case 'animated-menu':
        const animatedItems = data.items || [
          { id: 'home', title: 'Главная', icon: '🏠' },
          { id: 'search', title: 'Поиск', icon: '🔍' },
          { id: 'favorites', title: 'Избранное', icon: '❤️' },
          { id: 'cart', title: 'Корзина', icon: '🛒' },
          { id: 'profile', title: 'Профиль', icon: '👤' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            padding: '16px',
            backgroundColor: data.backgroundColor || '#FFFFFF',
            borderRadius: '16px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)'
          }
        }, [
          React.createElement('div', {
            key: 'menu',
            style: {
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center'
            }
          }, animatedItems.map((item, index) => 
            React.createElement('div', {
              key: item.id,
              style: {
                textAlign: 'center',
                padding: '8px',
                borderRadius: '12px',
                backgroundColor: index === (data.selectedIndex || 0) ? (data.selectedColor || '#673AB7') : 'transparent',
                color: index === (data.selectedIndex || 0) ? '#FFFFFF' : '#000000'
              }
            }, [
              React.createElement('div', {
                key: 'icon',
                style: { fontSize: '20px', marginBottom: '4px' }
              }, item.icon),
              React.createElement('div', {
                key: 'title',
                style: { fontSize: '12px', fontWeight: '500' }
              }, item.title)
            ])
          ))
        ])
        break

      // 🌟 GLOW MENU - Светящееся меню
      case 'glow-menu':
        const glowItems = data.items || [
          { id: 'home', title: 'Главная', icon: '🏠' },
          { id: 'catalog', title: 'Каталог', icon: '📱' },
          { id: 'cart', title: 'Корзина', icon: '🛒' },
          { id: 'profile', title: 'Профиль', icon: '👤' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            padding: '16px',
            backgroundColor: '#1A1A1A',
            borderRadius: '16px',
            boxShadow: '0 0 20px rgba(106, 90, 205, 0.3)'
          }
        }, [
          React.createElement('div', {
            key: 'menu',
            style: {
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center'
            }
          }, glowItems.map((item, index) => 
            React.createElement('div', {
              key: item.id,
              style: {
                textAlign: 'center',
                padding: '8px',
                borderRadius: '12px',
                backgroundColor: index === (data.selectedIndex || 0) ? '#6A5ACD' : 'transparent',
                color: '#FFFFFF',
                boxShadow: index === (data.selectedIndex || 0) ? '0 0 15px rgba(106, 90, 205, 0.8)' : 'none'
              }
            }, [
              React.createElement('div', {
                key: 'icon',
                style: { fontSize: '20px', marginBottom: '4px' }
              }, item.icon),
              React.createElement('div', {
                key: 'title',
                style: { fontSize: '12px', fontWeight: '500' }
              }, item.title)
            ])
          ))
        ])
        break

      // 🎭 SHADOW MENU - Теневое меню
      case 'shadow-menu':
        const shadowItems = data.items || [
          { id: 'home', title: 'Главная', icon: '🏠' },
          { id: 'search', title: 'Поиск', icon: '🔍' },
          { id: 'favorites', title: 'Избранное', icon: '❤️' },
          { id: 'profile', title: 'Профиль', icon: '👤' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            padding: '16px',
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)'
          }
        }, [
          React.createElement('div', {
            key: 'menu',
            style: {
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center'
            }
          }, shadowItems.map((item, index) => 
            React.createElement('div', {
              key: item.id,
              style: {
                textAlign: 'center',
                padding: '8px',
                borderRadius: '12px',
                backgroundColor: index === (data.selectedIndex || 0) ? '#007AFF' : 'transparent',
                color: index === (data.selectedIndex || 0) ? '#FFFFFF' : '#000000',
                boxShadow: index === (data.selectedIndex || 0) ? '0 4px 12px rgba(0, 122, 255, 0.3)' : 'none'
              }
            }, [
              React.createElement('div', {
                key: 'icon',
                style: { fontSize: '20px', marginBottom: '4px' }
              }, item.icon),
              React.createElement('div', {
                key: 'title',
                style: { fontSize: '12px', fontWeight: '500' }
              }, item.title)
            ])
          ))
        ])
        break

      // 📋 LIST STYLE CATEGORIES - Список категорий
      case 'list-style-categories':
        const listCategories = data.categories || [
          { id: 'electronics', title: 'Электроника', icon: '📱', count: 245 },
          { id: 'fashion', title: 'Одежда', icon: '👕', count: 189 },
          { id: 'home', title: 'Дом и сад', icon: '🏠', count: 156 },
          { id: 'sports', title: 'Спорт', icon: '⚽', count: 98 }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)'
          }
        }, listCategories.map((category, index) => 
          React.createElement('div', {
            key: category.id,
            style: {
              display: 'flex',
              alignItems: 'center',
              padding: '16px',
              borderBottom: index < listCategories.length - 1 ? '1px solid #F3F4F6' : 'none'
            }
          }, [
            React.createElement('div', {
              key: 'icon',
              style: {
                fontSize: '24px',
                marginRight: '16px',
                backgroundColor: '#F3F4F6',
                padding: '8px',
                borderRadius: '8px'
              }
            }, category.icon),
            React.createElement('div', {
              key: 'info',
              style: { flex: 1 }
            }, [
              React.createElement('div', {
                key: 'title',
                style: { fontSize: '16px', fontWeight: '600', marginBottom: '4px' }
              }, category.title),
              React.createElement('div', {
                key: 'count',
                style: { fontSize: '14px', color: '#6B7280' }
              }, `${category.count} товаров`)
            ])
          ])
        ))
        break

      // 🖼️ IMAGE CATEGORIES - Категории с изображениями
      case 'image-categories':
        const imageCategories = data.categories || [
          { id: 'electronics', title: 'Электроника', icon: '📱' },
          { id: 'fashion', title: 'Одежда', icon: '👕' },
          { id: 'home', title: 'Дом', icon: '🏠' },
          { id: 'sports', title: 'Спорт', icon: '⚽' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px'
          }
        }, imageCategories.map(category => 
          React.createElement('div', {
            key: category.id,
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '20px',
              textAlign: 'center',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)'
            }
          }, [
            React.createElement('div', {
              key: 'icon',
              style: {
                fontSize: '48px',
                marginBottom: '12px'
              }
            }, category.icon),
            React.createElement('div', {
              key: 'title',
              style: { fontSize: '16px', fontWeight: '600' }
            }, category.title)
          ])
        ))
        break

      // 📊 VERTICAL SLIDER - Вертикальный слайдер
      case 'vertical-slider':
        const verticalSlides = data.slides || [
          { id: 1, title: 'Slide 1', content: 'Контент 1', color: '#FF6B6B' },
          { id: 2, title: 'Slide 2', content: 'Контент 2', color: '#4ECDC4' },
          { id: 3, title: 'Slide 3', content: 'Контент 3', color: '#45B7D1' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            height: '300px',
            overflow: 'hidden',
            borderRadius: '16px',
            position: 'relative'
          }
        }, verticalSlides.map((slide, index) => 
          React.createElement('div', {
            key: slide.id,
            style: {
              height: '100px',
              backgroundColor: slide.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              marginBottom: index < verticalSlides.length - 1 ? '8px' : '0'
            }
          }, [
            React.createElement('div', {
              key: 'content',
              style: { textAlign: 'center' }
            }, [
              React.createElement('h3', {
                key: 'title',
                style: { margin: 0, marginBottom: '8px', fontSize: '18px' }
              }, slide.title),
              React.createElement('p', {
                key: 'desc',
                style: { margin: 0, fontSize: '14px' }
              }, slide.content)
            ])
          ])
        ))
        break

      // 📚 STACK SLIDER - Стековый слайдер
      case 'stack-slider':
        const stackSlides = data.slides || [
          { id: 1, title: 'Slide 1', content: 'Контент 1', color: '#FF6B6B' },
          { id: 2, title: 'Slide 2', content: 'Контент 2', color: '#4ECDC4' },
          { id: 3, title: 'Slide 3', content: 'Контент 3', color: '#45B7D1' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            height: '200px',
            position: 'relative',
            borderRadius: '16px'
          }
        }, stackSlides.map((slide, index) => 
          React.createElement('div', {
            key: slide.id,
            style: {
              position: 'absolute',
              top: `${index * 4}px`,
              left: `${index * 4}px`,
              right: `${index * 4}px`,
              bottom: `${index * 4}px`,
              backgroundColor: slide.color,
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              zIndex: stackSlides.length - index
            }
          }, [
            React.createElement('div', {
              key: 'content',
              style: { textAlign: 'center' }
            }, [
              React.createElement('h3', {
                key: 'title',
                style: { margin: 0, marginBottom: '8px', fontSize: '18px' }
              }, slide.title),
              React.createElement('p', {
                key: 'desc',
                style: { margin: 0, fontSize: '14px' }
              }, slide.content)
            ])
          ])
        ))
        break

      // 🌅 FADE SLIDER - Слайдер с затуханием
      case 'fade-slider':
        const fadeSlides = data.slides || [
          { id: 1, title: 'Slide 1', content: 'Контент 1', color: '#FF6B6B' },
          { id: 2, title: 'Slide 2', content: 'Контент 2', color: '#4ECDC4' },
          { id: 3, title: 'Slide 3', content: 'Контент 3', color: '#45B7D1' }
        ]
        const currentSlide = fadeSlides[data.currentIndex || 0]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            height: '200px',
            backgroundColor: currentSlide.color,
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            position: 'relative'
          }
        }, [
          React.createElement('div', {
            key: 'content',
            style: { textAlign: 'center' }
          }, [
            React.createElement('h3', {
              key: 'title',
              style: { margin: 0, marginBottom: '8px', fontSize: '18px' }
            }, currentSlide.title),
            React.createElement('p', {
              key: 'desc',
              style: { margin: 0, fontSize: '14px' }
            }, currentSlide.content)
          ]),
          React.createElement('div', {
            key: 'indicators',
            style: {
              position: 'absolute',
              bottom: '16px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '8px'
            }
          }, fadeSlides.map((_, index) => 
            React.createElement('div', {
              key: index,
              style: {
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: index === (data.currentIndex || 0) ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)'
              }
            })
          ))
        ])
        break

      // 📞 CONTACTS - Блок контактов ✅
      case 'basic-contacts':
        component = React.createElement(ContactsBlock, { data })
        break

      // 🛒 CART LIST - Список товаров в корзине
      case 'cart-list':
        const cartItems = data.items || []
        const cartTotal = data.total || 0
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0'
          }
        }, [
          ...cartItems.map(item => 
            React.createElement('div', {
              key: item.product_id,
              className: 'cart-item',
              'data-product-id': item.product_id,
              style: {
                backgroundColor: '#FFFFFF',
                borderRadius: '12px',
                padding: '12px',
                marginBottom: '8px',
                display: 'flex',
                gap: '12px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
              }
            }, [
              React.createElement('div', {
                key: 'image',
                style: {
                  width: '60px',
                  height: '60px',
                  borderRadius: '8px',
                  backgroundColor: '#F2F2F7',
                  backgroundImage: item.image ? `url(${item.image})` : 'none',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  flexShrink: 0
                }
              }),
              React.createElement('div', {
                key: 'info',
                style: {
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }
              }, [
                React.createElement('div', {
                  key: 'title',
                  style: {
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#1D1D1F'
                  }
                }, item.name),
                React.createElement('div', {
                  key: 'quantity-price',
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }
                }, [
                  React.createElement('div', {
                    key: 'quantity',
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }
                  }, [
                    React.createElement('button', {
                      key: 'minus',
                      className: 'quantity-btn',
                      'data-action': 'decrease',
                      'data-product-id': item.product_id,
                      style: {
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        border: '1px solid #E5E5EA',
                        backgroundColor: '#FFFFFF',
                        fontSize: '16px',
                        cursor: 'pointer'
                      }
                    }, '-'),
                    React.createElement('span', {
                      key: 'qty',
                      style: {
                        fontSize: '14px',
                        fontWeight: '600',
                        minWidth: '20px',
                        textAlign: 'center'
                      }
                    }, item.quantity),
                    React.createElement('button', {
                      key: 'plus',
                      className: 'quantity-btn',
                      'data-action': 'increase',
                      'data-product-id': item.product_id,
                      style: {
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        border: '1px solid #E5E5EA',
                        backgroundColor: '#FFFFFF',
                        fontSize: '16px',
                        cursor: 'pointer'
                      }
                    }, '+')
                  ]),
                  React.createElement('div', {
                    key: 'price',
                    style: {
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#007AFF'
                    }
                  }, `${item.price * item.quantity} ₽`)
                ])
              ]),
              React.createElement('button', {
                key: 'remove',
                className: 'remove-btn',
                'data-product-id': item.product_id,
                style: {
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: '#FF3B30',
                  color: '#FFFFFF',
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }
              }, '✕')
            ])
          ),
          React.createElement('div', {
            key: 'total',
            style: {
              backgroundColor: '#F2F2F7',
              borderRadius: '12px',
              padding: '16px',
              marginTop: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }
          }, [
            React.createElement('div', {
              key: 'label',
              style: {
                fontSize: '16px',
                fontWeight: '600',
                color: '#1D1D1F'
              }
            }, 'Итого:'),
            React.createElement('div', {
              key: 'amount',
              style: {
                fontSize: '20px',
                fontWeight: '700',
                color: '#007AFF'
              }
            }, `${cartTotal} ₽`)
          ])
        ])
        break

      // 🔘 ACTION BUTTON - Кнопка действия
      case 'action-button':
        const buttonStyle = data.style || 'primary'
        const buttonStyles = {
          primary: {
            backgroundColor: '#007AFF',
            color: '#FFFFFF'
          },
          secondary: {
            backgroundColor: '#F2F2F7',
            color: '#007AFF'
          }
        }
        
        component = React.createElement('div', {
          style: {
            margin: '16px 0'
          }
        }, React.createElement('button', {
          className: 'action-btn',
          'data-action': data.action,
          style: {
            width: '100%',
            padding: '16px',
            borderRadius: '12px',
            border: 'none',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            ...buttonStyles[buttonStyle]
          }
        }, data.text))
        break

      // 📭 EMPTY STATE - Пустое состояние
      case 'empty-state':
        component = React.createElement('div', {
          style: {
            margin: '32px 0',
            textAlign: 'center'
          }
        }, [
          React.createElement('div', {
            key: 'icon',
            style: {
              fontSize: '64px',
              marginBottom: '16px'
            }
          }, data.icon),
          React.createElement('div', {
            key: 'title',
            style: {
              fontSize: '20px',
              fontWeight: '600',
              color: '#1D1D1F',
              marginBottom: '8px'
            }
          }, data.title),
          React.createElement('div', {
            key: 'description',
            style: {
              fontSize: '16px',
              color: '#8E8E93',
              marginBottom: '24px'
            }
          }, data.description),
          data.buttonText && React.createElement('button', {
            key: 'button',
            className: 'action-btn',
            'data-action': data.buttonAction,
            style: {
              padding: '12px 24px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: '#007AFF',
              color: '#FFFFFF',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }
          }, data.buttonText)
        ])
        break

      // 💳 CHECKOUT FORM - Форма оформления заказа
      case 'checkout-form':
        component = React.createElement('form', {
          id: 'checkout-form',
          style: {
            margin: '16px 0'
          }
        }, [
          // Контактные данные
          React.createElement('div', {
            key: 'contact-section',
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '16px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }
          }, [
            React.createElement('h3', {
              key: 'title',
              style: {
                fontSize: '18px',
                fontWeight: '600',
                marginBottom: '12px'
              }
            }, '📞 Контактные данные'),
            React.createElement('input', {
              key: 'name',
              type: 'text',
              name: 'name',
              placeholder: 'Ваше имя',
              required: true,
              style: {
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid #E5E5EA',
                fontSize: '16px',
                marginBottom: '8px'
              }
            }),
            React.createElement('input', {
              key: 'phone',
              type: 'tel',
              name: 'phone',
              placeholder: 'Телефон',
              required: true,
              style: {
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid #E5E5EA',
                fontSize: '16px'
              }
            })
          ]),
          
          // Способ доставки
          React.createElement('div', {
            key: 'delivery-section',
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '16px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }
          }, [
            React.createElement('h3', {
              key: 'title',
              style: {
                fontSize: '18px',
                fontWeight: '600',
                marginBottom: '12px'
              }
            }, '🚚 Способ доставки'),
            ...data.deliveryMethods.map((method, index) => 
              React.createElement('label', {
                key: method.id,
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px',
                  marginBottom: '8px',
                  borderRadius: '8px',
                  border: '1px solid #E5E5EA',
                  cursor: 'pointer'
                }
              }, [
                React.createElement('input', {
                  key: 'radio',
                  type: 'radio',
                  name: 'delivery',
                  value: method.id,
                  defaultChecked: index === 0,
                  style: {
                    marginRight: '12px'
                  }
                }),
                React.createElement('span', {
                  key: 'icon',
                  style: {
                    fontSize: '20px',
                    marginRight: '8px'
                  }
                }, method.icon),
                React.createElement('span', {
                  key: 'name',
                  style: {
                    flex: 1
                  }
                }, method.name),
                method.price > 0 && React.createElement('span', {
                  key: 'price',
                  style: {
                    fontWeight: '600',
                    color: '#007AFF'
                  }
                }, `+${method.price} ₽`)
              ])
            )
          ]),
          
          // Адрес доставки
          React.createElement('div', {
            key: 'address-section',
            id: 'address-section',
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '16px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              display: 'none' // Показываем только при выборе доставки
            }
          }, [
            React.createElement('h3', {
              key: 'title',
              style: {
                fontSize: '18px',
                fontWeight: '600',
                marginBottom: '12px'
              }
            }, '📍 Адрес доставки'),
            React.createElement('textarea', {
              key: 'address',
              name: 'address',
              placeholder: 'Введите адрес доставки',
              rows: 3,
              style: {
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid #E5E5EA',
                fontSize: '16px',
                resize: 'none'
              }
            })
          ]),
          
          // Способ оплаты
          React.createElement('div', {
            key: 'payment-section',
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '16px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }
          }, [
            React.createElement('h3', {
              key: 'title',
              style: {
                fontSize: '18px',
                fontWeight: '600',
                marginBottom: '12px'
              }
            }, '💳 Способ оплаты'),
            ...data.paymentMethods.map((method, index) => 
              React.createElement('label', {
                key: method.id,
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px',
                  marginBottom: '8px',
                  borderRadius: '8px',
                  border: '1px solid #E5E5EA',
                  cursor: 'pointer'
                }
              }, [
                React.createElement('input', {
                  key: 'radio',
                  type: 'radio',
                  name: 'payment',
                  value: method.id,
                  defaultChecked: index === 0,
                  style: {
                    marginRight: '12px'
                  }
                }),
                React.createElement('span', {
                  key: 'icon',
                  style: {
                    fontSize: '20px',
                    marginRight: '8px'
                  }
                }, method.icon),
                React.createElement('span', {
                  key: 'name'
                }, method.name)
              ])
            )
          ]),
          
          // Итого
          React.createElement('div', {
            key: 'total-section',
            style: {
              backgroundColor: '#F2F2F7',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '16px'
            }
          }, [
            React.createElement('div', {
              key: 'subtotal',
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px'
              }
            }, [
              React.createElement('span', { key: 'label' }, 'Товары:'),
              React.createElement('span', { key: 'value' }, `${data.total} ₽`)
            ]),
            React.createElement('div', {
              key: 'delivery',
              id: 'delivery-price',
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px'
              }
            }, [
              React.createElement('span', { key: 'label' }, 'Доставка:'),
              React.createElement('span', { key: 'value' }, '0 ₽')
            ]),
            React.createElement('div', {
              key: 'total',
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '20px',
                fontWeight: '700',
                paddingTop: '8px',
                borderTop: '1px solid #E5E5EA'
              }
            }, [
              React.createElement('span', { key: 'label' }, 'Итого:'),
              React.createElement('span', { 
                key: 'value',
                id: 'total-price'
              }, `${data.total} ₽`)
            ])
          ]),
          
          // Кнопка оформления
          React.createElement('button', {
            key: 'submit',
            type: 'submit',
            style: {
              width: '100%',
              padding: '16px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: '#007AFF',
              color: '#FFFFFF',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }
          }, 'Оформить заказ')
        ])
        break

      // 🔍 SEARCH HEADER - Заголовок поиска
      case 'search-header':
        component = React.createElement('div', {
          style: {
            margin: '16px 0',
            padding: '0 16px'
          }
        }, [
          React.createElement('h1', {
            key: 'title',
            style: {
              fontSize: '24px',
              fontWeight: '700',
              color: '#1D1D1F',
              marginBottom: '16px'
            }
          }, 'Поиск товаров'),
          React.createElement('form', {
            key: 'search-form',
            id: 'search-form',
            style: {
              position: 'relative'
            }
          }, [
            React.createElement('input', {
              key: 'input',
              type: 'text',
              name: 'q',
              defaultValue: data.query || '',
              placeholder: data.placeholder || 'Поиск...',
              style: {
                width: '100%',
                padding: '12px 44px 12px 16px',
                borderRadius: '12px',
                border: '1px solid #E5E5EA',
                fontSize: '16px',
                backgroundColor: '#F2F2F7',
                outline: 'none'
              }
            }),
            React.createElement('button', {
              key: 'submit',
              type: 'submit',
              style: {
                position: 'absolute',
                right: '4px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#007AFF',
                color: '#FFFFFF',
                fontSize: '18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }
            }, '🔍')
          ])
        ])
        break

      // 👤 PROFILE HEADER - Заголовок профиля
      case 'profile-header':
        component = React.createElement('div', {
          style: {
            margin: '16px 0',
            textAlign: 'center'
          }
        }, [
          React.createElement('div', {
            key: 'avatar',
            style: {
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: '#007AFF',
              color: '#FFFFFF',
              fontSize: '32px',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px'
            }
          }, data.firstName ? data.firstName[0].toUpperCase() : '👤'),
          React.createElement('h1', {
            key: 'name',
            style: {
              fontSize: '24px',
              fontWeight: '700',
              color: '#1D1D1F',
              marginBottom: '4px'
            }
          }, `${data.firstName} ${data.lastName}`.trim()),
          data.username && React.createElement('div', {
            key: 'username',
            style: {
              fontSize: '16px',
              color: '#8E8E93',
              marginBottom: '8px'
            }
          }, `@${data.username}`),
          React.createElement('div', {
            key: 'telegram-id',
            style: {
              fontSize: '14px',
              color: '#C7C7CC'
            }
          }, `ID: ${data.telegramId}`)
        ])
        break

      // 📊 STATS GRID - Сетка статистики
      case 'stats-grid':
        component = React.createElement('div', {
          style: {
            margin: '16px 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px'
          }
        }, data.stats.map(stat => 
          React.createElement('div', {
            key: stat.label,
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              padding: '16px',
              textAlign: 'center',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }
          }, [
            React.createElement('div', {
              key: 'icon',
              style: {
                fontSize: '24px',
                marginBottom: '8px'
              }
            }, stat.icon),
            React.createElement('div', {
              key: 'value',
              style: {
                fontSize: '20px',
                fontWeight: '700',
                color: '#1D1D1F',
                marginBottom: '4px'
              }
            }, stat.value),
            React.createElement('div', {
              key: 'label',
              style: {
                fontSize: '14px',
                color: '#8E8E93'
              }
            }, stat.label)
          ])
        ))
        break

      // 📋 MENU LIST - Список меню
      case 'menu-list':
        component = React.createElement('div', {
          style: {
            margin: '16px 0'
          }
        }, data.items.map(item => 
          React.createElement('div', {
            key: item.title,
            className: 'menu-list-item',
            'data-action': item.action,
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              cursor: 'pointer'
            }
          }, [
            React.createElement('div', {
              key: 'icon',
              style: {
                fontSize: '24px',
                width: '40px',
                height: '40px',
                backgroundColor: '#F2F2F7',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }
            }, item.icon),
            React.createElement('div', {
              key: 'text',
              style: {
                flex: 1
              }
            }, [
              React.createElement('div', {
                key: 'title',
                style: {
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1D1D1F',
                  marginBottom: '2px'
                }
              }, item.title),
              React.createElement('div', {
                key: 'subtitle',
                style: {
                  fontSize: '14px',
                  color: '#8E8E93'
                }
              }, item.subtitle)
            ]),
            React.createElement('div', {
              key: 'arrow',
              style: {
                fontSize: '20px',
                color: '#C7C7CC'
              }
            }, '›')
          ])
        ))
        break

      // 📱 PRODUCT DETAIL - Детальная страница товара
      case 'product-detail':
        component = React.createElement('div', {
          style: {
            margin: '8px 0'
          }
        }, [
          React.createElement('div', {
            key: 'image',
            style: {
              width: '100%',
              height: '300px',
              backgroundColor: '#F2F2F7',
              backgroundImage: data.image ? `url(${data.image})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '12px',
              marginBottom: '16px'
            }
          }),
          React.createElement('div', {
            key: 'info',
            style: {
              padding: '0 16px'
            }
          }, [
            React.createElement('h1', {
              key: 'title',
              style: {
                fontSize: '24px',
                fontWeight: '700',
                color: '#1D1D1F',
                marginBottom: '8px'
              }
            }, data.title),
            React.createElement('div', {
              key: 'price-fav',
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px'
              }
            }, [
              React.createElement('div', {
                key: 'price',
                style: {
                  fontSize: '28px',
                  fontWeight: '700',
                  color: '#007AFF'
                }
              }, `${data.price} ₽`),
              React.createElement('button', {
                key: 'fav-btn',
                className: 'favorite-btn',
                'data-product-id': data.id,
                'data-is-favorite': data.isFavorite || false,
                style: {
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: data.isFavorite ? '#FF3B30' : '#F2F2F7',
                  color: data.isFavorite ? '#FFFFFF' : '#8E8E93',
                  fontSize: '24px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }
              }, '❤')
            ]),
            React.createElement('div', {
              key: 'description',
              style: {
                fontSize: '16px',
                color: '#8E8E93',
                lineHeight: '1.5',
                marginBottom: '24px'
              }
            }, data.description),
            data.inStock !== false ? React.createElement('button', {
              key: 'add-to-cart',
              className: 'add-to-cart-btn',
              'data-product-id': data.id,
              'data-product-name': data.title,
              'data-product-price': data.price,
              'data-product-image': data.image,
              style: {
                width: '100%',
                padding: '16px',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: '#007AFF',
                color: '#FFFFFF',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }
            }, 'Добавить в корзину') : React.createElement('div', {
              key: 'out-of-stock',
              style: {
                width: '100%',
                padding: '16px',
                borderRadius: '12px',
                backgroundColor: '#F2F2F7',
                color: '#8E8E93',
                fontSize: '16px',
                fontWeight: '600',
                textAlign: 'center'
              }
            }, 'Нет в наличии')
          ])
        ])
        break

      // 🛍️ PRODUCT GRID - Сетка товаров
      case 'product-grid':
        const gridProducts = data.products || []
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px'
          }
        }, gridProducts.map(product => 
          React.createElement('div', {
            key: product.id,
            className: 'product-item',
            'data-product-id': product.id,
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
              cursor: 'pointer'
            }
          }, [
            React.createElement('div', {
              key: 'image',
              style: {
                width: '100%',
                height: '160px',
                backgroundColor: '#F2F2F7',
                backgroundImage: product.image ? `url(${product.image})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }
            }),
            React.createElement('div', {
              key: 'info',
              style: {
                padding: '12px'
              }
            }, [
              React.createElement('div', {
                key: 'title',
                style: {
                  fontSize: '14px',
                  fontWeight: '600',
                  marginBottom: '4px',
                  color: '#1D1D1F',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }
              }, product.title),
              React.createElement('div', {
                key: 'price-fav',
                style: {
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }
              }, [
                React.createElement('div', {
                  key: 'price',
                  style: {
                    fontSize: '16px',
                    fontWeight: '700',
                    color: '#007AFF'
                  }
                }, `${product.price} ₽`),
                React.createElement('button', {
                  key: 'fav-btn',
                  className: 'favorite-btn',
                  'data-product-id': product.id,
                  'data-is-favorite': product.isFavorite || false,
                  style: {
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: product.isFavorite ? '#FF3B30' : '#F2F2F7',
                    color: product.isFavorite ? '#FFFFFF' : '#8E8E93',
                    fontSize: '16px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }
                }, '❤')
              ]),
              product.inStock === false && React.createElement('div', {
                key: 'out-of-stock',
                style: {
                  fontSize: '12px',
                  color: '#FF3B30',
                  marginTop: '4px'
                }
              }, 'Нет в наличии')
            ])
          ])
        ))
        break

      // 📋 PRODUCT LIST - Список товаров
      case 'product-list':
        const listProducts = data.products || []
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0'
          }
        }, listProducts.map(product => 
          React.createElement('div', {
            key: product.id,
            className: 'product-item',
            'data-product-id': product.id,
            style: {
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              padding: '12px',
              marginBottom: '8px',
              display: 'flex',
              gap: '12px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              cursor: 'pointer'
            }
          }, [
            React.createElement('div', {
              key: 'image',
              style: {
                width: '80px',
                height: '80px',
                borderRadius: '8px',
                backgroundColor: '#F2F2F7',
                backgroundImage: product.image ? `url(${product.image})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                flexShrink: 0
              }
            }),
            React.createElement('div', {
              key: 'info',
              style: {
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }
            }, [
              React.createElement('div', {
                key: 'text'
              }, [
                React.createElement('div', {
                  key: 'title',
                  style: {
                    fontSize: '16px',
                    fontWeight: '600',
                    marginBottom: '4px',
                    color: '#1D1D1F'
                  }
                }, product.title),
                React.createElement('div', {
                  key: 'description',
                  style: {
                    fontSize: '14px',
                    color: '#8E8E93',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }
                }, product.description)
              ]),
              React.createElement('div', {
                key: 'bottom',
                style: {
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }
              }, [
                React.createElement('div', {
                  key: 'price',
                  style: {
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#007AFF'
                  }
                }, `${product.price} ₽`),
                product.inStock === false && React.createElement('div', {
                  key: 'out-of-stock',
                  style: {
                    fontSize: '12px',
                    color: '#FF3B30'
                  }
                }, 'Нет в наличии')
              ])
            ])
          ])
        ))
        break
        
      default:
        // Блок не поддерживается
        component = React.createElement('div', {
          className: 'block-card',
          style: {
            background: '#f3f4f6',
            textAlign: 'center',
            color: '#6b7280'
          }
        }, [
          React.createElement('div', {
            key: 'icon',
            style: { fontSize: '32px', marginBottom: '8px' }
          }, '🚧'),
          React.createElement('div', {
            key: 'title',
            style: { fontWeight: 'bold', marginBottom: '4px' }
          }, `Блок "${type}" пока не поддерживается`),
          React.createElement('small', {
            key: 'note',
            style: { opacity: '0.8' }
          }, 'Будет добавлен в следующем обновлении')
        ])
    }

    if (!component) {
      throw new Error(`Component for type "${type}" not created`)
    }

    // 🎯 Оборачиваем компонент со стилями
    const wrappedComponent = React.createElement('div', {
      className: 'block-wrapper'
    }, [
      React.createElement('div', {
        key: 'styles',
        dangerouslySetInnerHTML: { __html: telegramStyles }
      }),
      React.createElement('div', {
        key: 'content',
        className: 'block-content'
      }, component)
    ])

    // 🎯 Рендерим в HTML
    const htmlString = ReactDOMServer.renderToStaticMarkup(wrappedComponent)
    
    console.log(`✅ Successfully rendered ${type}`)
    return htmlString

  } catch (error) {
    console.error(`❌ Error rendering ${type}:`, error)
    
    // Fallback компонент для ошибок
    const errorComponent = React.createElement('div', {
      style: {
        padding: '20px',
        background: '#fef2f2',
        border: '1px solid #fecaca',
        borderRadius: '8px',
        margin: '8px 0',
        textAlign: 'center',
        color: '#dc2626'
      }
    }, [
      React.createElement('div', {
        key: 'icon',
        style: { fontSize: '32px', marginBottom: '8px' }
      }, '⚠️'),
      React.createElement('div', {
        key: 'title',
        style: { fontWeight: 'bold', marginBottom: '4px' }
      }, `Ошибка рендеринга блока "${type}"`),
      React.createElement('small', {
        key: 'error',
        style: { fontSize: '12px', opacity: '0.8' }
      }, error.message)
    ])

    return ReactDOMServer.renderToStaticMarkup(errorComponent)
  }
}

/**
 * 🎭 Создает полный HTML шаблон с React Hydration
 * 
 * @param {Array} blocks - массив блоков для рендеринга
 * @param {Object} options - дополнительные опции (title, theme, etc.)
 */
async function renderFullPage(blocks, options = {}) {
  console.log(`🎭 Rendering full page with ${blocks.length} blocks`)
  
  try {
    // Проверка, является ли блок меню
    const isMenuBlock = (blockType) => {
      return ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'glow-menu', 'shadow-menu'].includes(blockType)
    }

    // Разделяем блоки на обычные и меню
    const regularBlocks = blocks.filter(block => !isMenuBlock(block.type))
    const menuBlocks = blocks.filter(block => isMenuBlock(block.type))
    const activeMenuBlock = menuBlocks.length > 0 ? menuBlocks[menuBlocks.length - 1] : null

    // 🎨 Рендерим обычные блоки
    const renderedBlocks = await Promise.all(
      regularBlocks.map(async (block, index) => {
        const blockHtml = await renderBlock(block.type, block.data || {})
        return `
          <div class="block-wrapper" data-block-index="${index}">
            ${blockHtml}
          </div>
        `
      })
    )

    // 🎨 Рендерим активное меню (если есть)
    let renderedMenu = ''
    if (activeMenuBlock) {
      const menuHtml = await renderBlock(activeMenuBlock.type, activeMenuBlock.data || {})
      renderedMenu = `
        <div class="fixed-bottom-menu">
          ${menuHtml}
        </div>
      `
    }

    // 📊 Подготавливаем данные для hydration
    const blocksData = regularBlocks.reduce((acc, block, index) => {
      acc[`block-${index}`] = {
        type: block.type,
        data: block.data || {}
      }
      return acc
    }, {})

    // 🎨 Определяем тему
    const theme = options.theme || 'light'
    const backgroundColor = theme === 'dark' ? '#000000' : '#ffffff'
    const textColor = theme === 'dark' ? '#ffffff' : '#000000'

    // 📱 Создаем полный HTML шаблон
    const fullHtml = `<!DOCTYPE html>
<html lang="ru" data-tg-theme="${theme}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
  <title>${options.title || 'TeleShop WebApp'}</title>
  
  <!-- 📱 Telegram WebApp Script -->
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  
  <!-- 🎨 Base Styles -->
  <style>
    :root {
      --tg-theme-bg-color: ${backgroundColor};
      --tg-theme-text-color: ${textColor};
      --tg-theme-button-color: #2563eb;
      --tg-theme-button-text-color: #ffffff;
      --tg-theme-secondary-bg-color: ${theme === 'dark' ? '#1a1a1a' : '#f4f4f5'};
    }
    
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      background: var(--tg-theme-bg-color);
      color: var(--tg-theme-text-color);
      padding: 8px;
      min-height: 100vh;
      line-height: 1.4;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    
    .webapp-container {
      max-width: 390px;
      margin: 0 auto;
      padding: 0;
    }
    
    .block-wrapper {
      margin: 8px 0;
    }

    /* 🌊 Wave Animation Keyframes */
    @keyframes waveFlow {
      0% { 
        transform: translateX(-100%) scaleX(1.2);
        opacity: 0.1;
      }
      50% { 
        transform: translateX(0%) scaleX(1);
        opacity: 0.2;
      }
      100% { 
        transform: translateX(100%) scaleX(1.2);
        opacity: 0.1;
      }
    }

    @keyframes waveGlow {
      0%, 100% { 
        filter: brightness(1) blur(0px);
      }
      50% { 
        filter: brightness(1.3) blur(1px);
      }
    }

    /* 📱 Fixed Bottom Menu Styles */
    .fixed-bottom-menu {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: transparent;
      border-top: none;
      box-shadow: none;
    }

    /* Добавляем отступ снизу для контента, если есть меню */
    .webapp-container.has-menu {
      padding-bottom: 70px;
    }
    
    /* 🎭 Hydration loading states */
    [data-hydrate] {
      transition: opacity 0.3s ease;
    }
    
    .hydration-failed {
      opacity: 0.8 !important;
    }
  </style>
</head>
<body>
  <div class="webapp-container${activeMenuBlock ? ' has-menu' : ''}">
    ${renderedBlocks.join('\n')}
  </div>

  <!-- 📱 Fixed Bottom Menu -->
  ${renderedMenu}

  <!-- 📊 Данные для React Hydration -->
  <script>
    window.__BLOCKS_DATA__ = ${JSON.stringify(blocksData)};
    window.__THEME__ = '${theme}';
    console.log('📊 Blocks data loaded:', window.__BLOCKS_DATA__);
  </script>

  <!-- 🎭 React Hydration Bundle -->
  <script src="http://localhost:3001/bundle.js"></script>
  
  <!-- 📱 Telegram WebApp Initialization -->
  <script>
    // Извлекаем shopId из текущего URL глобально
    const currentPath = window.location.pathname;
    const pathMatch = currentPath.match(/\/webapp\/(\d+)/);
    const shopId = pathMatch ? parseInt(pathMatch[1]) : ${options.shopId || 1};
    console.log('🏪 Shop ID:', shopId);
    
    if (window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.expand();
      tg.disableVerticalSwipes(); // Отключаем свайпы вниз
      tg.enableClosingConfirmation(); // Включаем подтверждение закрытия
      console.log('📱 Telegram WebApp initialized');
      console.log('✅ Vertical swipes disabled');
      console.log('✅ Closing confirmation enabled');
      
      // 🔙 Настройка кнопки "Назад"
      const isMainPage = currentPath === '/webapp/' + shopId || currentPath === '/webapp/' + shopId + '/';
      
      if (!isMainPage) {
        // Показываем кнопку "Назад" на всех страницах кроме главной
        tg.BackButton.show();
        tg.BackButton.onClick(function() {
          // Определяем куда вернуться
          if (currentPath.includes('/product/')) {
            // С товара возвращаемся на категорию или главную
            window.history.back();
          } else if (currentPath.includes('/category/')) {
            // С категории на страницу категорий
            window.location.href = 'https://agorum.ru/webapp/' + shopId + '/categories';
          } else {
            // Со всех остальных страниц на главную
            window.location.href = 'https://agorum.ru/webapp/' + shopId;
          }
        });
      } else {
        // На главной странице скрываем кнопку "Назад"
        tg.BackButton.hide();
      }
      
      // 🎯 Menu Navigation Handler
      document.addEventListener('DOMContentLoaded', function() {
        const menuItems = document.querySelectorAll('.menu-item');
        
        menuItems.forEach(item => {
          item.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.getAttribute('data-action');
            const telegramUserId = tg.initDataUnsafe?.user?.id;
            
            if (!telegramUserId && (action === 'cart' || action === 'profile' || action === 'favorites')) {
              tg.showAlert('Ошибка: не удалось определить пользователя');
              return;
            }
            
            let targetUrl = '';
            const baseUrl = 'https://agorum.ru/webapp/' + shopId;
            
            switch(action) {
              case 'home':
                targetUrl = baseUrl;
                break;
              case 'search':
                targetUrl = baseUrl + '/search';
                break;
              case 'cart':
                targetUrl = baseUrl + '/cart?telegram_user_id=' + telegramUserId;
                break;
              case 'profile':
                targetUrl = baseUrl + '/profile?telegram_user_id=' + telegramUserId;
                break;
              case 'favorites':
                targetUrl = baseUrl + '/favorites?telegram_user_id=' + telegramUserId;
                break;
              case 'categories':
                targetUrl = baseUrl + '/categories';
                break;
              default:
                console.log('Unknown action:', action);
                return;
            }
            
            if (targetUrl) {
              // Навигация внутри WebApp
              window.location.href = targetUrl;
            }
          });
        });
        
        // 📱 Category Navigation Handler
        const categoryItems = document.querySelectorAll('.category-item');
        
        categoryItems.forEach(item => {
          item.addEventListener('click', function(e) {
            e.preventDefault();
            const categoryId = this.getAttribute('data-category-id');
            
            if (categoryId) {
              const targetUrl = 'https://agorum.ru/webapp/' + shopId + '/category/' + categoryId;
              window.location.href = targetUrl;
            }
          });
        });
        
        // 🛍️ Product Navigation Handler
        const productItems = document.querySelectorAll('.product-item');
        
        productItems.forEach(item => {
          item.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.getAttribute('data-product-id');
            
            if (productId) {
              const targetUrl = 'https://agorum.ru/webapp/' + shopId + '/product/' + productId;
              window.location.href = targetUrl;
            }
          });
        });
        
        // 🛒 Cart API Handler
        const cartAPI = {
          add: async function(productId, quantity = 1) {
            const telegramUserId = tg.initDataUnsafe?.user?.id;
            if (!telegramUserId) {
              tg.showAlert('Ошибка: не удалось определить пользователя');
              return;
            }
            
            try {
              const response = await fetch('https://agorum.ru/api/public/cart/' + shopId + '/add', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                  telegram_user_id: telegramUserId,
                  product_id: productId,
                  quantity: quantity
                })
              });
              
              if (response.ok) {
                tg.showAlert('Товар добавлен в корзину');
              } else {
                tg.showAlert('Ошибка при добавлении в корзину');
              }
            } catch (error) {
              console.error('Cart add error:', error);
              tg.showAlert('Ошибка сети');
            }
          },
          
          update: async function(productId, quantity) {
            const telegramUserId = tg.initDataUnsafe?.user?.id;
            if (!telegramUserId) return;
            
            try {
              const response = await fetch('https://agorum.ru/api/public/cart/' + shopId + '/update', {
                method: 'PUT',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                  telegram_user_id: telegramUserId,
                  product_id: productId,
                  quantity: quantity
                })
              });
              
              if (response.ok) {
                location.reload(); // Обновляем страницу
              }
            } catch (error) {
              console.error('Cart update error:', error);
            }
          },
          
          remove: async function(productId) {
            const telegramUserId = tg.initDataUnsafe?.user?.id;
            if (!telegramUserId) return;
            
            try {
              const response = await fetch('https://agorum.ru/api/public/cart/' + shopId + '/remove', {
                method: 'DELETE',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                  telegram_user_id: telegramUserId,
                  product_id: productId
                })
              });
              
              if (response.ok) {
                location.reload(); // Обновляем страницу
              }
            } catch (error) {
              console.error('Cart remove error:', error);
            }
          }
        };
        
        // 🛒 Add to Cart Button Handler
        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
        
        addToCartBtns.forEach(btn => {
          btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.getAttribute('data-product-id'));
            cartAPI.add(productId);
          });
        });
        
        // 🛒 Cart Quantity Handlers
        const quantityBtns = document.querySelectorAll('.quantity-btn');
        
        quantityBtns.forEach(btn => {
          btn.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.getAttribute('data-action');
            const productId = parseInt(this.getAttribute('data-product-id'));
            const qtySpan = this.parentElement.querySelector('span');
            const currentQty = parseInt(qtySpan.textContent);
            
            if (action === 'increase') {
              cartAPI.update(productId, currentQty + 1);
            } else if (action === 'decrease' && currentQty > 1) {
              cartAPI.update(productId, currentQty - 1);
            }
          });
        });
        
        // 🛒 Remove from Cart Handler
        const removeBtns = document.querySelectorAll('.remove-btn');
        
        removeBtns.forEach(btn => {
          btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.getAttribute('data-product-id'));
            cartAPI.remove(productId);
          });
        });
        
        // 🔘 Action Button Handler
        const actionBtns = document.querySelectorAll('.action-btn');
        
        actionBtns.forEach(btn => {
          btn.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.getAttribute('data-action');
            
            switch(action) {
              case 'categories':
                window.location.href = 'https://agorum.ru/webapp/' + shopId + '/categories';
                break;
              case 'checkout':
                window.location.href = 'https://agorum.ru/webapp/' + shopId + '/checkout?telegram_user_id=' + telegramUserId;
                break;
              default:
                console.log('Unknown action:', action);
            }
          });
        });
        
        // ❤️ Favorites API Handler
        const favoritesAPI = {
          toggle: async function(productId) {
            const telegramUserId = tg.initDataUnsafe?.user?.id;
            if (!telegramUserId) {
              tg.showAlert('Ошибка: не удалось определить пользователя');
              return;
            }
            
            try {
              const response = await fetch('https://agorum.ru/api/public/favorites/' + shopId + '/toggle', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                  telegram_user_id: telegramUserId,
                  product_id: productId
                })
              });
              
              if (response.ok) {
                const result = await response.json();
                return result.is_favorite;
              } else {
                tg.showAlert('Ошибка при обновлении избранного');
                return null;
              }
            } catch (error) {
              console.error('Favorites toggle error:', error);
              tg.showAlert('Ошибка сети');
              return null;
            }
          }
        };
        
        // ❤️ Favorite Button Handler
        const favoriteBtns = document.querySelectorAll('.favorite-btn');
        
        favoriteBtns.forEach(btn => {
          btn.addEventListener('click', async function(e) {
            e.preventDefault();
            e.stopPropagation(); // Не переходить на страницу товара
            
            const productId = parseInt(this.getAttribute('data-product-id'));
            const currentIsFavorite = this.getAttribute('data-is-favorite') === 'true';
            
            // Оптимистичное обновление UI
            this.style.backgroundColor = currentIsFavorite ? '#F2F2F7' : '#FF3B30';
            this.style.color = currentIsFavorite ? '#8E8E93' : '#FFFFFF';
            
            // Вызов API
            const newStatus = await favoritesAPI.toggle(productId);
            
            if (newStatus !== null) {
              // Обновляем атрибут
              this.setAttribute('data-is-favorite', newStatus);
              
              // Если мы на странице избранного и товар удален из избранного
              if (window.location.pathname.includes('/favorites') && !newStatus) {
                location.reload(); // Обновляем страницу
              }
            } else {
              // Откатываем изменения при ошибке
              this.style.backgroundColor = currentIsFavorite ? '#FF3B30' : '#F2F2F7';
              this.style.color = currentIsFavorite ? '#FFFFFF' : '#8E8E93';
            }
          });
        });
        
        // 📋 Menu List Handler
        const menuListItems = document.querySelectorAll('.menu-list-item');
        
        menuListItems.forEach(item => {
          item.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.getAttribute('data-action');
            
            switch(action) {
              case 'orders':
                window.location.href = 'https://agorum.ru/webapp/' + shopId + '/orders?telegram_user_id=' + tg.initDataUnsafe?.user?.id;
                break;
              case 'addresses':
              case 'payment':
              case 'notifications':
              case 'help':
                tg.showAlert('Эта функция будет доступна скоро');
                break;
              default:
                console.log('Unknown menu action:', action);
            }
          });
        });
        
        // 🔍 Search Form Handler
        const searchForm = document.getElementById('search-form');
        
        if (searchForm) {
          searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const query = formData.get('q');
            
            // Добавляем telegram_user_id к URL
            const telegramUserId = tg.initDataUnsafe?.user?.id;
            let searchUrl = 'https://agorum.ru/webapp/' + shopId + '/search?q=' + encodeURIComponent(query);
            
            if (telegramUserId) {
              searchUrl += '&telegram_user_id=' + telegramUserId;
            }
            
            window.location.href = searchUrl;
          });
        }
        
        // Обработка кнопки "Очистить поиск"
        actionBtns.forEach(btn => {
          if (btn.getAttribute('data-action') === 'clear-search') {
            btn.addEventListener('click', function(e) {
              e.preventDefault();
              const telegramUserId = tg.initDataUnsafe?.user?.id;
              let searchUrl = 'https://agorum.ru/webapp/' + shopId + '/search';
              
              if (telegramUserId) {
                searchUrl += '?telegram_user_id=' + telegramUserId;
              }
              
              window.location.href = searchUrl;
            });
          } else if (btn.getAttribute('data-action') === 'home') {
            btn.addEventListener('click', function(e) {
              e.preventDefault();
              window.location.href = 'https://agorum.ru/webapp/' + shopId;
            });
          }
        });
        
        // 💳 Checkout Form Handler
        const checkoutForm = document.getElementById('checkout-form');
        
        if (checkoutForm) {
          // Обработка выбора доставки
          const deliveryRadios = checkoutForm.querySelectorAll('input[name="delivery"]');
          const addressSection = document.getElementById('address-section');
          const deliveryPriceEl = document.getElementById('delivery-price');
          const totalPriceEl = document.getElementById('total-price');
          
          deliveryRadios.forEach(radio => {
            radio.addEventListener('change', function() {
              const isDelivery = this.value === 'delivery';
              addressSection.style.display = isDelivery ? 'block' : 'none';
              
              // Обновляем цену доставки
              const deliveryPrice = isDelivery ? 300 : 0;
              deliveryPriceEl.querySelector('span:last-child').textContent = deliveryPrice + ' ₽';
              
              // Обновляем общую сумму
              const subtotal = parseInt(totalPriceEl.textContent);
              const newTotal = subtotal + deliveryPrice;
              totalPriceEl.textContent = newTotal + ' ₽';
            });
          });
          
          // Обработка отправки формы
          checkoutForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const telegramUserId = tg.initDataUnsafe?.user?.id;
            
            if (!telegramUserId) {
              tg.showAlert('Ошибка: не удалось определить пользователя');
              return;
            }
            
            // Собираем данные заказа
            const orderData = {
              telegram_user_id: telegramUserId,
              customer_name: formData.get('name'),
              customer_phone: formData.get('phone'),
              delivery_method: formData.get('delivery'),
              delivery_address: formData.get('address') || '',
              payment_method: formData.get('payment'),
              comment: ''
            };
            
            try {
              // Создаем заказ
              const response = await fetch('https://agorum.ru/api/public/orders/' + shopId + '/create', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
              });
              
              if (response.ok) {
                const order = await response.json();
                
                // Очищаем корзину
                await fetch('https://agorum.ru/api/public/cart/' + shopId + '/clear', {
                  method: 'DELETE',
                  headers: {
                    'Content-Type': 'application/json'
                  },
                  body: JSON.stringify({ telegram_user_id: telegramUserId })
                });
                
                tg.showAlert('Заказ №' + order.id + ' успешно оформлен!');
                
                // Переходим на страницу заказа
                setTimeout(() => {
                  window.location.href = 'https://agorum.ru/webapp/' + shopId + '/order/' + order.id + '?telegram_user_id=' + telegramUserId;
                }, 1500);
              } else {
                tg.showAlert('Ошибка при оформлении заказа');
              }
            } catch (error) {
              console.error('Checkout error:', error);
              tg.showAlert('Ошибка сети');
            }
          });
        }
      });
    }
  </script>
</body>
</html>`

    console.log(`✅ Full page rendered successfully (${renderedBlocks.length} blocks)`)
    return fullHtml

  } catch (error) {
    console.error('❌ Error rendering full page:', error)
    
    // 🛟 Fallback HTML при ошибке
    return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TeleShop - Ошибка</title>
</head>
<body style="font-family: system-ui; padding: 20px; text-align: center;">
  <div style="color: #dc2626; font-size: 48px; margin-bottom: 16px;">⚠️</div>
  <h1 style="color: #dc2626; margin-bottom: 8px;">Ошибка загрузки</h1>
  <p style="color: #666; margin-bottom: 16px;">Попробуйте перезагрузить страницу</p>
  <button onclick="location.reload()" style="
    background: #2563eb; 
    color: white; 
    border: none; 
    padding: 12px 24px; 
    border-radius: 8px; 
    cursor: pointer;
    font-size: 16px;
  ">
    🔄 Перезагрузить
  </button>
</body>
</html>`
  }
}

module.exports = { renderBlock, renderFullPage } 