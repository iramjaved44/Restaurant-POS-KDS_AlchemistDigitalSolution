# ARF Flavors — Smart Restaurant & Café POS + Live Kitchen Display System (KDS)

A responsive, zero-lag frontend web application built with **React, Vite, and Tailwind CSS** featuring an authentic Pakistani restaurant storefront (**ARF Flavors**, F-7 Markaz, Islamabad) and a PIN-authenticated **Staff POS, Live Kitchen Display System (KDS), Visual Table Floor Map, and Manager Operations Portal**.

---

## Live Deployment & Demo Access

- **Live Deployment URL:** `https://arf-flavors-pos-kds.vercel.app` *(Deploy directly on Vercel or Netlify with `npm run build`)*
- **Home Page (`/`):** Customer-facing storefront with **Home**, **Menu**, **About** (F-7 Markaz, Islamabad), **Contact**, and the top-right **Staff Login** button.
- **Staff Login & Role Switcher:** Click **Staff Login** on the navbar to clock in with PIN authentication, or click **Switch Staff** inside the workspace at any time to switch between Cashier, Chef (KDS), and General Manager profiles.

### Demo Staff Login Credentials (PIN Auth)
| Staff Member | Role | Default Terminal | Demo PIN |
| :--- | :--- | :--- | :--- |
| **Ayesha Haseeb** | Cashier & Floor Host | Cashier POS Terminal | `1111` |
| **Chef Abdul Rehman** | Head Line Chef (KDS) | Live Kitchen Display (KDS) | `2222` |
| **Fatima Saqib** | General Manager | Manager Ops & Menu | `3333` |

*(Inside the Staff Portal, users can switch seamlessly between Cashier POS, Table Floor Map, Kitchen KDS, and Manager Ops from the top role switcher, or click Switch Staff to log in as a different team member.)*

---

## Core Features

1. **Home Page & Staff Login Entry**
   - Authentic Pakistani culinary showcase (Copper Chicken Karahi, Peshawari Mutton Karahi, Charcoal BBQ, Sindhi Dum Biryani, Burgers, Pizzas, Drinks, Desserts, and Family Deals).
   - Top navigation bar with **Home**, **Menu**, **About**, **Contact**, and **Staff Login**.
2. **Role-Based Staff PIN Login & Role Switcher**
   - Split-panel touchscreen PIN pad login supporting **Cashier**, **Kitchen Staff (KDS)**, and **Restaurant Manager** roles, plus instant **Switch Staff** support.
3. **Interactive POS Order Terminal**
   - Real-time category filtering (`Karahi & BBQ`, `Biryani & Rice`, `Burgers`, `Pizzas`, `Drinks`, `Desserts`, `Deals`) and instant search.
   - **Item Customization Modal**: Variant/portion selector (Regular/Large/Half/Full), optional add-ons, and custom kitchen notes (`"No onions"`, `"Extra spicy"`).
   - **Order Type & Table Selector**: Toggle between **Dine-In** (interactive visual table picker), **Takeaway**, and **Delivery**.
   - **Calculation Engine**: Dynamic cart quantities, promo code validation (`ARF10`, `ISLAMABAD15`, `FLAT300`), 15% GST calculation, and live grand totals.
4. **Live Kitchen Display System (KDS) Board**
   - 3-column Kanban board: **New Orders → Preparing → Ready for Pickup**.
   - Live running elapsed timer (`MM:SS mins`) on every ticket with configurable preparation threshold alerts (default `15 mins`, highlighting overdue tickets in amber/red).
   - Moving a ticket to **Ready** immediately updates table status to `Billing Pending` across POS and Table views.
5. **Visual Table Floor Map & Printable Thermal Receipt**
   - Live capacity and status grid (`Available`, `Occupied`, `Billing Pending`). Clicking an occupied table loads its active order; settling payment frees the table.
   - Print-ready 80mm thermal customer invoice (`@media print`).
6. **Manager Operations & Menu Management**
   - Daily gross sales, order count, average ticket size, and active menu summary cards.
   - Add new dishes, edit existing items/prices, and toggle real-time stock availability.

---

## Folder Structure

```text
Restaurant-POS-KDS-Frontend_AlchemistDigitalSolution/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css                        # Tailwind imports + @media print thermal receipt rules
    ├── App.jsx                          # State & route orchestration (Home -> StaffLogin -> StaffPortal)
    ├── services/
    │   ├── mockData.js                  # Pakistani menu seed, Islamabad tables, sample KDS orders
    │   └── apiService.js                # Async REST-ready service layer backed by localStorage
    └── components/
        ├── CustomerHome.jsx             # Home, Menu, About (Islamabad), Contact & Staff Login button
        ├── StaffLogin.jsx               # Touchscreen PIN login & staff profile selector
        ├── StaffPortal.jsx              # Operational workspace, role view switcher & Switch Staff
        ├── PosTerminal.jsx              # POS ordering, customization modal, cart & promo engine
        ├── KdsBoard.jsx                 # 3-column live kitchen board with elapsed timers & alerts
        ├── TableFloorMap.jsx            # Visual floor map & bill settlement panel
        ├── ManagerDashboard.jsx         # Sales KPI cards & menu CRUD / stock availability
        └── ThermalReceiptModal.jsx      # 80mm print-ready customer invoice
```

---

## Backend Integration & API Contract (`src/services/apiService.js`)

All data mutations are isolated inside `src/services/apiService.js` using async functions ready to be swapped with `fetch` / `axios` REST calls:

| Service Function | Target REST Endpoint | Expected JSON Payload / Response |
| :--- | :--- | :--- |
| `getMenu()` | `GET /api/menu` | `Array<{ id, name, category, price, available, prepTime, variants[], addons[] }>` |
| `saveMenuItem(item)` | `POST /api/menu` or `PUT /api/menu/:id` | `{ name, category, price, prepTime, image, description, available }` |
| `toggleMenuItemAvailability(id)` | `PATCH /api/menu/:id/availability` | `{ id, available: boolean }` |
| `getTables()` | `GET /api/tables` | `Array<{ id, name, zone, capacity, status, activeOrderId }>` |
| `getOrders()` | `GET /api/orders` | `Array<Order>` |
| `createOrder(payload)` | `POST /api/orders` | `{ orderType, tableId, customerName, items[], subtotal, discount, tax, total }` |
| `updateOrderStatus(id, status)` | `PATCH /api/orders/:id/status` | `{ status: "New" \| "Preparing" \| "Ready" \| "Completed" }` |
| `settlePayment(id, method)` | `POST /api/orders/:id/settle` | `{ paymentMethod: "Cash" \| "Card" \| "Easypaisa / Raast" }` |

---

## Local Setup

```bash
npm install
npm run dev
```
