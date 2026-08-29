// Mock data for prototypes
//
// Text that is shown to the user (status labels, captions, relative time, etc.)
// is stored here as a stable KEY, not literal text — the actual RU/EN strings
// live in src/i18n/locales/{ru,en}/data.json and are looked up with t('data:...').
// Proper nouns (people, companies, addresses, model names) are kept as-is since
// they aren't translated between locales.

export const courier = {
  id: 'CR-0247',
  name: 'Азамат Кулов',
  phone: '+996 700 123 456',
  rating: 4.8,
  verified: true,
  verifiedForDelivery: true,
  avatar: null,
};

export const scooter = {
  id: 'SC-1042',
  model: 'Yadea G5 Pro',
  status: 'active', // active | off | blocked
  battery: {
    id: 'BAT-8891',
    charge: 74,
    estimatedRange: 42, // km
  },
  location: { lat: 42.8746, lng: 74.5698 }, // Bishkek center
  rental: {
    status: 'paid', // paid | expiring | overdue
    daysLeft: 4,
    endsAt: '2026-09-01',
    weeklyPrice: 3000,
  }
};

// Stations near Bishkek center — relative positions on a 320x320 mock map
export const stations = [
  {
    id: 'ST-01',
    name: 'Аюу Плаза',
    address: 'ул. Ибраимова, 115',
    distance: 0.4, // km
    walkMinutes: 5,
    totalCells: 8,
    chargedCells: 5,
    chargingCells: 2,
    emptyCells: 1,
    status: 'ok',
    mapPos: { x: 45, y: 40 },
    fastestCell: { number: 3, charge: 98 },
  },
  {
    id: 'ST-02',
    name: 'Дордой Плаза',
    address: 'пр. Чуй, 168',
    distance: 1.2,
    walkMinutes: 14,
    totalCells: 8,
    chargedCells: 2,
    chargingCells: 4,
    emptyCells: 2,
    status: 'warn',
    mapPos: { x: 72, y: 25 },
    fastestCell: { number: 1, charge: 91 },
  },
  {
    id: 'ST-03',
    name: 'ЦУМ',
    address: 'пр. Чуй, 155',
    distance: 0.8,
    walkMinutes: 10,
    totalCells: 8,
    chargedCells: 6,
    chargingCells: 1,
    emptyCells: 1,
    status: 'ok',
    mapPos: { x: 32, y: 58 },
    fastestCell: { number: 5, charge: 100 },
  },
  {
    id: 'ST-04',
    name: 'Ошский рынок',
    address: 'ул. Кулиева',
    distance: 2.1,
    walkMinutes: 24,
    totalCells: 8,
    chargedCells: 0,
    chargingCells: 6,
    emptyCells: 2,
    status: 'empty',
    mapPos: { x: 25, y: 78 },
    fastestCell: null,
  },
  {
    id: 'ST-05',
    name: 'Vefa Center',
    address: 'ул. Айни, 20',
    distance: 1.5,
    walkMinutes: 18,
    totalCells: 12,
    chargedCells: 8,
    chargingCells: 3,
    emptyCells: 1,
    status: 'ok',
    mapPos: { x: 68, y: 65 },
    fastestCell: { number: 2, charge: 96 },
  },
];

export const getStationById = (id) => stations.find(s => s.id === id);

// ─────────────────────────────────────────
// DELIVERY ORDERS (Flow 5)
// ─────────────────────────────────────────

export const incomingOrder = {
  id: 'ORD-24891',
  partner: { name: 'Zoomart', logo: null },
  cargo: { typeKey: 'groceries', weightKg: 2.4, sizeKey: 'mediumPackage' },
  tariffId: 'standard',
  distance: 3.2,        // km
  estimatedMinutes: 18,
  payout: 180,          // сом курьеру
  requiresPin: true,
  pointA: {
    labelKey: 'pickup',
    address: 'ул. Киевская 95, магазин Zoomart',
    contact: 'Айгуль (кассир)',
    phone: '+996 555 123 456',
    mapPos: { x: 25, y: 30 },
  },
  pointB: {
    labelKey: 'dropoff',
    address: 'ул. Байтик Баатыра 44, кв. 12',
    contact: 'Марат Осмонов',
    phone: '+996 700 987 654',
    mapPos: { x: 72, y: 68 },
  },
};

// Today's stats for work mode
export const workStats = {
  ordersCompleted: 6,
  earnedToday: 1240,      // сом
  onlineHours: 4.2,
  rating: 4.8,
};

// Recent completed orders
export const recentOrders = [
  { id: 'ORD-24884', from: 'Zoomart', to: 'ул. Токтогула', payout: 220, time: '14:32', status: 'done' },
  { id: 'ORD-24879', from: 'Pharma+', to: 'мкр. Джал 15', payout: 160, time: '13:48', status: 'done' },
  { id: 'ORD-24862', from: 'Sulpak', to: 'ул. Молодая Гвардия', payout: 340, time: '12:15', status: 'done' },
  { id: 'ORD-24851', from: 'Frunze Market', to: 'пр. Чуй 88', payout: 180, time: '11:02', status: 'done' },
];

// Order status timeline — labels are looked up via t(`data:orderStatuses.${key}.label`) / `.short`
export const ORDER_STATUSES = [
  { key: 'accepted' },
  { key: 'to_pickup' },
  { key: 'at_pickup' },
  { key: 'picked_up' },
  { key: 'to_dropoff' },
  { key: 'at_dropoff' },
  { key: 'delivered' },
];

// ─────────────────────────────────────────
// ADMIN PANEL (Flow 7, 9, 10)
// ─────────────────────────────────────────

// KPI for dashboard — caption looked up via t(`data:kpi.${key}.caption`)
export const kpi = {
  activeCouriers:   { value: 189, delta: '+12', trend: 'up' },
  scootersInUse:    { value: 174, delta: '+8',  trend: 'up' },
  revenueWeek:      { value: 567000, unitKey: 'som', delta: '+9.2%', trend: 'up' },
  activeDeliveries: { value: 42,  delta: '+5',  trend: 'up' },
  batterySwaps:     { value: 328, delta: '-4',  trend: 'down' },
  overdue:          { value: 7,   delta: '-2',  trend: 'up' },
};

// Weekly revenue chart data (values in thousand сом) — day looked up via t(`data:days.${day}`)
export const revenueChart = [
  { day: 'mon', rental: 62, delivery: 18 },
  { day: 'tue', rental: 71, delivery: 24 },
  { day: 'wed', rental: 68, delivery: 28 },
  { day: 'thu', rental: 75, delivery: 32 },
  { day: 'fri', rental: 88, delivery: 41 },
  { day: 'sat', rental: 95, delivery: 52 },
  { day: 'sun', rental: 78, delivery: 44 },
];

// System alerts — title/text/time looked up via t(`data:alerts.${id}.title|text|time`)
export const alerts = [
  { id: 1, severity: 'error',   type: 'antifraud' },
  { id: 2, severity: 'warning', type: 'station' },
  { id: 3, severity: 'warning', type: 'rental' },
  { id: 4, severity: 'info',    type: 'station' },
];

// Recent deliveries feed — time looked up via t(`data:recentDeliveries.${id}.time`)
export const recentDeliveries = [
  { id: 'ORD-24891', partner: 'Zoomart',       courier: 'Азамат К.',   status: 'to_dropoff',  payout: 180 },
  { id: 'ORD-24890', partner: 'Pharma+',       courier: 'Нурболот Т.', status: 'picked_up',   payout: 220 },
  { id: 'ORD-24889', partner: 'Frunze Market', courier: 'Максат М.',   status: 'delivered',   payout: 160 },
  { id: 'ORD-24888', partner: 'Sulpak',        courier: 'Азизбек Дж.', status: 'delivered',   payout: 340 },
  { id: 'ORD-24887', partner: 'Zoomart',       courier: 'Тилек И.',    status: 'delivered',   payout: 180 },
];

// Extended scooter list for admin
export const scooters = [
  { id: 'SC-1042', model: 'Yadea G5 Pro', status: 'active',    courier: 'Азамат Кулов',      battery: 74, rental: 'paid',     daysLeft: 4, lastSeen: { value: 1, unit: 'min' },  location: { lat: 42.8746, lng: 74.5698 }, mapPos: { x: 48, y: 52 } },
  { id: 'SC-1088', model: 'Yadea G5 Pro', status: 'blocked',   courier: 'Мирлан Сатыбалды',  battery: 12, rental: 'overdue',  daysLeft: -2, lastSeen: { value: 2, unit: 'hour' },  location: null, mapPos: { x: 30, y: 40 } },
  { id: 'SC-1156', model: 'NIU MQi+',     status: 'active',    courier: 'Нурболот Токтогул', battery: 68, rental: 'paid',     daysLeft: 6, lastSeen: { value: 2, unit: 'min' },  location: null, mapPos: { x: 65, y: 35 } },
  { id: 'SC-1201', model: 'Yadea G5 Pro', status: 'active',    courier: 'Максат Мамбетов',   battery: 45, rental: 'expiring', daysLeft: 1, lastSeen: { value: 30, unit: 'sec' }, location: null, mapPos: { x: 55, y: 68 } },
  { id: 'SC-1233', model: 'NIU MQi+',     status: 'maintenance', courier: null,              battery: 0,  rental: null,       daysLeft: 0,  lastSeen: { value: 1, unit: 'day' },  location: null, mapPos: { x: 20, y: 20 } },
  { id: 'SC-1278', model: 'Yadea G5 Pro', status: 'active',    courier: 'Азизбек Джолдошев', battery: 88, rental: 'paid',     daysLeft: 5, lastSeen: { value: 1, unit: 'min' },  location: null, mapPos: { x: 72, y: 60 } },
  { id: 'SC-1301', model: 'Yadea G5 Pro', status: 'active',    courier: 'Тилек Исаков',      battery: 55, rental: 'paid',     daysLeft: 3, lastSeen: { value: 4, unit: 'min' },  location: null, mapPos: { x: 40, y: 30 } },
  { id: 'SC-1345', model: 'NIU MQi+',     status: 'active',    courier: 'Данияр Абдыкадыр',  battery: 91, rental: 'paid',     daysLeft: 7, lastSeen: { value: 1, unit: 'min' },  location: null, mapPos: { x: 60, y: 45 } },
  { id: 'SC-1402', model: 'Yadea G5 Pro', status: 'free',      courier: null,                battery: 100, rental: null,      daysLeft: 0, lastSeen: { value: 5, unit: 'hour' },  location: null, mapPos: { x: 50, y: 78 } },
  { id: 'SC-1418', model: 'Yadea G5 Pro', status: 'active',    courier: 'Уланбек Тынычбек',  battery: 32, rental: 'paid',     daysLeft: 2, lastSeen: { value: 2, unit: 'min' },  location: null, mapPos: { x: 35, y: 55 } },
];

// label looked up via t(`data:scooterStatus.${key}.label`)
export const scooterStatusMap = {
  active:      { color: '#27ae60', bg: 'rgba(39, 174, 96, 0.1)' },
  free:        { color: '#2d9cdb', bg: 'rgba(45, 156, 219, 0.1)' },
  maintenance: { color: '#f2994a', bg: 'rgba(242, 153, 74, 0.1)' },
  blocked:     { color: '#eb5757', bg: 'rgba(235, 87, 87, 0.1)' },
};

// Route history for a scooter (last 24h) — normalized 0-100
export const routeHistory = [
  { x: 25, y: 30, time: '8:12' },
  { x: 28, y: 33, time: '8:15' },
  { x: 33, y: 38, time: '8:22' },
  { x: 40, y: 42, time: '8:30' },
  { x: 42, y: 45, time: '8:35' },
  { x: 46, y: 50, time: '8:45' },
  { x: 48, y: 52, time: '9:00' },
  { x: 52, y: 48, time: '10:15' },
  { x: 58, y: 45, time: '11:20' },
  { x: 62, y: 42, time: '12:00' },
  { x: 65, y: 45, time: '12:30' },
  { x: 60, y: 50, time: '13:15' },
  { x: 55, y: 55, time: '14:00' },
  { x: 50, y: 52, time: '14:45' },
  { x: 48, y: 52, time: '15:00' },
];

// ─────────────────────────────────────────
// PARTNER CABINET (Flow 14, 15, 16)
// ─────────────────────────────────────────

export const partner = {
  id: 'PT-0142',
  name: 'Zoomart',
  legalName: 'ОсОО «Зоомарт»',
  contact: 'Айсулуу Кубанычбекова',
  contactRoleKey: 'logisticsManager',
  email: 'logistics@zoomart.kg',
  phone: '+996 555 100 200',
  balance: 47500, // сом
  monthlySpend: 128400,
  apiKey: 'pk_live_ayda_a92k3f8n2m5c7v9x',
  webhookUrl: 'https://api.zoomart.kg/webhooks/ayda',
  createdAt: '2026-05-14',
};

export const partnerStats = {
  activeOrders: 3,
  todayOrders: 24,
  weekOrders: 168,
  avgDeliveryTime: 42, // minutes
  successRate: 98.4,   // %
  monthlySavings: 32600, // сом
};

// Tariffs (from partner point of view) — label/time/description looked up via t(`data:tariffs.${id}.*`)
export const tariffs = [
  { id: 'express',  basePrice: 220 },
  { id: 'standard', basePrice: 150 },
  { id: 'planned',  basePrice: 100 },
];

// Partner's orders (extended list) — tariffId reuses `tariffs` translations
export const partnerOrders = [
  {
    id: 'ORD-24891', createdAt: '15:24', status: 'to_dropoff', tariffId: 'standard',
    recipient: { name: 'Марат Осмонов',   phone: '+996 700 987 654', address: 'ул. Байтик Баатыра 44, кв. 12' },
    pickup: { address: 'ул. Киевская 95, магазин Zoomart', contact: 'Айгуль (кассир)' },
    courier: { name: 'Азамат Кулов', phone: '+996 700 123 456', rating: 4.8, avatar: null },
    cost: 180, distance: 3.2, etaMinutes: 12, hasPin: true,
    trackingUrl: 'ayda.go/t/24891-abc',
  },
  {
    id: 'ORD-24890', createdAt: '15:12', status: 'picked_up', tariffId: 'express',
    recipient: { name: 'Айнура Асанова', phone: '+996 555 234 567', address: 'мкр. Джал 15, дом 8' },
    pickup: { address: 'ул. Киевская 95, магазин Zoomart', contact: 'Айгуль (кассир)' },
    courier: { name: 'Нурболот Токтогул', phone: '+996 700 234 567', rating: 4.9, avatar: null },
    cost: 250, distance: 5.1, etaMinutes: 18, hasPin: false,
    trackingUrl: 'ayda.go/t/24890-xyz',
  },
  {
    id: 'ORD-24888', createdAt: '14:48', status: 'delivered', tariffId: 'standard',
    recipient: { name: 'Бакыт Абдиев',   phone: '+996 555 345 678', address: 'ул. Токтогула 88' },
    pickup: { address: 'ул. Киевская 95, магазин Zoomart', contact: 'Айгуль (кассир)' },
    courier: { name: 'Максат Мамбетов', phone: '+996 700 345 678', rating: 4.7, avatar: null },
    cost: 160, distance: 2.8, etaMinutes: null, hasPin: false, deliveredAt: '15:04',
    trackingUrl: 'ayda.go/t/24888-def',
  },
  {
    id: 'ORD-24886', createdAt: '14:32', status: 'delivered', tariffId: 'express',
    recipient: { name: 'Гульмира Т.',    phone: '+996 555 456 789', address: 'пр. Чуй 168, оф. 402' },
    pickup: { address: 'ул. Киевская 95, магазин Zoomart', contact: 'Мадина' },
    courier: { name: 'Азизбек Дж.', phone: '+996 700 456 789', rating: 4.6, avatar: null },
    cost: 340, distance: 6.7, etaMinutes: null, hasPin: true, deliveredAt: '14:58',
    trackingUrl: 'ayda.go/t/24886-ghi',
  },
  {
    id: 'ORD-24884', createdAt: '13:15', status: 'delivered', tariffId: 'standard',
    recipient: { name: 'Эрлан Мамытов',  phone: '+996 555 567 890', address: 'ул. Молодая Гвардия 44' },
    pickup: { address: 'ул. Киевская 95, магазин Zoomart', contact: 'Айгуль (кассир)' },
    courier: { name: 'Тилек Исаков', phone: '+996 700 567 890', rating: 4.8, avatar: null },
    cost: 220, distance: 4.2, etaMinutes: null, hasPin: false, deliveredAt: '13:52',
    trackingUrl: 'ayda.go/t/24884-jkl',
  },
  {
    id: 'ORD-24880', createdAt: '12:04', status: 'delivered', tariffId: 'planned',
    recipient: { name: 'Асель Дуйшенова', phone: '+996 555 678 901', address: 'мкр. Асанбай 20, кв. 3' },
    pickup: { address: 'ул. Киевская 95, магазин Zoomart', contact: 'Мадина' },
    courier: { name: 'Данияр Абдыкадыр', phone: '+996 700 678 901', rating: 4.9, avatar: null },
    cost: 130, distance: 3.9, etaMinutes: null, hasPin: false, deliveredAt: '13:22',
    trackingUrl: 'ayda.go/t/24880-mno',
  },
  {
    id: 'ORD-24875', createdAt: '11:30', status: 'cancelled', tariffId: 'standard',
    recipient: { name: 'Мирлан С.',      phone: '+996 555 789 012', address: 'ул. Байтик Баатыра 12' },
    pickup: { address: 'ул. Киевская 95, магазин Zoomart', contact: 'Айгуль (кассир)' },
    courier: null,
    cost: 0, distance: 3.1, etaMinutes: null, hasPin: false, cancelledReasonKey: 'cancelledBySender',
    trackingUrl: 'ayda.go/t/24875-pqr',
  },
];

// Balance history (for balance top-ups panel) — month looked up via t(`data:months.${month}`)
export const balanceHistory = [
  { type: 'topup',   amount: 25000, day: 25, month: 'aug', time: '14:20', method: 'Finik', balanceAfter: 47500 },
  { type: 'spend',   amount: -180,  day: 25, month: 'aug', time: '15:24', orderId: 'ORD-24891', balanceAfter: 22500 },
  { type: 'spend',   amount: -250,  day: 25, month: 'aug', time: '15:12', orderId: 'ORD-24890', balanceAfter: 22680 },
  { type: 'spend',   amount: -160,  day: 25, month: 'aug', time: '14:48', orderId: 'ORD-24888', balanceAfter: 22930 },
  { type: 'topup',   amount: 50000, day: 24, month: 'aug', time: '10:15', method: 'Finik', balanceAfter: 23090 },
];

// Order timeline events for detail page — label looked up via t(`data:timeline.${status}.label`)
export const orderTimeline = [
  { status: 'created',     time: '15:24:03', done: true, actor: 'Zoomart (API)' },
  { status: 'accepted',    time: '15:24:47', done: true, actor: 'Азамат Кулов' },
  { status: 'to_pickup',   time: '15:25:12', done: true, actor: 'Азамат Кулов' },
  { status: 'at_pickup',   time: '15:29:08', done: true, actor: 'Азамат Кулов' },
  { status: 'picked_up',   time: '15:31:22', done: true, actor: 'Азамат Кулов' },
  { status: 'to_dropoff',  time: '15:31:44', done: true, actor: 'Азамат Кулов', active: true },
  { status: 'at_dropoff',  time: null, done: false },
  { status: 'delivered',   time: null, done: false },
];

// Generate cells layout for a station
export const getStationCells = (station) => {
  const cells = [];
  let filled = 0;
  // charged cells with random % between 85-100
  for (let i = 0; i < station.chargedCells; i++) {
    cells.push({ number: filled + 1, state: 'charged', charge: 85 + Math.floor(Math.random() * 16) });
    filled++;
  }
  // charging
  for (let i = 0; i < station.chargingCells; i++) {
    cells.push({ number: filled + 1, state: 'charging', charge: 30 + Math.floor(Math.random() * 50) });
    filled++;
  }
  // empty
  for (let i = 0; i < station.emptyCells; i++) {
    cells.push({ number: filled + 1, state: 'empty', charge: 0 });
    filled++;
  }
  // Shuffle a bit so it looks natural
  return cells.sort(() => Math.random() - 0.4);
};
