const React = require('react')
const ReactDOMServer = require('react-dom/server')

// 🎯 Импортируем НАСТОЯЩИЕ React компоненты (новые блоки) ✅
const SpringSale = require('./blocks/discounts/SpringSale')
const PromoCode = require('./blocks/discounts/PromoCode')
const FlashSale = require('./blocks/discounts/FlashSale')
const SaleTimer = require('./blocks/discounts/SaleTimer')
const ElegantOffer = require('./blocks/discounts/ElegantOffer')
const RetroCoupon = require('./blocks/discounts/RetroCoupon')

// 🎯 Импортируем компоненты (пока заглушки, потом заменим на реальные)
// Когда настроим симлинк, эти импорты будут работать с реальными компонентами

async function renderBlock(type, data) {
  console.log(`🎭 Rendering block: ${type}`)
  
  try {
    let component = null
    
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
        const floatingItems = data.items || [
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
              style: {
                textAlign: 'center',
                padding: '12px 8px',
                borderRadius: '16px',
                backgroundColor: index === (data.selectedIndex || 0) ? (data.primaryColor || '#007AFF') : 'transparent',
                color: index === (data.selectedIndex || 0) ? '#FFFFFF' : '#8E8E93',
                transition: 'all 0.3s ease',
                position: 'relative'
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
        const waveItems = data.items || [
          { id: 'home', title: 'Главная', icon: '🏠' },
          { id: 'search', title: 'Поиск', icon: '🔍' },
          { id: 'favorites', title: 'Избранное', icon: '❤️' },
          { id: 'cart', title: 'Корзина', icon: '🛒' },
          { id: 'profile', title: 'Профиль', icon: '👤' }
        ]
        
        component = React.createElement('div', {
          style: {
            margin: '8px 0',
            padding: '20px 16px 24px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '20px',
            position: 'relative',
            overflow: 'hidden'
          }
        }, [
          // Волновой фон
          React.createElement('div', {
            key: 'wave',
            style: {
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: '40px',
              background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.1) 100%)',
              clipPath: 'polygon(0 50%, 25% 0%, 50% 50%, 75% 0%, 100% 50%, 100% 100%, 0 100%)'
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
              style: {
                textAlign: 'center',
                padding: '8px',
                borderRadius: '12px',
                backgroundColor: index === (data.selectedIndex || 0) ? 'rgba(255, 255, 255, 0.25)' : 'transparent',
                color: '#FFFFFF',
                backdropFilter: index === (data.selectedIndex || 0) ? 'blur(10px)' : 'none'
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
    // 🎨 Рендерим все блоки
    const renderedBlocks = await Promise.all(
      blocks.map(async (block, index) => {
        const blockHtml = await renderBlock(block.type, block.data || {})
        return `
          <div class="block-wrapper" data-block-index="${index}">
            ${blockHtml}
          </div>
        `
      })
    )

    // 📊 Подготавливаем данные для hydration
    const blocksData = blocks.reduce((acc, block, index) => {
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
  <div class="webapp-container">
    ${renderedBlocks.join('\n')}
  </div>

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
    if (window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.expand();
      console.log('📱 Telegram WebApp initialized');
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