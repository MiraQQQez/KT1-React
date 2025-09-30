# Древо компонентов ThriveTalk Landing Page

```
App
├── Header
│   ├── Logo
│   ├── Navigation
│   │   ├── NavItem (О нас)
│   │   ├── NavItem (Услуги) 
│   │   └── NavItem (Аренда)
│   └── ContactButton
├── HeroSection
│   ├── HeroContent
│   │   ├── Title
│   │   ├── Description
│   │   └── BadgeRating
│   └── HeroImage (динозавр на велосипеде)
├── AboutSection
│   ├── SectionTitle
│   ├── AboutContent
│   │   └── Description
│   └── AboutImage (фото мастерской)
├── ServicesSection
│   ├── SectionTitle
│   └── ServiceGrid
│       ├── ServiceCard (Годовое ТО) *переиспользуемый
│       ├── ServiceCard (Выравнивание колес) *переиспользуемый
│       └── ServiceCard (Настройка переключателей) *переиспользуемый
├── RentalSection
│   ├── RentalImage (велосипеды)
│   └── RentalContent
│       ├── SectionTitle
│       └── Description
└── Footer (если потребуется)
```

## Переиспользуемые компоненты:

### ServiceCard
**Props:**
- title: string (заголовок услуги)
- color: string (цвет фона карточки)
- icon?: string (иконка услуги, опционально)

**Использование:**
- Годовое ТО (темно-синий фон)
- Выравнивание колес (синий фон) 
- Настройка переключателей (зеленый фон)

### NavItem
**Props:**
- text: string (текст пункта меню)
- href: string (ссылка)
- active?: boolean (активный пункт)

## Структура файлов:

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.js
│   │   ├── Header.module.css
│   │   ├── Logo/
│   │   │   ├── Logo.js
│   │   │   └── Logo.module.css
│   │   ├── Navigation/
│   │   │   ├── Navigation.js
│   │   │   ├── Navigation.module.css
│   │   │   ├── NavItem/
│   │   │   │   ├── NavItem.js
│   │   │   │   └── NavItem.module.css
│   │   └── ContactButton/
│   │       ├── ContactButton.js
│   │       └── ContactButton.module.css
│   ├── HeroSection/
│   │   ├── HeroSection.js
│   │   └── HeroSection.module.css
│   ├── AboutSection/
│   │   ├── AboutSection.js
│   │   └── AboutSection.module.css
│   ├── ServicesSection/
│   │   ├── ServicesSection.js
│   │   ├── ServicesSection.module.css
│   │   └── ServiceCard/
│   │       ├── ServiceCard.js
│   │       └── ServiceCard.module.css
│   ├── RentalSection/
│   │   ├── RentalSection.js
│   │   └── RentalSection.module.css
│   └── common/
│       ├── SectionTitle/
│       │   ├── SectionTitle.js
│       │   └── SectionTitle.module.css
│       └── BadgeRating/
│           ├── BadgeRating.js
│           └── BadgeRating.module.css
├── layouts/
│   └── core/
│       └── base.css (базовые стили)
├── assets/
│   └── images/
└── App.js
└── App.css
```
