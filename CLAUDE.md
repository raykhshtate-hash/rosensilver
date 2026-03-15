# CLAUDE.md — Rosen & Silver Website Redesign

## Проект
Редизайн сайта инвестиционной компании Rosen & Silver KG Investment Partners.
Текущий сайт: https://www.rosensilver.de
Это статический HTML/CSS/JS, экспортированный из Webflow.

## Критически важно

### НЕ ИЗМЕНЯТЬ ОРИГИНАЛЬНЫЕ ФАЙЛЫ
- НЕ изменять: css/rosensilverinvestment.css, css/components.css, css/normalize.css
- НЕ изменять: js/rosensilverinvestment.js
- НЕ изменять дизайн, layout, цвета, шрифты существующих страниц
- НЕ удалять, НЕ переименовывать существующие файлы и картинки
- Все новые стили — ТОЛЬКО в custom.css
- Весь новый JS — ТОЛЬКО в custom.js
- Новые страницы — ТОЛЬКО новые файлы
- Все новые и ранее созданные элементы (FAQ, карточки объектов, WhatsApp кнопка, секция команды, секция услуг) должны ТОЧНО соответствовать дизайну оригинального сайта: те же цвета, шрифты, отступы, размеры, стиль кнопок и карточек. Если что-то выглядит иначе — исправить под оригинал.

### Язык
- Весь контент сайта на **немецком языке (Deutsch)**
- Стиль текста: деловой, профессиональный, инвестиционная компания
- НЕ использовать AI-клише ("revolutionär", "innovativ", "bahnbrechend", "nahtlos")
- НЕ использовать слово "Vanguard" — это от старого шаблона, удалить везде
- Тексты должны звучать как написанные человеком, кратко и по делу
- При генерации немецкого текста: всегда добавляй комментарий с русским переводом рядом, чтобы разработчик мог проверить смысл

### Структура проекта
```
rosensilver/
├── index.html              ← Главная страница
├── real-estate.html        ← Недвижимость
├── anlagestrategien.html   ← Стратегии инвестиций
├── sachwerte.html          ← Материальные ценности
├── kontakt.html            ← Контакт
├── impressum.html          ← Импрессум
├── datenschutz.html        ← Политика конфиденциальности
├── css/
│   ├── rosensilverinvestment.css  ← Основные стили
│   ├── components.css             ← Компоненты Webflow
│   └── normalize.css              ← CSS reset
├── js/
│   └── rosensilverinvestment.js   ← Webflow анимации
├── images/                        ← Изображения
├── fonts/                         ← Inter (все начертания)
└── documents/                     ← Lottie анимации
```

### Технические ограничения
- Чистый HTML/CSS/JS — никаких фреймворков, сборщиков, npm
- jQuery уже подключен (3.5.1)
- Шрифт: Inter (все файлы в /fonts/)
- CSS использует Webflow-классы — при добавлении нового кода использовать те же паттерны именования
- Новый CSS добавлять в конец rosensilverinvestment.css или в отдельный файл (например custom.css)
- Новый JS добавлять в отдельный файл (например custom.js)

### Дизайн-система сайта
- **Фон:** тёмный (#1a1a1a / чёрный)
- **Текст:** белый / светло-серый
- **Акценты:** золотой/бежевый оттенок
- **Стиль:** минималистичный, премиальный, корпоративный
- **Анимации:** плавные fade-in, hover-эффекты
- **Адаптивность:** обязательна (mobile-first Webflow breakpoints)

### SEO — обязательно при каждой задаче
При создании/изменении любой страницы всегда проверяй и обеспечивай:
- **meta title** и **meta description** на немецком, уникальные для каждой страницы
- **Open Graph теги** (og:title, og:description, og:image) для каждой страницы
- Один **h1** на страницу, далее h2 → h3 по иерархии
- **alt** тексты для ВСЕХ изображений (на немецком, описательные)
- **Schema.org разметка** — добавить в head каждой страницы:
  - `LocalBusiness` — на главной
  - `RealEstateAgent` — на странице недвижимости
  - `FAQPage` — на странице с FAQ
- Создать **sitemap.xml** в корне проекта
- Создать **robots.txt** в корне проекта
- Изображения: использовать .avif/.webp где возможно, lazy loading
- Семантический HTML: nav, main, section, article, footer

---

## Задачи

### Задача 1: Команда ✅ (сделано)
Оставить только 4 человека, обновить тайтлы. Фото оставить как есть.

| Имя | Должность |
|-----|-----------|
| Michael Hollenbach | Gründer |
| Dr. Bernd Keppler | Gründer & Geschäftsführer |
| Christina Kurzer | Investment Beraterin |
| Andreas Kenkenberg | Partner |

**Фото команды:** лежат в images/team/ — сопоставить файлы по именам с людьми из таблицы.

### Задача 2: Услуги — убрать Vanguard, написать тексты
В index.html секция "Unsere Geschäftsfelder" содержит 5 услуг с placeholder-текстами "Vanguard".
Заменить на реальные описания Rosen & Silver.

**5 услуг:**

1. **Strategische Vermögensstrukturierung und Aufbau**
   - DE: Wir analysieren Ihre aktuelle Vermögenssituation und entwickeln eine individuelle Strategie für den systematischen Aufbau und die Strukturierung Ihres Vermögens – abgestimmt auf Ihre persönlichen Ziele und Ihre Lebenssituation.
   - RU: _Мы анализируем вашу текущую ситуацию с активами и разрабатываем индивидуальную стратегию для систематического построения и структурирования вашего капитала — с учётом ваших личных целей и жизненной ситуации._

2. **Prüfung von Investment**
   - DE: Jede Investitionsentscheidung verdient eine fundierte Prüfung. Wir bewerten bestehende und geplante Investments hinsichtlich Rendite, Risiko und Marktumfeld – damit Sie auf einer soliden Grundlage entscheiden.
   - RU: _Каждое инвестиционное решение заслуживает обоснованной проверки. Мы оцениваем существующие и планируемые инвестиции по доходности, рискам и рыночной среде — чтобы вы принимали решения на прочной основе._

3. **Consulting / Vertrieb**
   - DE: Ob strategische Beratung oder die Umsetzung konkreter Vertriebskonzepte – wir unterstützen Sie dabei, Ihre Kapitalanlageprodukte erfolgreich am Markt zu positionieren und den passenden Zugang zu Investoren zu schaffen.
   - RU: _Будь то стратегический консалтинг или реализация конкретных концепций продаж — мы помогаем вам успешно позиционировать ваши инвестиционные продукты на рынке и обеспечить доступ к инвесторам._

4. **Finanzplanung**
   - DE: Eine durchdachte Finanzplanung bildet das Fundament für nachhaltigen Vermögensaufbau. Wir erstellen für Sie einen klaren Fahrplan – von der Liquiditätsplanung bis zur langfristigen Altersvorsorge.
   - RU: _Продуманное финансовое планирование — фундамент устойчивого накопления капитала. Мы составляем для вас чёткий план — от планирования ликвидности до долгосрочного пенсионного обеспечения._

5. **Kapitalanlagen zum privaten Vermögensaufbau**
   - DE: Wir identifizieren renditestarke Kapitalanlagen, die zu Ihrer persönlichen Strategie passen – von Immobilien über Sachwerte bis hin zu ausgewählten Beteiligungen. Unser Fokus liegt auf langfristigem, planbarem Vermögenswachstum.
   - RU: _Мы находим высокодоходные инвестиции, которые соответствуют вашей личной стратегии — от недвижимости и материальных ценностей до избранных участий. Наш фокус — долгосрочный, прогнозируемый рост капитала._

**Как делать:**
1. Открой `index.html`
2. Найди секцию с классом `section-home-values`
3. В каждом блоке `value-cell` замени текст внутри `value-description-absolute > text-size-regular-2`
4. Убедись что нигде не осталось слова "Vanguard"

### Задача 3: FAQ секция
Добавить FAQ на главную страницу (или на отдельную страницу).
Использовать аккордеон (клик → раскрывается ответ).

**Контент FAQ — адаптировано под бренд Rosen & Silver.**

16 вопросов-ответов (полный текст ниже в разделе "FAQ контент").

**Как делать:**
1. Создать секцию FAQ в index.html перед секцией CTA (перед `section-home-cta`)
2. HTML структура: аккордеон на чистом CSS/JS (details/summary или кастомный)
3. Стилизовать под тёмную тему сайта
4. Плавная анимация раскрытия
5. Добавить Schema.org FAQPage разметку

### Задача 4: Каталог объектов недвижимости
Новый раздел с карточками объектов. Данные хранятся в JSON-файле.

**ДЕМО-ФОТО: Временно использовать фото с сайта-референса https://andreaskenkenberg.de/**
Ссылки на фото для демо-объектов (будут заменены клиентом на реальные):
- Объект 1 (Augsburg): https://onecdn.io/media/1c761d92-c71f-4022-9beb-45858a097faf/preview
- Объект 2 (Nürnberg): https://onecdn.io/media/0159570f-1c50-4633-96a8-8e50b151e8d3/preview
- Объект 3 (Achern): https://onecdn.io/media/b79fd1f2-983d-4b06-bc44-7740fb7dda25/preview

**Структура данных — файл `data/properties.json`:**
```json
{
  "properties": [
    {
      "id": "obj-001",
      "title": "Saniertes Bestandsobjekt",
      "location": "Augsburg, Bayern",
      "priceRange": "609.000 – 980.000 €",
      "cover": "images/properties/obj-001/cover.jpg",
      "gallery": [
        "images/properties/obj-001/01.jpg",
        "images/properties/obj-001/02.jpg"
      ],
      "highlights": [
        "11 % jährliche Abschreibung",
        "Hochwertig kernsaniert",
        "Steueroptimiertes Investment"
      ],
      "summary": "Kernsaniertes Mehrfamilienhaus in gefragter Lage mit attraktiver Abschreibung und langfristigem Wertsteigerungspotenzial.",
      "details": {
        "type": "Mehrfamilienhaus",
        "area": "Diverse Einheiten",
        "year": "Kernsaniert",
        "mietrendite": "ca. 5 %",
        "afa": "11 % jährlich",
        "description": "Hochwertig kernsaniertes Bestandsobjekt in Augsburg mit mehreren Wohneinheiten. Ideal für Kapitalanleger, die von erhöhter Abschreibung und stabiler Mietnachfrage profitieren möchten."
      },
      "active": true
    },
    {
      "id": "obj-002",
      "title": "Möblierte Studenten-WG",
      "location": "Nürnberg, Bayern",
      "priceRange": "269.000 – 419.000 €",
      "cover": "images/properties/obj-002/cover.jpg",
      "gallery": [
        "images/properties/obj-002/01.jpg"
      ],
      "highlights": [
        "6,89 % Mietrendite",
        "Vollständig möbliert",
        "Cashflow-Objekt"
      ],
      "summary": "Vollständig möblierte Studenten-WG mit überdurchschnittlicher Mietrendite und sofortigem Cashflow.",
      "details": {
        "type": "Wohnung (WG)",
        "area": "Möbliert",
        "year": "Bestand",
        "mietrendite": "6,89 %",
        "afa": "Standard",
        "description": "Attraktives Cashflow-Objekt in Nürnberg. Vollständig möblierte Studentenwohnung mit bestehenden Mietverträgen. Hohe Nachfrage durch Universitätsnähe sorgt für stabile Einnahmen."
      },
      "active": true
    },
    {
      "id": "obj-003",
      "title": "KfW 40 QNG Neubau",
      "location": "Achern, Baden-Württemberg",
      "priceRange": "590.000 – 650.000 €",
      "cover": "images/properties/obj-003/cover.jpg",
      "gallery": [
        "images/properties/obj-003/01.jpg"
      ],
      "highlights": [
        "Staatlich gefördert",
        "Hochwertiger Neubau",
        "Inkl. Sonderabschreibung"
      ],
      "summary": "Staatlich geförderter KfW-40-Neubau mit Qualitätssiegel und attraktiver Sonderabschreibung.",
      "details": {
        "type": "Neubau-Wohnanlage",
        "area": "Diverse Einheiten",
        "year": "Neubau",
        "mietrendite": "ca. 4,5 %",
        "afa": "Sonderabschreibung (§ 7b EStG)",
        "description": "Hochwertiger Neubau in Achern mit KfW-40-Standard und QNG-Siegel. Staatliche Förderung durch günstige KfW-Darlehen und zusätzliche Sonderabschreibung machen dieses Objekt besonders attraktiv für steueroptimierte Investments."
      },
      "active": true
    }
  ]
}
```

**Карточка объекта — HTML структура:**
- Фото обложки
- Название + локация
- Цена
- 3-4 ключевых преимущества (highlights)
- Кнопка "Mehr erfahren" → раскрывает: галерею + полное описание + таблицу характеристик
- Кнопка WhatsApp с предзаполненным текстом про конкретный объект

**Как делать:**
1. Создать `data/properties.json` с данными выше (3 демо-объекта)
2. Создать JS который загружает JSON и рендерит карточки
3. Добавить на страницу `real-estate.html` или как новую секцию
4. Галерея: простой слайдер (стрелки влево/вправо)
5. Раскрытие деталей: плавная анимация
6. Для демо: скачать фото с референса и положить в `images/properties/`
7. Добавить Schema.org RealEstateListing разметку

### Задача 5: WhatsApp кнопка
Номер: **+49 1522 5943260**

**A) Плавающая кнопка (на всех страницах):**
- Позиция: fixed, bottom-right
- Зелёная иконка WhatsApp
- При клике открывает: `https://wa.me/4915225943260?text=Guten%20Tag%2C%20ich%20interessiere%20mich%20f%C3%BCr%20Ihre%20Dienstleistungen.`
- Добавить на ВСЕ HTML страницы

**B) Кнопка в карточке объекта:**
- Текст: "Anfrage per WhatsApp"
- При клике: `https://wa.me/4915225943260?text=Guten%20Tag%2C%20ich%20interessiere%20mich%20f%C3%BCr%20das%20Objekt%3A%20{НАЗВАНИЕ}%20in%20{ГОРОД}.%20Bitte%20kontaktieren%20Sie%20mich.`

**Как делать:**
1. Создать HTML + CSS для плавающей кнопки
2. Добавить перед `</body>` на каждой странице
3. SVG иконку WhatsApp встроить инлайн
4. Hover-эффект: небольшое увеличение + тень
5. На мобильных: чуть меньше размер, отступ от края

### Задача 6: SEO-файлы
1. Создать `sitemap.xml` со всеми страницами сайта (домен: https://www.rosensilver.de)
2. Создать `robots.txt` с разрешением индексации и ссылкой на sitemap
3. Проверить все meta-теги на всех страницах
4. Добавить Schema.org LocalBusiness на главную

---

## TODO — Будущие задачи (пока не делать)

### TODO: Instagram Funnel — Лендинг под рекламу
<!--
ВАРИАНТ A: Реклама в Instagram → лендинг на сайте → WhatsApp
- Создать отдельную страницу (например landing.html)
- Короткая страница: заголовок + преимущества + CTA кнопка WhatsApp
- Оптимизирована под мобильные (реклама из Instagram = мобильный трафик)
- Без навигации сайта (чтобы не уходили)
- Быстрая загрузка (минимум изображений)
- UTM-метки для отслеживания откуда пришёл трафик

ВАРИАНТ B: Instagram Lead Ads (встроенная форма)
- Это НЕ задача разработки — настраивается через Meta Business Suite
- Нужен таргетолог/SMM-специалист
- Форма появляется прямо внутри Instagram
- Данные (имя, телефон, email) подтягиваются из профиля автоматически
- Заявки приходят в Meta Business Suite → можно пересылать на email/CRM

Оба варианта можно использовать одновременно.
-->

### TODO: Контентный раздел (блог/статьи) для продвинутого SEO
<!--
- Создать раздел "Ratgeber" (Советник) или "Wissen" (Знания)
- Статьи на темы: "Wie funktioniert eine Kapitalanlage?", "Steuervorteile bei Immobilien", etc.
- Это сильно помогает SEO и AI-поисковикам (ChatGPT, Perplexity)
- Каждая статья = отдельная HTML-страница
- Schema.org Article разметка
-->

### TODO: Telegram-бот для управления объектами
<!--
- Бот для добавления/редактирования объектов недвижимости
- Клиент отправляет фото + текст → бот обновляет JSON/базу
- Требует серверного бекенда
-->

---

## FAQ Контент (для задачи 3)

Адаптировано под бренд Rosen & Silver:

**1. Brauche ich viel Eigenkapital für eine Kapitalanlage?**
Nein. Viele unserer Kunden starten mit vergleichsweise geringem Eigenkapital. Entscheidend ist Ihre finanzielle Gesamtsituation, nicht nur das verfügbare Kapital. In vielen Fällen sind Finanzierungen auch mit wenig Eigenkapital möglich.

**2. Wie viel Einkommen sollte ich haben, um investieren zu können?**
Das hängt von mehreren Faktoren ab — insbesondere Finanzierung, Objekt und Strategie. In der Regel arbeiten wir mit Kunden, die über ein stabiles Einkommen verfügen und langfristig Vermögen aufbauen möchten. Im Erstgespräch prüfen wir individuell, welche Möglichkeiten realistisch sind.

**3. Kann ich auch als Einsteiger investieren?**
Ja — viele unserer Kunden kaufen ihre erste Kapitalanlage über uns. Wir begleiten Sie strukturiert durch den gesamten Prozess: Strategie, Objekt, Finanzierung und Umsetzung. Sie brauchen kein Vorwissen.

**4. Wie läuft die Zusammenarbeit ab?**
1. Unverbindliches Erstgespräch
2. Analyse Ihrer Situation und Ziele
3. Individuelle Investmentstrategie
4. Objektvorschläge passend zur Strategie
5. Finanzierung & Kaufabwicklung
6. Betreuung auch nach dem Kauf

**5. Wie lange dauert es, bis ich meine erste Immobilie kaufe?**
Typischerweise zwischen 4 und 12 Wochen ab Erstgespräch. Entscheidend sind Finanzierung, Objektverfügbarkeit und Ihre Entscheidungszeit.

**6. Was kostet die Beratung?**
Das Erstgespräch ist unverbindlich. Kosten entstehen erst im Rahmen eines tatsächlichen Immobilienkaufs. Details erläutern wir transparent im Gespräch.

**7. In welchen Regionen investieren Ihre Kunden?**
Deutschlandweit — abhängig von Strategie, Rendite und Marktbedingungen.

**8. Für wen ist eine Kapitalanlage nicht geeignet?**
Nicht geeignet für Personen, die kurzfristige Spekulation suchen, keine Finanzierung wünschen, kein langfristiges Investment planen oder keine stabile Einkommensbasis haben. Wir arbeiten ausschließlich mit langfristig orientierten Investoren.

**9. Welche Immobilien bieten Sie an?**
Wir vermitteln ausschließlich Kapitalanlage-Immobilien mit wirtschaftlichem Fokus: vermietete Bestandswohnungen, Neubau-Kapitalanlagen, steueroptimierte Denkmalobjekte sowie Cashflow- und Wertsteigerungsstrategien. Die Auswahl erfolgt immer strategiebasiert.

**10. Kann ich das Objekt selbst auswählen?**
Ja — die Entscheidung liegt immer bei Ihnen. Wir filtern, prüfen und empfehlen — Sie entscheiden.

**11. Sind die Immobilien bereits vermietet?**
Viele Objekte sind bereits vermietet oder werden zeitnah vermietet. Ziel ist in der Regel ein Investment mit laufenden Einnahmen.

**12. Welche Rendite kann ich erwarten?**
Typische Mietrenditen liegen häufig im Bereich von ca. 4–7 %. Im Beratungsgespräch rechnen wir konkrete Szenarien individuell durch.

**13. Kann sich die Immobilie selbst tragen?**
Je nach Finanzierung und Objekt kann ein Investment weitgehend durch Mieteinnahmen und Steuervorteile getragen werden. Ob das im Einzelfall möglich ist, klären wir individuell.

**14. Was passiert nach dem Kauf?**
Sie erhalten ein vermietetes Investmentobjekt. Verwaltung, Mieter und laufender Betrieb sind organisiert. Wir begleiten Sie bei Bedarf weiter.

**15. Unterstützen Sie auch langfristig beim Portfolioaufbau?**
Ja. Viele unserer Kunden kaufen mehrere Immobilien über mehrere Jahre hinweg.

**16. Gibt es eine Kaufverpflichtung?**
Nein. Sie entscheiden jederzeit selbst.

---

## Порядок работы

Делай задачи в таком порядке (от простого к сложному):
1. ✅ Команда (уже сделано)
2. WhatsApp кнопка (задача 5A — плавающая)
3. Услуги — тексты (задача 2 — убрать Vanguard)
4. FAQ секция (задача 3)
5. SEO-файлы (задача 6)
6. Каталог объектов (задача 4)
7. WhatsApp из объектов (задача 5B)

## Проверка результата
Для локального просмотра:
```bash
cd rosensilver && python3 -m http.server 8000
# или
npx serve .
```
Открой http://localhost:8000 в браузере.
