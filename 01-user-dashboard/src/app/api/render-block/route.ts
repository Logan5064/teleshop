import { NextRequest, NextResponse } from 'next/server'
import React from 'react'
import ReactDOMServer from 'react-dom/server'

// 🎯 Импортируем НАСТОЯЩИЕ React компоненты из НОВЫХ БЛОКОВ ✅

// 🎁 НОВЫЕ СКИДКИ (6 блоков)
import { 
  SpringSale,
  SaleTimer, 
  PromoCode,
  ElegantOffer,
  FlashSale,
  RetroCoupon
} from '@blocks/discounts'

// 🏷️ НОВЫЕ КАТЕГОРИИ (5 блоков) 
import {
  VideoCardCategories,
  CarouselCategories,
  CardStyleCategories,
  ListStyleCategories,
  ImageCategories
} from '@blocks/categories'

// 🎢 НОВЫЕ СЛАЙДЕРЫ (4 блока)
import {
  Carousel3DSlider,
  VerticalSlider,
  StackSlider,
  FadeSlider
} from '@blocks/sliders'

// 📱 НОВЫЕ МЕНЮ (6 блоков)
import {
  FloatingMenu,
  WaveMenu,
  SegmentedMenu,
  AnimatedMenu,
  ShadowMenu,
  GlowMenu
} from '@blocks/menus'

// 🚫 СТАРЫЕ БЛОКИ (пока оставляем для совместимости)
import { 
  PercentageBanner, 
  LimitedOffer, 
  SeasonalSale 
} from '@/components/constructor/blocks/discounts'

export async function POST(request: NextRequest) {
  try {
    const { type, data } = await request.json()
    
    console.log('🎭 SSR Request:', { type, data })
    
    const html = await renderRealReactComponent(type, data)
    
    return NextResponse.json({
      success: true,
      html,
      type,
      timestamp: new Date().toISOString()
    })
    
  } catch (error) {
    console.error('❌ SSR Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to render block',
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 })
  }
}

// 🎯 ПРАВИЛЬНЫЙ SSR - рендерим НАСТОЯЩИЕ React компоненты
async function renderRealReactComponent(type: string, data: any): Promise<string> {
  
  // 📱 CSS стили для Telegram Web App (встраиваем один раз)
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
      
      /* Импортируем CSS классы из конструктора */
      .block-wrapper {
        position: relative;
        width: 100%;
      }
      
      .block-content {
        width: 100%;
        padding: 4px;
      }
    </style>
  `

  try {
    let component: React.ReactElement | null = null
    
    // 🎛️ МЕНЮ - используем настоящие компоненты с НОВОЙ СТРУКТУРОЙ ✅
    switch (type) {
      case 'floating-menu':
        component = React.createElement(FloatingMenu, {
          data: {
            items: data.items || [],
            selectedIndex: data.selectedIndex || 0,
            primaryColor: data.primaryColor,
            backgroundColor: data.backgroundColor
          },
          onItemSelected: () => {}
        })
        break
        
      case 'wave-menu':
        component = React.createElement(WaveMenu, {
          data: {
            items: data.items || [],
            selectedIndex: data.selectedIndex || 0,
            waveColor: data.waveColor,
            backgroundColor: data.backgroundColor,
            primaryColor: data.primaryColor
          },
          onItemSelected: () => {}
        })
        break
        
      case 'segmented-menu':
        component = React.createElement(SegmentedMenu, {
          data: {
            items: data.items || [],
            selectedIndex: data.selectedIndex || 0,
            primaryColor: data.primaryColor,
            backgroundColor: data.backgroundColor
          },
          onItemSelected: () => {}
        })
        break
        
      case 'animated-menu':
        component = React.createElement(AnimatedMenu, {
          data: {
            items: data.items || [],
            selectedIndex: data.selectedIndex || 0,
            animation: data.animation || 'bounce',
            primaryColor: data.primaryColor,
            backgroundColor: data.backgroundColor,
            selectedColor: data.selectedColor
          },
          onItemSelected: () => {}
        })
        break
        
      case 'shadow-menu':
        component = React.createElement(ShadowMenu, {
          data: {
            items: data.items || [],
            selectedIndex: data.selectedIndex || 0,
            primaryColor: data.primaryColor,
            backgroundColor: data.backgroundColor,
            selectedColor: data.selectedColor,
            shadowColor: data.shadowColor
          },
          onItemSelected: () => {}
        })
        break
        
      case 'glow-menu':
        component = React.createElement(GlowMenu, {
          data: {
            items: data.items || [],
            selectedIndex: data.selectedIndex || 0,
            animation: data.animation || 'pulse',
            primaryColor: data.primaryColor,
            backgroundColor: data.backgroundColor,
            glowColor: data.glowColor
          },
          onItemSelected: () => {}
        })
        break

      // 💰 СКИДКИ - используем настоящие компоненты
      case 'sale-timer':
        component = React.createElement(SaleTimer, {
          data: {
            title: data.title || 'Мега распродажа',
            description: data.description || 'Скидка до 70% на все товары',
            discount: data.discount || '70%',
            primaryColor: data.primaryColor || '#FF6B35',
            secondaryColor: data.secondaryColor || '#FFA726'
          }
        })
        break
        
      case 'promo-code':
        component = React.createElement(PromoCode, {
          data: {
            title: data.title || 'Промокод дня',
            description: data.description || 'Скидка 50% на первый заказ',
            discount: data.discount || '25%',
            primaryColor: data.primaryColor || '#3B82F6'
          }
        })
        break
        
      case 'percentage-banner':
        component = React.createElement(PercentageBanner, {
          data: {
            title: data.title || 'Супер скидка!',
            discount: data.discount || '50%',
            description: data.description || 'Скидка на все товары',
            primaryColor: data.primaryColor,
            secondaryColor: data.secondaryColor
          }
        })
        break
        
      case 'limited-offer':
        component = React.createElement(LimitedOffer, {
          data: {
            title: data.title || 'Ограниченное предложение',
            discount: data.discount || '30%',
            description: data.description || 'Только сегодня!',
            primaryColor: data.primaryColor
          }
        })
        break
        
      case 'seasonal-sale':
        component = React.createElement(SeasonalSale, {
          data: {
            title: data.title || 'Сезонная распродажа',
            discount: data.discount || '70%',
            description: data.description || 'Зимняя коллекция',
            primaryColor: data.primaryColor,
            secondaryColor: data.secondaryColor
          }
        })
        break

      // ✨ НОВЫЕ БЛОКИ СКИДОК (4 блока) ✅
      case 'spring-sale':
        component = React.createElement(SpringSale, {
          data: {
            title: data.title || 'Весенняя акция',
            description: data.description || 'Встречаем весну со скидками',
            discount: data.discount || '30%',
            primaryColor: data.primaryColor || '#4ADE80',
            secondaryColor: data.secondaryColor || '#86EFAC',
            code: data.code || 'SPRING30'
          }
        })
        break

      case 'elegant-offer':
        component = React.createElement(ElegantOffer, {
          data: {
            title: data.title || 'Эксклюзивное предложение',
            description: data.description || 'Только для VIP клиентов',
            discount: data.discount || '40%',
            primaryColor: data.primaryColor || '#6366F1',
            secondaryColor: data.secondaryColor || '#8B5CF6',
            buttonText: data.buttonText || 'Получить скидку'
          }
        })
        break

      case 'flash-sale':
        component = React.createElement(FlashSale, {
          data: {
            title: data.title || '⚡ FLASH SALE',
            description: data.description || 'Мгновенные скидки',
            discount: data.discount || '60%',
            primaryColor: data.primaryColor || '#F59E0B',
            secondaryColor: data.secondaryColor || '#FDE68A',
            oldPrice: data.oldPrice || '1999₽',
            newPrice: data.newPrice || '799₽'
          }
        })
        break

      case 'retro-coupon':
        component = React.createElement(RetroCoupon, {
          data: {
            title: data.title || 'ВИНТАЖНАЯ СКИДКА',
            description: data.description || 'Ретро предложение',
            discount: data.discount || '30%',
            primaryColor: data.primaryColor || '#D97706',
            secondaryColor: data.secondaryColor || '#FCD34D',
            validUntil: data.validUntil || '31.12.2024',
            code: data.code || 'RETRO30'
          }
        })
        break

      // 🏷️ КАТЕГОРИИ - используем настоящие компоненты
      case 'video-card-categories':
        component = React.createElement(VideoCardCategories, {
          data: {
            title: data.title || 'Видеокарты категории',
            categories: data.categories || []
          }
        })
        break
        
      case 'carousel-categories':
        component = React.createElement(CarouselCategories, {
          data: {
            title: data.title || 'Карусель категорий',
            categories: data.categories || []
          }
        })
        break
        
      case 'card-style-categories':
        component = React.createElement(CardStyleCategories, {
          data: {
            title: data.title || 'Стиль карточек',
            categories: data.categories || []
          }
        })
        break
        
      case 'list-style-categories':
        component = React.createElement(ListStyleCategories, {
          data: {
            title: data.title || 'Стиль списка',
            categories: data.categories || []
          }
        })
        break
        
      case 'image-categories':
        component = React.createElement(ImageCategories, {
          data: {
            title: data.title || 'Категории с изображениями',
            categories: data.categories || []
          }
        })
        break

      // 🎢 СЛАЙДЕРЫ - используем настоящие компоненты
      case 'carousel-3d-slider':
        component = React.createElement(Carousel3DSlider, {
          data: {
            title: data.title || '3D Карусель',
            items: data.items || []
          }
        })
        break
        
      case 'vertical-slider':
        component = React.createElement(VerticalSlider, {
          data: {
            title: data.title || 'Вертикальный слайдер',
            items: data.items || []
          }
        })
        break
        
      case 'stack-slider':
        component = React.createElement(StackSlider, {
          data: {
            title: data.title || 'Стек карточек',
            items: data.items || []
          }
        })
        break
        
      case 'fade-slider':
        component = React.createElement(FadeSlider, {
          data: {
            title: data.title || 'Слайдер с затемнением',
            items: data.items || []
          }
        })
        break

      // 🗂️ ПРОСТЫЕ КАТЕГОРИИ (fallback)
      case 'categories-grid':
        // Используем простую структуру для совместимости
        const categories = data.categories || [
          { name: '📱 Электроника', count: 124 },
          { name: '👕 Одежда', count: 89 },
          { name: '🏠 Дом и сад', count: 156 },
          { name: '🎮 Игры', count: 67 }
        ]
        
        component = React.createElement('div', {
          className: 'categories-grid-simple',
          style: {
            margin: '8px 0',
            background: '#ffffff',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }
        }, [
          React.createElement('h3', {
            key: 'title',
            style: {
              fontSize: '18px',
              fontWeight: 'bold',
              margin: '0 0 16px 0',
              textAlign: 'center',
              color: '#374151'
            }
          }, '🗂️ Сетка категорий'),
          React.createElement('div', {
            key: 'grid',
            style: {
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px'
            }
          }, categories.map((cat: any, index: number) => 
            React.createElement('div', {
              key: index,
              style: {
                background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
                borderRadius: '12px',
                padding: '16px',
                textAlign: 'center',
                border: '1px solid #d1d5db'
              }
            }, [
              React.createElement('div', {
                key: 'name',
                style: {
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '4px'
                }
              }, cat.name),
              React.createElement('div', {
                key: 'count',
                style: {
                  fontSize: '12px',
                  color: '#6b7280'
                }
              }, `${cat.count} товаров`)
            ])
          ))
        ])
        break

      default:
        // Блок не поддерживается
        component = React.createElement('div', {
          style: {
            padding: '20px',
            background: '#f3f4f6',
            borderRadius: '8px',
            margin: '8px 0',
            textAlign: 'center'
          }
        }, [
          React.createElement('div', { key: 'icon' }, '🚧'),
          React.createElement('br', { key: 'br' }),
          `Блок "${type}" пока не поддерживается`,
          React.createElement('br', { key: 'br2' }),
          React.createElement('small', {
            key: 'note',
            style: { color: '#6b7280', marginTop: '8px', display: 'block' }
          }, 'Будет добавлен в следующем обновлении')
        ])
    }

    if (!component) {
      throw new Error(`Component for type "${type}" not created`)
    }

    // 🎯 РЕНДЕРИМ НАСТОЯЩИЙ React компонент в HTML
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

    const htmlString = ReactDOMServer.renderToStaticMarkup(wrappedComponent)
    
    console.log('✅ SSR Success for:', type)
    return htmlString

  } catch (error) {
    console.error('❌ SSR Component Error:', error)
    
    // Fallback для любых ошибок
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
      React.createElement('div', { key: 'icon' }, '⚠️'),
      React.createElement('br', { key: 'br' }),
      `Ошибка рендеринга блока "${type}"`,
      React.createElement('br', { key: 'br2' }),
      React.createElement('small', {
        key: 'error',
        style: { fontSize: '12px', opacity: 0.8 }
      }, error instanceof Error ? error.message : String(error))
    ])

    return ReactDOMServer.renderToStaticMarkup(errorComponent)
  }
} 