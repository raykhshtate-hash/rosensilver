# FINDINGS.md — Sprint 1: Находки, ловушки и решения

Этот документ описывает все технические находки, баги и решения, обнаруженные в ходе Sprint 1.
Цель — экономить время в будущих спринтах, не наступая на те же грабли.

---

## 1. Webflow CSS — главная ловушка проекта

### Проблема
Webflow экспортирует CSS с агрессивными стилями, которые **перезаписывают любые новые классы**. Файл `css/rosensilverinvestment.css` содержит правила вроде:
```css
h1, h2, h3, h4, h5, h6 { color: inherit; }
p { color: inherit; }
img { max-width: 100%; display: inline-block; }
```
Эти правила наследуют цвет от родителя. Родительские контейнеры Webflow часто имеют `color: white` или `color: transparent`, что делает текст невидимым на белом фоне.

### Что НЕ работает
- **CSS-классы для цвета текста** — Webflow `inherit` перебивает `color: #000` в пользовательских классах
- **`<p>` теги** — Webflow стилизует `<p>` глобально (`margin-bottom: 10px`, `color: inherit`), что ломает вёрстку
- **`overflow: hidden` на карточках** — обрезает тени, hover-эффекты и dropdown-элементы
- **Простые CSS-классы без `!important`** — Webflow-специфичность выше

### Что РАБОТАЕТ
- **Inline styles** — `style="color: #000 !important"` — единственный надёжный способ задать цвет текста в новых секциях
- **`<div>` вместо `<p>`** — для текстовых блоков внутри новых компонентов используй `<div>` с inline-стилями
- **`overflow: visible`** — на карточках (team, services) чтобы тени и hover не обрезались
- **`!important` в custom.css** — необходим для перебивания Webflow-правил
- **Отдельные файлы `custom.css` / `custom.js`** — никогда не трогать оригинальные файлы Webflow

### Конкретные баги и фиксы

| Баг | Причина | Решение |
|-----|---------|---------|
| Имена команды невидимы | Webflow `color: inherit` от белого родителя | Inline `style="color: #000 !important"` |
| Текст услуг невидим на светлом фоне | Webflow глобальные стили для `p`, `h3` | `<div>` + inline color |
| Team фото обрезаны на мобильных | Webflow `img { height: 100% }` в комбинации с flex | `height: auto !important` + `aspect-ratio: 4/5` в custom.css |
| Карточки команды — тень обрезана | `overflow: hidden` на родителе | `overflow: visible` на `.team-card` |
| FAQ ответы не раскрываются плавно | `<details>` не поддерживает CSS transition | Кастомный аккордеон на JS с `max-height` transition |
| Белый текст на белом фоне (property section) | Секция с `background: #fff` но текст наследует `color: #fff` | `color: #000 !important` в custom.css на `.section-properties` |
| Service cards без золотой линии | Webflow `border: none` перебивает | `border-top: 3px solid #c9a96e` в custom.css с `!important` |
| Горизонтальный скролл на мобильных | Элементы выходят за 100vw | `html, body { max-width: 100vw !important; overflow-x: hidden !important; }` |

---

## 2. Архитектура решения

### Структура кастомного кода
```
custom.css    — Все новые стили (540 строк)
custom.js     — FAQ аккордеон + каталог объектов + галерея (149 строк)
data/properties.json — Данные объектов недвижимости (JSON)
```

### Принцип работы каталога объектов
- `properties.json` содержит массив объектов с `active: true/false`
- `custom.js` → `renderProperties()` загружает JSON через `fetch()` и рендерит HTML
- Карточки генерируются динамически: cover → body → highlights → actions → detail panel
- Галерея: opacity-based transition (не transform), навигация стрелками и точками
- Specs table: динамическая — показывает только заполненные поля из JSON
- "Mehr erfahren" раскрывает панель с `max-height` transition

### FAQ аккордеон
- Кастомный JS (не `<details>`/`<summary>`)
- `aria-expanded` + `max-height` transition
- Иконка `+` поворачивается на 45° при раскрытии

### WhatsApp кнопка
- Плавающая: `position: fixed; bottom: 30px; right: 30px; z-index: 9999`
- SVG иконка инлайн
- В карточках объектов: предзаполненный текст с названием и городом

---

## 3. Структура страниц

| Файл | Описание | Кастомные секции |
|------|----------|------------------|
| `index.html` | Главная | Services (5 карточек), Schema.org LocalBusiness |
| `team.html` | Команда | 4 карточки с фото, grid layout |
| `services.html` | Услуги | 5 карточек с SVG иконками, gold border-top |
| `faq.html` | FAQ | 16 вопросов, аккордеон, Schema.org FAQPage |
| `real-estate.html` | Недвижимость | Каталог из JSON, галерея, Schema.org RealEstateAgent |
| `sachwerte.html` | Материальные ценности | Оригинал Webflow |
| `anlagestrategien.html` | Стратегии | Оригинал Webflow |
| `kontakt.html` | Контакт | Оригинал Webflow |
| `impressum.html` | Импрессум | Юридическая информация |
| `datenschutz.html` | Конфиденциальность | Политика данных |

### Общие элементы на ВСЕХ страницах
- WhatsApp floating button (перед `</body>`)
- Footer с адресом: Lämmerspieler Straße 12, Mühlheim am Main
- Google Maps "Route planen" ссылка в footer
- `custom.css` + `custom.js` подключены

---

## 4. Адреса и контакты

### Актуальный адрес (обновлён в Sprint 1)
```
Rosen & Silver Investment Partners KG
Lämmerspieler Straße 12
63165 Mühlheim am Main
```

### WhatsApp
- Номер: +49 1522 5943260
- URL: `https://wa.me/4915225943260`

### Google Maps
- URL в footer: `https://maps.google.com/?q=Lämmerspieler+Straße+12+Mühlheim+am+Main`

---

## 5. Как запускать QA проверку

### Локальный сервер
```bash
cd rosensilver
python3 -m http.server 8000
# или
npx serve .
```

### Playwright QA (все страницы, desktop + mobile)
```bash
# Убедись что сервер запущен на порту 8000
node qa-check.js
```
Проверяет: загрузку страниц, контрастность текста, ключевые элементы, WhatsApp кнопку, навигацию, сломанные картинки, адаптивность (1440/768/375px).

### Mobile QA + скриншоты
```bash
node mobile-final-qa.js
```
Проверяет: горизонтальный overflow, адрес, Google Maps ссылку. Сохраняет скриншоты 375px в `screenshots/`.

### Playwright скриншот отдельной страницы
```bash
npx playwright screenshot --viewport-size "1400,900" http://localhost:8000/real-estate.html screenshots/re-desktop.png
npx playwright screenshot --viewport-size "375,812" http://localhost:8000/real-estate.html screenshots/re-mobile.png
```
**Важно:** viewport-size через запятую `1400,900` (не `x`).

---

## 6. Деплой на Netlify

Сайт деплоится на Netlify. Статические файлы, без сборки.

### Настройки
- **Build command:** (пусто — не нужен)
- **Publish directory:** `.` (корень репозитория)
- **Branch:** `main` (или `dev` для preview)

### Что нужно помнить
- `data/properties.json` загружается через `fetch()` — нужен HTTP сервер (не `file://`)
- Все пути относительные — работают на любом домене
- Изображения в `images/` — lazy loading через `loading="lazy"`
- `sitemap.xml` и `robots.txt` в корне

---

## 7. Объекты недвижимости — как добавлять

### Добавить новый объект
1. Создай папку `images/properties/obj-XXX/`
2. Положи фото: `01.jpg`, `02.jpg`, ... (cover можно выбрать любое)
3. Добавь объект в `data/properties.json`:
```json
{
  "id": "obj-XXX",
  "title": "Название",
  "location": "Город, Регион",
  "priceRange": "XXX.XXX €",
  "cover": "images/properties/obj-XXX/01.jpg",
  "gallery": ["images/properties/obj-XXX/01.jpg", "..."],
  "highlights": ["Преимущество 1", "Преимущество 2", "Преимущество 3"],
  "summary": "Краткое описание для карточки",
  "details": {
    "type": "Тип объекта",
    "area": "Площадь",
    "rooms": "Количество комнат (опционально)",
    "floor": "Этажи (опционально)",
    "year": "Год / состояние",
    "heating": "Отопление (опционально)",
    "mietrendite": "Доходность",
    "afa": "Амортизация",
    "description": "Полное описание"
  },
  "active": true
}
```
4. Поля `rooms`, `floor`, `heating` — опциональные. Если не указаны, строка в таблице спецификаций не отображается.

### Скрыть объект
Поставь `"active": false` — объект не будет рендериться.

### Порядок отображения
Объекты отображаются в том порядке, в каком они записаны в массиве `properties`.

---

## 8. Дизайн-система — ключевые значения

| Параметр | Значение |
|----------|----------|
| Фон страниц | `#1a1a1a` (тёмный) |
| Фон карточек (property) | `#1a1a1a` |
| Фон карточек (services) | `#f4f4f4` |
| Фон карточек (team) | `#ffffff` |
| Текст основной | `#ffffff` (на тёмном) / `#000000` (на светлом) |
| Текст вторичный | `rgba(255,255,255,0.65)` / `rgba(0,0,0,0.7)` |
| Акцент (золотой) | `#c9a96e` |
| WhatsApp зелёный | `#25D366` |
| Шрифт | Inter, sans-serif |
| Border-radius карточек | `6px-8px` |
| Breakpoints | 991px (tablet), 767px (mobile landscape), 479px (mobile) |

---

## 9. Известные ограничения

1. **Фото obj-001, obj-002, obj-003** — используются демо-фото (скачаны с референс-сайта). Нужна замена на реальные фото клиента.
2. **Gallery** — реализована только для obj-004. Для obj-001–003 массив `gallery` пуст, слайдер не отображается.
3. **Webflow анимации** — файл `js/rosensilverinvestment.js` управляет Webflow Interactions. Если добавить новые секции до существующих, анимации могут сломаться.
4. **No build system** — весь код vanilla HTML/CSS/JS. Минификация и оптимизация — вручную или через Netlify.
5. **jQuery 3.5.1** — подключён, но custom.js его не использует (чистый vanilla JS).
