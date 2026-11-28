import { INITIAL_MENU, INITIAL_TABLES, INITIAL_ORDERS, PROMO_CODES } from './mockData';

/**
 * Backend-Ready Service Layer
 * Backed by localStorage with simulated network latency so REST API endpoints
 * can replace storage calls with zero UI refactoring.
 */

const STORAGE_KEYS = {
  MENU: 'arf_pos_menu_v1',
  TABLES: 'arf_pos_tables_v1',
  ORDERS: 'arf_pos_orders_v1',
  KDS_THRESHOLD: 'arf_pos_kds_threshold_v1'
};

const delay = (ms = 80) => new Promise((resolve) => setTimeout(resolve, ms));

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Storage read error for ${key}:`, err);
    return JSON.parse(JSON.stringify(fallback));
  }
}

function writeStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event('arf-pos-sync'));
  } catch (err) {
    console.error(`Storage write error for ${key}:`, err);
  }
}

// Initialize store if empty
export function initializeStore() {
  readStorage(STORAGE_KEYS.MENU, INITIAL_MENU);
  readStorage(STORAGE_KEYS.TABLES, INITIAL_TABLES);
  readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  if (!localStorage.getItem(STORAGE_KEYS.KDS_THRESHOLD)) {
    localStorage.setItem(STORAGE_KEYS.KDS_THRESHOLD, '15');
  }
}

// 1. MENU APIs (GET /api/menu, POST /api/menu, PATCH /api/menu/:id)
export async function getMenu() {
  await delay(60);
  return readStorage(STORAGE_KEYS.MENU, INITIAL_MENU);
}

export async function saveMenuItem(itemData) {
  await delay(80);
  const menu = readStorage(STORAGE_KEYS.MENU, INITIAL_MENU);
  if (itemData.id) {
    const updated = menu.map((item) => (item.id === itemData.id ? { ...item, ...itemData } : item));
    writeStorage(STORAGE_KEYS.MENU, updated);
    return updated;
  } else {
    const newItem = {
      ...itemData,
      id: `item-${Date.now()}`,
      available: itemData.available ?? true,
      variants: itemData.variants?.length ? itemData.variants : [{ name: 'Regular', priceDelta: 0 }],
      addons: itemData.addons || []
    };
    const updated = [newItem, ...menu];
    writeStorage(STORAGE_KEYS.MENU, updated);
    return updated;
  }
}

export async function toggleMenuItemAvailability(itemId) {
  await delay(50);
  const menu = readStorage(STORAGE_KEYS.MENU, INITIAL_MENU);
  const updated = menu.map((item) =>
    item.id === itemId ? { ...item, available: !item.available } : item
  );
  writeStorage(STORAGE_KEYS.MENU, updated);
  return updated;
}

export async function deleteMenuItem(itemId) {
  await delay(60);
  const menu = readStorage(STORAGE_KEYS.MENU, INITIAL_MENU);
  const updated = menu.filter((item) => item.id !== itemId);
  writeStorage(STORAGE_KEYS.MENU, updated);
  return updated;
}

// 2. TABLE APIs (GET /api/tables, PATCH /api/tables/:id)
export async function getTables() {
  await delay(50);
  return readStorage(STORAGE_KEYS.TABLES, INITIAL_TABLES);
}

// 3. ORDER APIs (GET /api/orders, POST /api/orders, PATCH /api/orders/:id/status, POST /api/orders/:id/settle)
export async function getOrders() {
  await delay(60);
  return readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
}

export async function createOrder(orderPayload) {
  await delay(100);
  const orders = readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  const tables = readStorage(STORAGE_KEYS.TABLES, INITIAL_TABLES);

  const nextNum = 1044 + orders.length;
  const orderId = `ORD-${nextNum}`;

  const newOrder = {
    id: orderId,
    orderNumber: orderId,
    orderType: orderPayload.orderType, // 'Dine-In' | 'Takeaway' | 'Delivery'
    tableId: orderPayload.orderType === 'Dine-In' ? orderPayload.tableId : null,
    tableName:
      orderPayload.orderType === 'Dine-In'
        ? orderPayload.tableName
        : orderPayload.orderType === 'Delivery'
        ? 'Delivery Rider'
        : 'Takeaway Counter',
    customerName: orderPayload.customerName || 'Walk-in Guest',
    customerPhone: orderPayload.customerPhone || '',
    deliveryAddress: orderPayload.deliveryAddress || '',
    status: 'New', // 'New' -> 'Preparing' -> 'Ready' -> 'Completed'
    paymentStatus: orderPayload.paymentStatus || 'Unpaid',
    paymentMethod: orderPayload.paymentMethod || 'Cash',
    createdAt: Date.now(),
    items: orderPayload.items,
    subtotal: orderPayload.subtotal,
    discount: orderPayload.discount,
    promoCode: orderPayload.promoCode || '',
    tax: orderPayload.tax,
    total: orderPayload.total
  };

  const updatedOrders = [newOrder, ...orders];
  writeStorage(STORAGE_KEYS.ORDERS, updatedOrders);

  // If Dine-In, occupy table
  if (newOrder.orderType === 'Dine-In' && newOrder.tableId) {
    const updatedTables = tables.map((tbl) =>
      tbl.id === newOrder.tableId
        ? { ...tbl, status: 'Occupied', activeOrderId: newOrder.id }
        : tbl
    );
    writeStorage(STORAGE_KEYS.TABLES, updatedTables);
  }

  return newOrder;
}

export async function updateOrderStatus(orderId, nextStatus) {
  await delay(70);
  const orders = readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  const tables = readStorage(STORAGE_KEYS.TABLES, INITIAL_TABLES);

  let targetOrder = null;
  const updatedOrders = orders.map((ord) => {
    if (ord.id === orderId) {
      targetOrder = { ...ord, status: nextStatus };
      return targetOrder;
    }
    return ord;
  });

  writeStorage(STORAGE_KEYS.ORDERS, updatedOrders);

  // When order moves to Ready on Dine-In, mark table Billing Pending if still unpaid
  if (targetOrder && targetOrder.orderType === 'Dine-In' && targetOrder.tableId) {
    if (nextStatus === 'Ready' && targetOrder.paymentStatus !== 'Paid') {
      const updatedTables = tables.map((tbl) =>
        tbl.id === targetOrder.tableId ? { ...tbl, status: 'Billing Pending' } : tbl
      );
      writeStorage(STORAGE_KEYS.TABLES, updatedTables);
    }
  }

  return targetOrder;
}

export async function settlePayment(orderId, paymentMethod = 'Cash') {
  await delay(90);
  const orders = readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  const tables = readStorage(STORAGE_KEYS.TABLES, INITIAL_TABLES);

  let settledOrder = null;
  const updatedOrders = orders.map((ord) => {
    if (ord.id === orderId) {
      settledOrder = {
        ...ord,
        paymentStatus: 'Paid',
        paymentMethod,
        paidAt: Date.now()
      };
      return settledOrder;
    }
    return ord;
  });

  writeStorage(STORAGE_KEYS.ORDERS, updatedOrders);

  // Free the table upon bill settlement
  if (settledOrder && settledOrder.tableId) {
    const updatedTables = tables.map((tbl) =>
      tbl.id === settledOrder.tableId
        ? { ...tbl, status: 'Available', activeOrderId: null }
        : tbl
    );
    writeStorage(STORAGE_KEYS.TABLES, updatedTables);
  }

  return settledOrder;
}

export function validatePromoCode(code, subtotal) {
  const normalized = (code || '').trim().toUpperCase();
  const promo = PROMO_CODES[normalized];
  if (!promo) return { valid: false, discount: 0, label: '' };
  const discount =
    promo.type === 'percent'
      ? Math.round((subtotal * promo.value) / 100)
      : Math.min(subtotal, promo.value);
  return { valid: true, discount, label: promo.label, code: normalized };
}

export function getKdsThreshold() {
  const val = parseInt(localStorage.getItem(STORAGE_KEYS.KDS_THRESHOLD) || '15', 10);
  return Number.isNaN(val) ? 15 : val;
}

export function setKdsThreshold(minutes) {
  localStorage.setItem(STORAGE_KEYS.KDS_THRESHOLD, String(minutes));
  window.dispatchEvent(new Event('arf-pos-sync'));
}

export async function resetDemoData() {
  writeStorage(STORAGE_KEYS.MENU, INITIAL_MENU);
  writeStorage(STORAGE_KEYS.TABLES, INITIAL_TABLES);
  writeStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  localStorage.setItem(STORAGE_KEYS.KDS_THRESHOLD, '15');
}
