const path = require('path');

module.exports = {
  // 🎯 Точка входа - файл который запускает hydration
  entry: './client/client-entry.js',
  
  // 📦 Куда собираем bundle
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    publicPath: '/',
    clean: true
  },

  // 🔍 Разрешение модулей
  resolve: {
    extensions: ['.js', '.jsx', '.json'],
    alias: {
      // Симлинк к блокам для импорта
      '@blocks': path.resolve(__dirname, 'blocks')
    }
  },

  // 🏗️ Обработчики файлов
  module: {
    rules: [
      {
        // JavaScript/JSX файлы через Babel
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              ['@babel/preset-env', { 
                targets: { 
                  browsers: ['iOS >= 10', 'Android >= 5', 'last 2 versions'] 
                }
              }],
              '@babel/preset-react'
            ]
          }
        }
      },
      {
        // CSS файлы (если понадобятся)
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },

  // 🎛️ Оптимизация и режимы
  optimization: {
    // Минификация для production
    minimize: true,
    // Отключаем splitChunks для простоты - один bundle.js файл
    splitChunks: false
  },

  // 🔧 Дополнительные настройки
  devtool: process.env.NODE_ENV === 'development' ? 'eval-source-map' : false,
  mode: process.env.NODE_ENV || 'development',

  // 📡 Dev server для разработки (опционально)
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist')
    },
    port: 8080,
    hot: true,
    compress: true
  },

  // ⚠️ Внешние зависимости (исключаем из bundle если нужно)
  externals: {
    // Telegram WebApp API будет доступен глобально
    'telegram-web-app': 'Telegram.WebApp'
  }
}; 