# ThriveTalk Landing Page

© 2024 Igor Silin. Все права защищены.

## Описание проекта

ThriveTalk — это современный лендинг для велосипедной мастерской, созданный с использованием React. Проект демонстрирует современные подходы к разработке веб-приложений с использованием компонентной архитектуры, CSS модулей и адаптивного дизайна.

## Особенности проекта

### Архитектура
- ✅ Модульная компонентная архитектура React
- ✅ CSS модули для изолированных стилей
- ✅ Переиспользуемые компоненты с props
- ✅ Семантическая верстка
- ✅ Flexbox и Grid layouts

### Переиспользуемые компоненты
1. **ServiceCard** - карточка услуги
   - Props: `title`, `color`, `icon`
   - Используется для отображения трех видов услуг
   
2. **NavItem** - элемент навигации
   - Props: `text`, `href`, `active`
   - Используется в шапке сайта

### Структура компонентов

```
App
├── Header (с переиспользуемыми NavItem)
├── HeroSection (главная секция)
├── AboutSection (о мастерской)
├── ServicesSection (с переиспользуемыми ServiceCard)
└── RentalSection (аренда велосипедов)
```

## Технологии

- **React** 18.x
- **CSS Modules** для стилизации
- **Flexbox/Grid** для layouts
- **Адаптивный дизайн** (mobile-first)
- **Современный JavaScript** (ES6+)

## Установка и запуск

### Требования
- Node.js 14+ 
- npm или yarn

### Установка зависимостей
```bash
npm install
```

### Запуск в режиме разработки
```bash
npm start
```
Откроется [http://localhost:3000](http://localhost:3000)

### Сборка для продакшена
```bash
npm run build
```

## Структура файлов

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.js
│   │   ├── Header.module.css
│   │   └── Navigation/
│   │       └── NavItem/
│   │           ├── NavItem.js (переиспользуемый)
│   │           └── NavItem.module.css
│   ├── HeroSection/
│   ├── AboutSection/
│   ├── ServicesSection/
│   │   ├── ServicesSection.js
│   │   ├── ServicesSection.module.css
│   │   └── ServiceCard/
│   │       ├── ServiceCard.js (переиспользуемый)
│   │       └── ServiceCard.module.css
│   └── RentalSection/
├── App.js
├── App.css (глобальные стили)
└── index.js
```

## Дизайн

Дизайн основан на макете Figma: [ThriveTalk Landing Page](https://www.figma.com/design/cNhWYz31BR98iJSqEfHDM0/ThriveTalk-Landing-Page--Copy---Copy-?node-id=0-1&p=f&t=5DsY3rcClo9GfZmb-0)

### Цветовая палитра
- Основной: `#2c3e50`
- Акцент: `#3498db`, `#27ae60`
- Фон: `#ffffff`, `#f8f9fa`
- Текст: `#7f8c8d`

## Адаптивность

Проект полностью адаптивен и корректно отображается на:
- 📱 Мобильных устройствах (320px+)
- 📱 Планшетах (768px+)
- 💻 Десктопах (1024px+)

## Особенности реализации

1. **CSS Modules** - изолированные стили для каждого компонента
2. **Переиспользуемые компоненты** - ServiceCard и NavItem с props
3. **Flexbox/Grid** - современные CSS layouts
4. **Градиенты и анимации** - современный UI/UX
5. **Семантическая разметка** - доступность и SEO

## Автор

**Igor Silin** - Full Stack Developer
- Проект создан в рамках курса "Разработка веб-приложений (React)"
- ITHUB, 3 курс, 1 семестр

## Лицензия

Все права защищены © 2024 Igor Silin

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
