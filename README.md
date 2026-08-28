# Ayda Go — Прототипы

Кликабельные веб-прототипы платформы Ayda Go для демонстрации заказчику.
Все данные — моковые. Стек — React + Vite + Tailwind + Framer Motion.

## Быстрый старт

```bash
npm install
npm run dev
```

Откроется на `http://localhost:5173`.

## Готовые прототипы (все 4)

### ✅ Flow 2 + 3 — Мобильное приложение курьера: аренда и замена аккумулятора
**URL:** `/courier`
Главный экран, карта станций, сканирование QR, 5-шаговый flow замены аккумулятора с антифродом.

### ✅ Flow 5 — Мобильное приложение курьера: режим «Работа»
**URL:** `/courier/work`
Онлайн/офлайн, входящий заказ с таймером, активный заказ с картой и статусами, фото-подтверждение, PIN получателя (демо-код `4821`), экран заработка с конфетти.

### ✅ Flow 7 + 9 + 10 — Веб-админка Ayda Go
**URL:** `/admin`
- **Дашборд** — 6 KPI, график выручки по дням, мини-карта автопарка, лента алертов, таблица доставок
- **Скутеры** — таблица с фильтрами, детальная страница с GPS-треком за сутки
- **Станции** — карта станций, визуальная сетка ячеек с индикаторами заряда, журнал событий

### ✅ Flow 14 + 15 + 16 — Партнёрский кабинет (Zoomart)
**URL:** `/partner`
- **Обзор** — приветствие, статистика, активные заказы, сэмпл API-интеграции
- **Мои заказы** — таблица с фильтрами, детальная страница заказа с картой, timeline статусов, публичная ссылка трекинга, данные курьера
- **Создать заказ** — split-форма с live-превью карты и расчётом стоимости
- **Баланс** — крупная карточка баланса, история транзакций, модалка пополнения через Finik

## Технологии

- **React 19** + **Vite 8** — фреймворк и bundler
- **Tailwind CSS 3** — стили
- **Framer Motion** — анимации переходов и жестов
- **Lucide React** — иконки
- **React Router 7** — навигация между flow

## Структура

```
src/
├── components/
│   ├── PhoneFrame.jsx           # Рамка iPhone для показа mobile
│   ├── AdminLayout.jsx          # Layout админки (dark sidebar)
│   └── PartnerLayout.jsx        # Layout партнёрского кабинета (light sidebar)
├── mocks/data.js                # Моковые данные для всех прототипов
├── screens/                     # Мобильные экраны (Flow 2, 3, 5)
│   ├── HomeScreen.jsx
│   ├── StationsMapScreen.jsx
│   ├── QRScanScreen.jsx
│   ├── BatteryExchangeScreen.jsx
│   ├── WorkHomeScreen.jsx
│   ├── IncomingOrderScreen.jsx
│   ├── ActiveOrderScreen.jsx
│   ├── PhotoConfirmScreen.jsx
│   ├── PINEntryScreen.jsx
│   └── OrderCompleteScreen.jsx
└── pages/
    ├── HomePage.jsx             # Список всех прототипов
    ├── CourierAppFlow.jsx       # Обёртка Flow 2+3
    ├── CourierWorkFlow.jsx      # Обёртка Flow 5
    ├── AdminApp.jsx             # Обёртка Flow 7+9+10
    ├── PartnerApp.jsx           # Обёртка Flow 14+15+16
    ├── admin/
    │   ├── DashboardPage.jsx    # Flow 7
    │   ├── ScootersPage.jsx     # Flow 9
    │   └── StationsPage.jsx     # Flow 10
    └── partner/
        ├── PartnerDashboardPage.jsx
        ├── PartnerOrdersPage.jsx   # Flow 15
        ├── CreateOrderPage.jsx     # Flow 14
        └── PartnerBalancePage.jsx  # Flow 16
```

## Брендовая палитра

- Акцент: `#f5ca49` (жёлтый Ayda Go)
- Тёмный: `#1a1a1a`
- Успех: `#27ae60`  |  Ошибка: `#eb5757`  |  Предупреждение: `#f2994a`

## Дизайн-принципы

- Mobile-first для приложения курьера (390×844 в phone frame)
- Desktop для админки и партнёрского кабинета
- Анимации через Framer Motion — spring physics, никаких резких переходов
- Скрытие скроллбаров в мобильных сценариях (класс `.no-scrollbar`)

## Билд для деплоя

```bash
npm run build     # соберёт в dist/
npm run preview   # запустит превью сборки на 4173
```

Для деплоя достаточно закинуть содержимое `dist/` на любой статический хостинг (Vercel, Netlify, GitHub Pages, Cloudflare Pages).
