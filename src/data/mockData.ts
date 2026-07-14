import { Restaurant, User, DeliveryAgent, Order } from '../types';

export const DEMO_USERS: User[] = [
  {
    id: 'usr_1',
    name: 'Abi',
    email: 'abi@quickbite.com',
    phone: '+91 98765 43210',
    address: 'Flat 402, Sunshine Heights, Koramangala, Bengaluru - 560034',
    role: 'customer'
  },
  {
    id: 'usr_2',
    name: 'Rohit',
    email: 'rohit@quickbite.com',
    phone: '+91 97777 66666',
    address: '45, Residency Road, Ashok Nagar, Bengaluru - 560025',
    role: 'customer'
  },
  {
    id: 'usr_3',
    name: 'Priya',
    email: 'priya@quickbite.com',
    phone: '+91 96666 55555',
    address: '12, MG Road, Trinity Circle, Bengaluru - 560001',
    role: 'customer'
  },
  {
    id: 'usr_4',
    name: 'Rahul',
    email: 'rahul@quickbite.com',
    phone: '+91 95555 44444',
    address: 'Flat 104, Green Meadows, Whitefield, Bengaluru - 560066',
    role: 'customer'
  },
  {
    id: 'usr_5',
    name: 'Kiran',
    email: 'kiran@quickbite.com',
    phone: '+91 94444 33333',
    address: '89, Church Street, Shanthala Nagar, Bengaluru - 560001',
    role: 'customer'
  }
];

export const DEMO_USER = DEMO_USERS[0];

export const ADMIN_USER: User = {
  id: 'usr_admin',
  name: 'Admin Manager',
  email: 'admin@quickbite.com',
  phone: '+91 90000 11111',
  address: 'QuickBite HQ, 100 Feet Road, Indiranagar, Bengaluru - 560038',
  role: 'admin'
};

export const DEMO_PASSWORD = '2006';

export const DELIVERY_AGENTS: DeliveryAgent[] = [
  { id: 'agent_1', name: 'Ramesh Kumar', phone: '+91 91234 56780' },
  { id: 'agent_2', name: 'Suresh Singh', phone: '+91 92345 67890' },
  { id: 'agent_3', name: 'Vikram Gowda', phone: '+91 93456 78901' }
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'rest_1',
    name: 'Burger Haven',
    cuisine: 'Burgers, American, Fast Food',
    rating: 4.5,
    deliveryTime: '20-30 mins',
    address: '80 Feet Road, 4th Block, Koramangala, Bengaluru',
    phone: '+91 80 4123 4567',
    hours: '11:00 AM - 11:00 PM',
    banner: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80',
    menu: [
      {
        id: 'menu_1_1',
        name: 'Classic Crunch Chicken Burger',
        price: 189,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
        description: 'Crispy fried chicken breast, letuce, tomatoes, and home-style mayo in soft toasted brioche buns.',
        isVeg: false,
        category: 'Main Course'
      },
      {
        id: 'menu_1_2',
        name: 'Paneer Lava Delight Burger',
        price: 179,
        image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500&auto=format&fit=crop&q=60',
        description: 'Succulent paneer patty stuffed with gooey cheese, layered with spicy jalapeño sauce and lettuce.',
        isVeg: true,
        category: 'Main Course'
      },
      {
        id: 'menu_1_3',
        name: 'Golden Crispy Fries',
        price: 99,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60',
        description: 'Perfectly salted, thin-cut golden fries. Crispy on the outside, fluffy inside.',
        isVeg: true,
        category: 'Starters'
      },
      {
        id: 'menu_1_4',
        name: 'Choco Lava Decadence Cake',
        price: 129,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60',
        description: 'Warm chocolate cake with a delicious molten liquid chocolate core. Satisfyingly sweet.',
        isVeg: true,
        category: 'Desserts'
      },
      {
        id: 'menu_1_5',
        name: 'Chilled Oreo Milkshake',
        price: 149,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=60',
        description: 'Thick, creamy vanilla ice cream blended with crushed Oreo cookies and chocolate syrup.',
        isVeg: true,
        category: 'Beverages'
      }
    ]
  },
  {
    id: 'rest_2',
    name: 'Pizza Piazza',
    cuisine: 'Italian, Pizza, Pastas',
    rating: 4.7,
    deliveryTime: '25-35 mins',
    address: 'Indiranagar Double Road, Bengaluru',
    phone: '+91 80 4987 6543',
    hours: '11:30 AM - 11:30 PM',
    banner: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
    menu: [
      {
        id: 'menu_2_1',
        name: 'Garden Fresh Supreme Pizza (10")',
        price: 349,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60',
        description: 'Topped with bell peppers, olives, sweet corn, mushrooms, red onions, and loads of premium mozzarella.',
        isVeg: true,
        category: 'Main Course'
      },
      {
        id: 'menu_2_2',
        name: 'Fiery Pepperoni & Chicken Pizza (10")',
        price: 429,
        image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=60',
        description: 'Spicy chicken meatballs, chicken pepperoni, onions, and jalapeños with hot sriracha drizzle.',
        isVeg: false,
        category: 'Main Course'
      },
      {
        id: 'menu_2_3',
        name: 'Stuffed Garlic Breadsticks',
        price: 139,
        image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=500&auto=format&fit=crop&q=60',
        description: 'Freshly baked bread filled with sweet corn, jalapeños, and gooey melted cheese, brushed with garlic butter.',
        isVeg: true,
        category: 'Starters'
      },
      {
        id: 'menu_2_4',
        name: 'Classic Lemon Iced Tea',
        price: 89,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&auto=format&fit=crop&q=60',
        description: 'Refreshing brewed black tea infused with fresh lemon juice and fresh mint leaves.',
        isVeg: true,
        category: 'Beverages'
      }
    ]
  },
  {
    id: 'rest_3',
    name: 'Royal Biryani Durbar',
    cuisine: 'Mughlai, Biryani, Kebabs',
    rating: 4.6,
    deliveryTime: '30-45 mins',
    address: 'Sarjapur Road, Outer Ring Road, Bengaluru',
    phone: '+91 80 4333 2222',
    hours: '12:00 PM - 11:30 PM',
    banner: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    menu: [
      {
        id: 'menu_3_1',
        name: 'Signature Hyderabadi Chicken Biryani',
        price: 299,
        image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&auto=format&fit=crop&q=60',
        description: 'Aromatic basmati rice cooked on dum with marinated chicken, saffron, ghee, and traditional spices. Served with raita.',
        isVeg: false,
        category: 'Main Course'
      },
      {
        id: 'menu_3_2',
        name: 'Dum Paneer Subz Biryani',
        price: 269,
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=60',
        description: 'Fragrant long-grain rice layered with spiced seasonal vegetables and soft cottage cheese cubes.',
        isVeg: true,
        category: 'Main Course'
      },
      {
        id: 'menu_3_3',
        name: 'Tandoori Murgh Tikka (6 Pcs)',
        price: 249,
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&auto=format&fit=crop&q=60',
        description: 'Boneless chicken thighs marinated in yogurt, Kashmiri red chili, and mustard oil, grilled in clay oven.',
        isVeg: false,
        category: 'Starters'
      },
      {
        id: 'menu_3_4',
        name: 'Shahi Tukda Premium',
        price: 119,
        image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&auto=format&fit=crop&q=60',
        description: 'Rich bread pudding dessert topped with thick sweetened rabri, sliced almonds, and pistachios.',
        isVeg: true,
        category: 'Desserts'
      }
    ]
  },
  {
    id: 'rest_4',
    name: 'South Indian Express',
    cuisine: 'South Indian, Vegetarian, Healthy',
    rating: 4.4,
    deliveryTime: '15-25 mins',
    address: 'HSR Layout Sector 3, Bengaluru',
    phone: '+91 80 4555 6666',
    hours: '7:00 AM - 10:00 PM',
    banner: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800&auto=format&fit=crop&q=80',
    menu: [
      {
        id: 'menu_4_1',
        name: 'Ghee Podi Masala Dosa',
        price: 110,
        image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=60',
        description: 'Crispy rice crêpe smeared with signature spicy gunpowder (podi), loaded with potato masala and pure ghee.',
        isVeg: true,
        category: 'Main Course'
      },
      {
        id: 'menu_4_2',
        name: 'Button Ghee Sambar Idli (10 Pcs)',
        price: 85,
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=60',
        description: 'Mini steamed rice cakes fully submerged in aromatic, hot lentil sambar, topped with a dollop of ghee.',
        isVeg: true,
        category: 'Starters'
      },
      {
        id: 'menu_4_3',
        name: 'Crispy Medu Vada (2 Pcs)',
        price: 70,
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=60',
        description: 'Savory fried black gram donuts, crisp on the outside and spongy inside. Served with coconut chutney.',
        isVeg: true,
        category: 'Starters'
      },
      {
        id: 'menu_4_4',
        name: 'Filter Coffee (Adyar Style)',
        price: 50,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60',
        description: 'Authentic South Indian chicory coffee brewed with milk and served foaming in a brass tumbler.',
        isVeg: true,
        category: 'Beverages'
      }
    ]
  },
  {
    id: 'rest_5',
    name: 'Green Wok Chinese',
    cuisine: 'Asian, Chinese, Noodles',
    rating: 4.3,
    deliveryTime: '25-35 mins',
    address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru',
    phone: '+91 80 4777 8888',
    hours: '12:00 PM - 11:00 PM',
    banner: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&auto=format&fit=crop&q=80',
    menu: [
      {
        id: 'menu_5_1',
        name: 'Schezwan Chilli Garlic Noodles',
        price: 219,
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=60',
        description: 'Spicy stir-fried hakka noodles loaded with vegetables, dry red chilies, garlic, and fiery Schezwan paste.',
        isVeg: true,
        category: 'Main Course'
      },
      {
        id: 'menu_5_2',
        name: 'Crispy Veg Spring Rolls',
        price: 149,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60',
        description: 'Crisp wrapper sheets stuffed with sautéed carrots, cabbage, and spring onions. Served with sweet chili dip.',
        isVeg: true,
        category: 'Starters'
      },
      {
        id: 'menu_5_3',
        name: 'Chilli Chicken Wet Gravy',
        price: 249,
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=500&auto=format&fit=crop&q=60',
        description: 'Batter-fried crispy chicken chunks tossed with bell peppers, green chilies, onions, and dark soy sauce.',
        isVeg: false,
        category: 'Main Course'
      },
      {
        id: 'menu_5_4',
        name: 'Darsan with Vanilla Ice Cream',
        price: 129,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60',
        description: 'Crispy honey-glazed fried noodles sprinkled with sesame seeds, accompanied by a scoop of vanilla ice cream.',
        isVeg: true,
        category: 'Desserts'
      }
    ]
  },
  {
    id: 'rest_6',
    name: 'The Sweet Oasis',
    cuisine: 'Desserts, Bakery, Ice Cream',
    rating: 4.8,
    deliveryTime: '15-25 mins',
    address: 'Commercial Street, Tasker Town, Bengaluru',
    phone: '+91 80 4666 7777',
    hours: '10:00 AM - 12:00 AM',
    banner: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80',
    menu: [
      {
        id: 'menu_6_1',
        name: 'Double Chocolate Fudge Brownie',
        price: 110,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60',
        description: 'Rich, dense, and fudgy brownie packed with dark chocolate chips. Best served warm.',
        isVeg: true,
        category: 'Desserts'
      },
      {
        id: 'menu_6_2',
        name: 'Red Velvet Cream Cheese Slice',
        price: 139,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60',
        description: 'Vibrant red cocoa sponge cake layers frosted with rich and tangy cream cheese icing.',
        isVeg: true,
        category: 'Desserts'
      },
      {
        id: 'menu_6_3',
        name: 'Salted Caramel Waffle Cup',
        price: 159,
        image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&auto=format&fit=crop&q=60',
        description: 'Fresh waffle cup filled with premium vanilla bean ice cream, drizzled with buttery salted caramel syrup.',
        isVeg: true,
        category: 'Desserts'
      },
      {
        id: 'menu_6_4',
        name: 'Fresh Mango Pulp Shake',
        price: 129,
        image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop&q=60',
        description: 'Blend of pure Alfonso mango pulp, chilled milk, and a scoop of vanilla ice cream.',
        isVeg: true,
        category: 'Beverages'
      }
    ]
  },
  {
    id: 'rest_7',
    name: 'Pind Punjab',
    cuisine: 'North Indian, Mughlai, Punjabi',
    rating: 4.5,
    deliveryTime: '30-40 mins',
    address: 'Marathahalli Main Road, Bengaluru',
    phone: '+91 80 4999 5555',
    hours: '12:00 PM - 11:30 PM',
    banner: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&auto=format&fit=crop&q=80',
    menu: [
      {
        id: 'menu_7_1',
        name: 'Amritsari Paneer Tikka Masala',
        price: 269,
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=60',
        description: 'Marinated cottage cheese cubes roasted in tandoor, cooked in a rich, buttery, spiced onion-tomato gravy.',
        isVeg: true,
        category: 'Main Course'
      },
      {
        id: 'menu_7_2',
        name: 'Butter Naan (1 Pc)',
        price: 49,
        image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=60',
        description: 'Soft and fluffy leavened flatbread baked in clay oven and topped with fresh butter.',
        isVeg: true,
        category: 'Starters'
      },
      {
        id: 'menu_7_3',
        name: 'Dal Makhani Dhabewali',
        price: 199,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=60',
        description: 'Black lentils slow cooked overnight with spices, butter, and cream to obtain an authentic creamy texture.',
        isVeg: true,
        category: 'Main Course'
      },
      {
        id: 'menu_7_4',
        name: 'Punjabi Sweet Lassi (Clay Pot)',
        price: 79,
        image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=500&auto=format&fit=crop&q=60',
        description: 'Thick, sweet whipped yogurt flavored with cardamom and saffron, topped with milk cream (malai).',
        isVeg: true,
        category: 'Beverages'
      }
    ]
  }
];

export const PAST_ORDERS: Order[] = [
  {
    id: 'ord_101',
    items: [
      {
        item: RESTAURANTS[0].menu[0], // Classic Crunch Chicken Burger
        quantity: 2,
        restaurantId: 'rest_1'
      },
      {
        item: RESTAURANTS[0].menu[2], // Golden Crispy Fries
        quantity: 1,
        restaurantId: 'rest_1'
      }
    ],
    subtotal: 477,
    deliveryFee: 40,
    tax: 23.85,
    total: 540.85,
    status: 'Delivered',
    timestamp: '2026-07-13T19:30:00Z',
    paymentMethod: 'UPI (Paytm)',
    customerName: 'Abi',
    customerPhone: '+91 98765 43210',
    customerAddress: 'Flat 402, Sunshine Heights, Koramangala, Bengaluru - 560034',
    restaurantName: 'Burger Haven',
    restaurantId: 'rest_1',
    deliveryAgent: DELIVERY_AGENTS[0],
    rating: 5,
    review: "Delicious chicken burger! Buns were extremely soft, and the fries arrived hot and crispy. 5 stars!"
  },
  {
    id: 'ord_102',
    items: [
      {
        item: RESTAURANTS[1].menu[0], // Garden Fresh Supreme Pizza
        quantity: 1,
        restaurantId: 'rest_2'
      },
      {
        item: RESTAURANTS[1].menu[2], // Stuffed Garlic Breadsticks
        quantity: 2,
        restaurantId: 'rest_2'
      }
    ],
    subtotal: 627,
    deliveryFee: 0, // Free above 500
    tax: 31.35,
    total: 658.35,
    status: 'Delivered',
    timestamp: '2026-07-12T13:15:00Z',
    paymentMethod: 'Credit Card',
    customerName: 'Abi',
    customerPhone: '+91 98765 43210',
    customerAddress: 'Flat 402, Sunshine Heights, Koramangala, Bengaluru - 560034',
    restaurantName: 'Pizza Piazza',
    restaurantId: 'rest_2',
    deliveryAgent: DELIVERY_AGENTS[1],
    rating: 4,
    review: "Great pizza with lots of cheese. Breadsticks were incredibly tasty, but delivery took 5 minutes longer than expected."
  },
  {
    id: 'ord_103',
    items: [
      {
        item: RESTAURANTS[3].menu[0], // Ghee Podi Masala Dosa
        quantity: 2,
        restaurantId: 'rest_4'
      },
      {
        item: RESTAURANTS[3].menu[3], // Filter Coffee
        quantity: 2,
        restaurantId: 'rest_4'
      }
    ],
    subtotal: 320,
    deliveryFee: 40,
    tax: 16.00,
    total: 376.00,
    status: 'Delivered',
    timestamp: '2026-07-10T09:00:00Z',
    paymentMethod: 'Cash on Delivery',
    customerName: 'Abi',
    customerPhone: '+91 98765 43210',
    customerAddress: 'Flat 402, Sunshine Heights, Koramangala, Bengaluru - 560034',
    restaurantName: 'South Indian Express',
    restaurantId: 'rest_4',
    deliveryAgent: DELIVERY_AGENTS[2],
    rating: 5,
    review: "Best Podi Masala Dosa in town. Filter coffee was hot and perfectly brewed. Excellent packaging!"
  }
];
