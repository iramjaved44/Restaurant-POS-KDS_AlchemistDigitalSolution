export const INITIAL_MENU = [
  // Karahi & Handi (Signature Pakistani)
  {
    id: 'item-101',
    name: 'Special Copper Chicken Karahi',
    category: 'Karahi & BBQ',
    price: 1850,
    description: 'Traditional wok-cooked chicken simmered with fresh tomatoes, green chilies, julienned ginger, and crushed coriander.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 18,
    variants: [
      { name: 'Half (500g)', priceDelta: 0 },
      { name: 'Full (1kg)', priceDelta: 1550 }
    ],
    addons: [
      { name: 'Extra Desi Ghee Tadka', price: 250 },
      { name: 'Extra Green Chilies & Ginger', price: 80 },
      { name: 'Roghni Naan (2 pcs)', price: 160 }
    ]
  },
  {
    id: 'item-102',
    name: 'Peshawari Namkeen Mutton Karahi',
    category: 'Karahi & BBQ',
    price: 2650,
    description: 'Tender mutton chops slow-cooked in authentic Peshawari style with black pepper, tomatoes, and fresh herbs.',
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 22,
    variants: [
      { name: 'Half (500g)', priceDelta: 0 },
      { name: 'Full (1kg)', priceDelta: 2350 }
    ],
    addons: [
      { name: 'Kandahari Naan', price: 140 },
      { name: 'Mint Raita', price: 120 }
    ]
  },
  {
    id: 'item-103',
    name: 'Charcoal Malai Boti & Seekh Platter',
    category: 'Karahi & BBQ',
    price: 1690,
    description: 'Live charcoal-grilled creamy chicken malai boti paired with juicy beef seekh kebabs and tamarind chutney.',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 15,
    variants: [
      { name: 'Regular (8 pcs)', priceDelta: 0 },
      { name: 'Large (16 pcs)', priceDelta: 1300 }
    ],
    addons: [
      { name: 'Extra Imli & Mint Chutney', price: 100 },
      { name: 'Garlic Naan', price: 110 }
    ]
  },

  // Biryani & Rice
  {
    id: 'item-104',
    name: 'Royal Sindhi Chicken Dum Biryani',
    category: 'Biryani & Rice',
    price: 780,
    description: 'Fragrant aged basmati rice layered with spiced chicken, caramelized onions, saffron milk, and dried plums.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 10,
    variants: [
      { name: 'Single Plate', priceDelta: 0 },
      { name: 'Double Feast Box', priceDelta: 650 }
    ],
    addons: [
      { name: 'Extra Chicken Piece', price: 240 },
      { name: 'Zeera Raita & Kachumber', price: 120 },
      { name: 'Shami Kebab (1 pc)', price: 130 }
    ]
  },
  {
    id: 'item-105',
    name: 'Kabuli Afghani Pulao',
    category: 'Biryani & Rice',
    price: 1150,
    description: 'Aromatic slow-steamed rice topped with glazed carrots, sweet raisins, roasted almonds, and tender lamb shank.',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 12,
    variants: [
      { name: 'Regular', priceDelta: 0 },
      { name: 'Large', priceDelta: 750 }
    ],
    addons: [
      { name: 'Extra Nuts & Raisins', price: 180 },
      { name: 'Fresh Salad Bowl', price: 110 }
    ]
  },

  // Burgers (Required Category)
  {
    id: 'item-201',
    name: 'Zinger Crunch Chapli Burger',
    category: 'Burgers',
    price: 690,
    description: 'Crispy spiced chicken fillet fused with authentic Peshawari chapli spices, cheddar slice, and smoky garlic mayo.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 12,
    variants: [
      { name: 'Regular', priceDelta: 0 },
      { name: 'Double Patty Large', priceDelta: 290 }
    ],
    addons: [
      { name: 'Extra Cheese Slice', price: 90 },
      { name: 'Smoky Chipotle Sauce', price: 70 },
      { name: 'Masala Fries Upgrade', price: 180 }
    ]
  },
  {
    id: 'item-202',
    name: 'Smoky Beef Smash Burger',
    category: 'Burgers',
    price: 850,
    description: 'Chargrilled prime beef patty, caramelized onions, jalapenos, melted cheddar, and signature house sauce.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 14,
    variants: [
      { name: 'Regular (Single)', priceDelta: 0 },
      { name: 'Large (Double)', priceDelta: 350 }
    ],
    addons: [
      { name: 'Extra Cheese', price: 90 },
      { name: 'Beef Pepperoni', price: 160 }
    ]
  },

  // Pizzas (Required Category)
  {
    id: 'item-301',
    name: 'Lahori Chicken Tikka Pizza',
    category: 'Pizzas',
    price: 1350,
    description: 'Hand-tossed crust loaded with smoky chicken tikka chunks, onions, bell peppers, olives, and mozzarella.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 16,
    variants: [
      { name: 'Regular (10")', priceDelta: 0 },
      { name: 'Large (13")', priceDelta: 550 }
    ],
    addons: [
      { name: 'Extra Mozzarella Cheese', price: 220 },
      { name: 'Stuffed Cheese Crust', price: 300 },
      { name: 'Garlic Dip Sauce', price: 80 }
    ]
  },
  {
    id: 'item-302',
    name: 'Behari Kebab Malai Pizza',
    category: 'Pizzas',
    price: 1490,
    description: 'Creamy malai base topped with marinated Behari beef strips, green chilies, red onions, and rich cheese blend.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 17,
    variants: [
      { name: 'Regular (10")', priceDelta: 0 },
      { name: 'Large (13")', priceDelta: 600 }
    ],
    addons: [
      { name: 'Extra Cheese', price: 220 },
      { name: 'Jalapeno Topping', price: 90 }
    ]
  },

  // Drinks (Required Category)
  {
    id: 'item-401',
    name: 'Peshawari Mint Margarita',
    category: 'Drinks',
    price: 320,
    description: 'Refreshing crushed ice blend of fresh garden mint leaves, zesty lime juice, and black salt.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 4,
    variants: [
      { name: 'Regular Glass', priceDelta: 0 },
      { name: 'Large Pitcher', priceDelta: 480 }
    ],
    addons: [
      { name: 'Extra Lime & Mint', price: 40 }
    ]
  },
  {
    id: 'item-402',
    name: 'Multani Mango Lassi',
    category: 'Drinks',
    price: 380,
    description: 'Thick chilled yogurt churned with sweet Chaunsa mango pulp and topped with crushed pistachios.',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 5,
    variants: [
      { name: 'Regular', priceDelta: 0 },
      { name: 'Large', priceDelta: 150 }
    ],
    addons: [
      { name: 'Extra Pistachio & Almond', price: 80 }
    ]
  },
  {
    id: 'item-403',
    name: 'Karak Cardamom Doodh Patti',
    category: 'Drinks',
    price: 220,
    description: 'Slow-brewed strong Pakistani tea simmered with full-cream milk and crushed green cardamom pods.',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 6,
    variants: [
      { name: 'Regular Cup', priceDelta: 0 },
      { name: 'Large Matka', priceDelta: 100 }
    ],
    addons: [
      { name: 'Sugar Free', price: 0 }
    ]
  },

  // Desserts (Required Category)
  {
    id: 'item-501',
    name: 'Shahi Tukray with Rabri',
    category: 'Desserts',
    price: 490,
    description: 'Golden ghee-toasted brioche soaked in saffron cardamom syrup, crowned with thick creamy rabri and silver leaf.',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 6,
    variants: [
      { name: 'Regular Bowl', priceDelta: 0 },
      { name: 'Family Platter', priceDelta: 650 }
    ],
    addons: [
      { name: 'Extra Rabri Scoop', price: 150 },
      { name: 'Roasted Almonds', price: 90 }
    ]
  },
  {
    id: 'item-502',
    name: 'Hot Gulab Jamun (3 pcs)',
    category: 'Desserts',
    price: 360,
    description: 'Warm khoya dumplings steeped in rose-water and cardamom syrup, garnished with chopped pistachios.',
    image: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 5,
    variants: [
      { name: 'Regular (3 pcs)', priceDelta: 0 },
      { name: 'Large (6 pcs)', priceDelta: 320 }
    ],
    addons: [
      { name: 'Vanilla Ice Cream Scoop', price: 140 }
    ]
  },

  // Deals (Required Category)
  {
    id: 'item-601',
    name: 'Islamabad Family Dastarkhwan Deal',
    category: 'Deals',
    price: 3890,
    description: 'Full Copper Chicken Karahi + 6 Seekh Kebabs + 4 Roghni Naan + Mint Raita + 1.5L Drink.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 20,
    variants: [
      { name: 'Serves 4-5 Persons', priceDelta: 0 },
      { name: 'Jumbo (Serves 7-8)', priceDelta: 2200 }
    ],
    addons: [
      { name: 'Add 2 Extra Roghni Naan', price: 160 },
      { name: 'Add Shahi Tukray Bowl', price: 420 }
    ]
  },
  {
    id: 'item-602',
    name: 'Executive Lunch Combo',
    category: 'Deals',
    price: 990,
    description: 'Single Chicken Dum Biryani + 1 Chicken Seekh Kebab + Mint Raita + Chilled Mint Margarita.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    available: true,
    prepTime: 10,
    variants: [
      { name: 'Regular Combo', priceDelta: 0 },
      { name: 'Large Biryani Upgrade', priceDelta: 250 }
    ],
    addons: [
      { name: 'Extra Shami Kebab', price: 130 }
    ]
  }
];

export const INITIAL_TABLES = [
  { id: 'T-01', name: 'Table 01', zone: 'Main Hall', capacity: 2, status: 'Available', activeOrderId: null },
  { id: 'T-02', name: 'Table 02', zone: 'Main Hall', capacity: 4, status: 'Occupied', activeOrderId: 'ORD-1041' },
  { id: 'T-03', name: 'Table 03', zone: 'Main Hall', capacity: 4, status: 'Available', activeOrderId: null },
  { id: 'T-04', name: 'Table 04', zone: 'Main Hall', capacity: 6, status: 'Billing Pending', activeOrderId: 'ORD-1040' },
  { id: 'T-05', name: 'Table 05', zone: 'Margalla Terrace', capacity: 4, status: 'Occupied', activeOrderId: 'ORD-1042' },
  { id: 'T-06', name: 'Table 06', zone: 'Margalla Terrace', capacity: 2, status: 'Available', activeOrderId: null },
  { id: 'T-07', name: 'Table 07', zone: 'Family Lounge', capacity: 8, status: 'Available', activeOrderId: null },
  { id: 'T-08', name: 'Table 08', zone: 'Family Lounge', capacity: 6, status: 'Available', activeOrderId: null },
];

const now = Date.now();

export const INITIAL_ORDERS = [
  {
    id: 'ORD-1040',
    orderNumber: 'ORD-1040',
    orderType: 'Dine-In',
    tableId: 'T-04',
    tableName: 'Table 04',
    customerName: 'Usman Tariq',
    status: 'Ready',
    paymentStatus: 'Unpaid',
    paymentMethod: 'Card',
    createdAt: now - 19 * 60 * 1000, // 19 mins ago (demonstrates overdue threshold alert if still active, or ready)
    items: [
      {
        uid: 'u-1',
        itemId: 'item-101',
        name: 'Special Copper Chicken Karahi',
        variant: 'Full (1kg)',
        addons: ['Roghni Naan (2 pcs)'],
        notes: 'Medium spice, extra ginger garnish',
        qty: 1,
        unitPrice: 3560
      },
      {
        uid: 'u-2',
        itemId: 'item-401',
        name: 'Peshawari Mint Margarita',
        variant: 'Regular Glass',
        addons: [],
        notes: '',
        qty: 3,
        unitPrice: 320
      }
    ],
    subtotal: 4520,
    discount: 0,
    promoCode: '',
    tax: 678,
    total: 5198
  },
  {
    id: 'ORD-1041',
    orderNumber: 'ORD-1041',
    orderType: 'Dine-In',
    tableId: 'T-02',
    tableName: 'Table 02',
    customerName: 'Zainab Malik',
    status: 'Preparing',
    paymentStatus: 'Unpaid',
    paymentMethod: 'Cash',
    createdAt: now - 11 * 60 * 1000, // 11 mins ago
    items: [
      {
        uid: 'u-3',
        itemId: 'item-104',
        name: 'Royal Sindhi Chicken Dum Biryani',
        variant: 'Double Feast Box',
        addons: ['Zeera Raita & Kachumber'],
        notes: 'Extra spicy masala',
        qty: 1,
        unitPrice: 1550
      },
      {
        uid: 'u-4',
        itemId: 'item-103',
        name: 'Charcoal Malai Boti & Seekh Platter',
        variant: 'Regular (8 pcs)',
        addons: [],
        notes: 'Less charred',
        qty: 1,
        unitPrice: 1690
      }
    ],
    subtotal: 3240,
    discount: 0,
    promoCode: '',
    tax: 486,
    total: 3726
  },
  {
    id: 'ORD-1042',
    orderNumber: 'ORD-1042',
    orderType: 'Dine-In',
    tableId: 'T-05',
    tableName: 'Table 05',
    customerName: 'Bilal Ahmed',
    status: 'New',
    paymentStatus: 'Unpaid',
    paymentMethod: 'Cash',
    createdAt: now - 3 * 60 * 1000, // 3 mins ago
    items: [
      {
        uid: 'u-5',
        itemId: 'item-201',
        name: 'Zinger Crunch Chapli Burger',
        variant: 'Regular',
        addons: ['Extra Cheese Slice', 'Masala Fries Upgrade'],
        notes: 'No onions please',
        qty: 2,
        unitPrice: 960
      },
      {
        uid: 'u-6',
        itemId: 'item-402',
        name: 'Multani Mango Lassi',
        variant: 'Regular',
        addons: [],
        notes: '',
        qty: 2,
        unitPrice: 380
      }
    ],
    subtotal: 2680,
    discount: 0,
    promoCode: '',
    tax: 402,
    total: 3082
  },
  {
    id: 'ORD-1043',
    orderNumber: 'ORD-1043',
    orderType: 'Takeaway',
    tableId: null,
    tableName: 'Takeaway Counter',
    customerName: 'Hamza Sheikh',
    status: 'New',
    paymentStatus: 'Paid',
    paymentMethod: 'Easypaisa / Raast',
    createdAt: now - 16 * 60 * 1000, // 16 mins ago (highlights >15m threshold in red)
    items: [
      {
        uid: 'u-7',
        itemId: 'item-301',
        name: 'Lahori Chicken Tikka Pizza',
        variant: 'Large (13")',
        addons: ['Extra Mozzarella Cheese'],
        notes: 'Cut into 10 slices',
        qty: 1,
        unitPrice: 2120
      }
    ],
    subtotal: 2120,
    discount: 212,
    promoCode: 'ARF10',
    tax: 286,
    total: 2194
  }
];

export const STAFF_PROFILES = [
  {
    id: 'staff-1',
    name: 'Ayesha Haseeb',
    initials: 'AH',
    role: 'Cashier & Floor Host',
    defaultView: 'cashier',
    pin: '1111',
    shift: 'Morning Shift • Counter 01',
    avatarBg: 'bg-amber-500 text-black'
  },
  {
    id: 'staff-2',
    name: 'Chef Abdul Rehman',
    initials: 'AR',
    role: 'Head Line Chef (KDS)',
    defaultView: 'kds',
    pin: '2222',
    shift: 'Kitchen Line • Station 01',
    avatarBg: 'bg-emerald-500 text-black'
  },
  {
    id: 'staff-3',
    name: 'Fatima Saqib',
    initials: 'FS',
    role: 'General Manager',
    defaultView: 'manager',
    pin: '3333',
    shift: 'All Access • Floor & Ops',
    avatarBg: 'bg-rose-500 text-white'
  }
];

export const PROMO_CODES = {
  ARF10: { type: 'percent', value: 10, label: '10% Welcome Discount' },
  ISLAMABAD15: { type: 'percent', value: 15, label: '15% F-7 Special' },
  FLAT300: { type: 'flat', value: 300, label: 'PKR 300 Flat Off' }
};
