#!/bin/bash

# Массив с названиями шаблонов
templates=("headphones_shop" "car_dealership" "sneakers_shop")

# Переходим в директорию с шаблонами
cd src/flutter_templates

# Собираем каждый шаблон
for template in "${templates[@]}"
do
  echo "Building $template..."
  cd $template
  flutter build web
  cd ..
done

echo "All templates built successfully!" 