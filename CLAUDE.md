# CLAUDE.md — Rosen & Silver Website

## Проект
Сайт инвестиционной компании Rosen & Silver KG Investment Partners.
Домен: https://www.rosensilver.de
Статический HTML/CSS/JS, экспортированный из Webflow.
GitHub: https://github.com/raykhshtate-hash/rosensilver (ветки: main, dev)

## Sprint 1 — ЗАВЕРШЁН
Все задачи выполнены:
- [x] Задача 1: Команда (4 человека, фото, должности)
- [x] Задача 2: Услуги — тексты (убран Vanguard, 5 описаний)
- [x] Задача 3: FAQ секция (16 вопросов, аккордеон, Schema.org FAQPage)
- [x] Задача 4: Каталог объектов (JSON, карточки, галерея, спецификации)
- [x] Задача 5A: WhatsApp плавающая кнопка (все страницы)
- [x] Задача 5B: WhatsApp в карточках объектов
- [x] Задача 6: SEO (sitemap.xml, robots.txt, Schema.org, meta теги)
- [x] obj-004 BELLA CASA добавлен с 7 фото и галереей
- [x] Адрес обновлён на Lämmerspieler Straße 12 (все страницы)

## Критически важно

### НЕ ИЗМЕНЯТЬ ОРИГИНАЛЬНЫЕ ФАЙЛЫ
- НЕ изменять: `css/rosensilverinvestment.css`, `css/components.css`, `css/normalize.css`
- НЕ изменять: `js/rosensilverinvestment.js`
- НЕ изменять дизайн, layout, цвета, шрифты существующих секций Webflow
- НЕ удалять, НЕ переименовывать существующие файлы
- Все новые стили — ТОЛЬКО в `custom.css`
- Весь новый JS — ТОЛЬКО в `custom.js`
- Подробности о Webflow-ловушках — см. `FINDINGS.md`

### Язык
- Весь контент на **немецком (Deutsch)**, деловой стиль
- НЕ использовать AI-клише ("revolutionär", "innovativ", "bahnbrechend", "nahtlos")
- НЕ использовать слово "Vanguard"
- При генерации немецкого текста: добавлять комментарий с русским переводом

### Структура проекта
```
rosensilver/
├── index.html              ← Главная (services, LocalBusiness schema)
├── real-estate.html        ← Недвижимость (каталог из JSON, RealEstateAgent schema)
├── faq.html                ← FAQ (16 вопросов, FAQPage schema)
├── team.html               ← Команда (4 человека)
├── services.html           ← Услуги (5 карточек с SVG)
├── anlagestrategien.html   ← Стратегии инвестиций
├── sachwerte.html          ← Материальные ценности
├── kontakt.html            ← Контакт
├── impressum.html          ← Импрессум
├── datenschutz.html        ← Политика конфиденциальности
├── css/
│   ├── rosensilverinvestment.css  ← НЕ ТРОГАТЬ
│   ├── components.css             ← НЕ ТРОГАТЬ
│   ├── normalize.css              ← НЕ ТРОГАТЬ
│   └── custom.css                 ← Все новые стили
├── js/
│   ├── rosensilverinvestment.js   ← НЕ ТРОГАТЬ
│   └── custom.js                  ← FAQ + каталог + галерея
├── data/
│   └── properties.json            ← Данные объектов (4 объекта)
├── images/
│   ├── team/                      ← Фото команды
│   └── properties/                ← Фото объектов (obj-001..004)
├── fonts/                         ← Inter (все начертания)
├── sitemap.xml                    ← Карта сайта
├── robots.txt                     ← SEO
├── FINDINGS.md                    ← Технические находки Sprint 1
└── CLAUDE.md                      ← Этот файл
```

### Дизайн-система
- **Фон:** `#1a1a1a` (тёмный)
- **Текст:** `#fff` на тёмном / `#000` на светлом
- **Акцент:** `#c9a96e` (золотой)
- **WhatsApp:** `#25D366`
- **Шрифт:** Inter, sans-serif
- **Breakpoints:** 991px / 767px / 479px

### Технические ограничения
- Чистый HTML/CSS/JS — никаких фреймворков, npm (npm только для Playwright)
- jQuery 3.5.1 подключён, но custom.js использует vanilla JS
- Webflow CSS агрессивно перебивает стили — см. FINDINGS.md секция 1
- Inline styles с `!important` — часто единственный рабочий вариант

### Контакты и адрес
```
Rosen & Silver Investment Partners KG
Lämmerspieler Straße 12
63165 Mühlheim am Main
WhatsApp: +49 1522 5943260
```

---

## TODO — Будущие задачи

### Instagram Funnel — Лендинг под рекламу
- Отдельная страница `landing.html` для Instagram рекламы
- Mobile-first, без навигации, CTA → WhatsApp
- UTM-метки для трекинга

### Контентный раздел (блог)
- Раздел "Ratgeber" или "Wissen"
- Статьи про инвестиции, налоговые преимущества
- Schema.org Article разметка

### Telegram-бот
- Управление объектами через Telegram
- Фото + текст → обновление JSON
- Требует серверного бекенда

---

## Проверка

### Локальный сервер
```bash
python3 -m http.server 8000
```

### QA проверка
```bash
node qa-check.js          # Все страницы, desktop + responsive
node mobile-final-qa.js   # Mobile 375px + скриншоты
```

### Playwright скриншот
```bash
npx playwright screenshot --viewport-size "1400,900" http://localhost:8000/page.html screenshots/name.png
```


