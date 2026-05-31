import { User, Product, Order, Notification, WholesalerProfile, AdminPermissions } from '../types';

// Congolese & French Names lists for generating realistic datasets
const FIRST_NAMES_MALE = [
  'Dieudonné', 'Moïse', 'Fally', 'Trésor', 'Gédéon', 'Gloire', 'Christian', 'Serge', 
  'Joël', 'Patient', 'Blaise', 'Michel', 'Olivier', 'Aris', 'Justin', 'Samuel', 
  'Emmanuel', 'Isaac', 'Félix', 'Alphonse', 'Célestin', 'Augustin', 'Mathieu'
];

const FIRST_NAMES_FEMALE = [
  'Chimène', 'Nadège', 'Gracia', 'Divine', 'Dorcas', 'Sephora', 'Rachel', 'Naomi', 
  'Sarah', 'Eliane', 'Rebecca', 'Orphée', 'Miriam', 'Syntyche', 'Clara', 'Florence',
  'Esther', 'Plamedi', 'Prisca', 'Eunice', 'Ketsia', 'Aline', 'Véronique'
];

const SURNAMES = [
  'Kabila', 'Tshisekedi', 'Lumumba', 'Katumbi', 'Bemba', 'Mutombo', 'Mwamba', 
  'Kabasele', 'Ilunga', 'Kalonji', 'Ngoy', 'Mukendi', 'Kasongo', 'Tshimanga', 
  'Kapinga', 'Mbuyi', 'Kanyinda', 'Bakambu', 'Mbemba', 'Wissa', 'Kakuta', 'Mwanza'
];

const PRODUCT_TEMPLATES: Record<string, { names: string[]; basePrice: number; image: string }> = {
  'Saucisse de boeuf': {
    names: ['Saucisses de bœuf de Goma', 'Saucisses pimentées Kamundele', 'Saucisses cocktail de bœuf', 'Merguez de bœuf premium'],
    basePrice: 16,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'
  },
  'Charcuterie': {
    names: ['Jambon de bœuf fumé', 'Salami de bœuf artisanal', 'Pâté de campagne premium', 'Assortiment charcuterie Kinshasa'],
    basePrice: 24,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80'
  },
  'Agneau': {
    names: ['Épaule d\'agneau d\'alpage', 'Gigot d\'agneau pour fête', 'Côtelettes d\'agneau tendres', 'Colis de collier d\'agneau'],
    basePrice: 29,
    image: 'https://depressed-crimson-pq4glafw.edgeone.app/images.jpg'
  },
  'Brochette': {
    names: ['Brochettes de bœuf d\'Ituri', 'Brochettes de poulet mariné', 'Brochettes de chèvre Kamundele', 'Brochettes mixtes de fête'],
    basePrice: 15,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80'
  },
  'Boeuf': {
    names: ['Steak de bœuf d\'Ituri', 'Filet de bœuf tendre', 'Côte de bœuf de ferme', 'Viande hachée 100% pur bœuf', 'Tripes de bœuf nettoyées', 'Paleron de bœuf de Goma'],
    basePrice: 22,
    image: 'https://depressed-crimson-pq4glafw.edgeone.app/images.jpg'
  },
  'Porc': {
    names: ['Côtes de porc charnues', 'Filet mignon de porc fermier', 'Saucisses de porc artisanales', 'Lard de porc fumé', 'Sauté de porc de ferme'],
    basePrice: 18,
    image: 'https://marxist-beige-uvxl6dmn.edgeone.app/38398-0w470h470_Pork_Chops_Pork_From_Aveyron.jpg'
  },
  'Offal': {
    names: ['Tripes de bœuf nettoyées', 'Foie de porc frais', 'Rognons de bœuf de quality', 'Langue de bœuf tendre', 'Cœurs de poulet de gros'],
    basePrice: 11,
    image: 'https://images.unsplash.com/photo-1588168333986-5078647a52e8?auto=format&fit=crop&w=600&q=80'
  },
  'Poulet': {
    names: ['Poulet entier de brousse', 'Cuisses de poulet de ponte', 'Ailes de poulet marinées', 'Gésiers de poulet frais', 'Poulet rôti Mashamba'],
    basePrice: 12,
    image: 'https://decent-black-v1nz38em.edgeone.app/Fresh_poulet_entier01.jpg'
  },
  'Poisson': {
    names: ['Capitaine du Fleuve Congo', 'Tilapia de l\'Est', 'Chinchard de haute mer (Mpiodi)', 'Poisson salé Premium', 'Maboké de rivière', 'Mikeke séché du lac Kivu', 'Ndakala séché doré de Kalemie'],
    basePrice: 15,
    image: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&w=600&q=80'
  },
  'Mais': {
    names: ['Semoule de Maïs Extra fine (Foufou 5kg)', 'Farine de maïs blanc Mashamba 10kg', 'Grains de maïs séchés en vrac (Sac de 25kg)', 'Maïs doux local en épis x5'],
    basePrice: 8,
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80'
  },
  'Soja': {
    names: ['Graines de Soja bio (Sac de 10kg)', 'Farine de soja riche en protéines', 'Huile de soja purifiée 1L', 'Lait de soja local pasteurisé'],
    basePrice: 10,
    image: 'https://shallow-red-fjgvzsh0.edgeone.app/480758549_657681570118750_8385787729173201124_n.jpg'
  },
  'Volaille': {
    names: ['Dinde fermière entière', 'Pilons de dinde surgelés', 'Escalope de dinde premium', 'Colis de dinde découpée'],
    basePrice: 20,
    image: 'https://decent-black-v1nz38em.edgeone.app/Fresh_poulet_entier01.jpg'
  },
  'Epices': {
    names: ['Pili Pili rouge séché moulu', 'Poivre sauvage de Penja noir', 'Muscade indigène moulue', 'Poudre de gingembre bio (Tangawisi)', 'Curcuma pur de l\'Oubangui'],
    basePrice: 4,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80'
  }
};

const DEPARTMENTS = ['Kinshasa', 'Lubumbashi', 'Goma', 'Bukavu', 'Matadi', 'Kisangani', 'Mbandaka', 'Kananga', 'Mbuji-Mayi'];

function generateRandomPhone(): string {
  const providers = ['81', '82', '84', '85', '89', '97', '99'];
  const provider = providers[Math.floor(Math.random() * providers.length)];
  const body = Array.from({ length: 7 }, () => Math.floor(Math.random() * 10)).join('');
  return `+243${provider}${body}`;
}

export function initializeSaaSData() {
  const cached = localStorage.getItem('mashamba_initialized_v11');
  if (cached) {
    return;
  }

  // --- 1. GENERATE USERS (100 total) ---
  const users: User[] = [];

  // Exact logins requested by the user:
  // demo@vendor.com
  // abrahamlumbuku@gmial.com (Admin & Super Admin)

  users.push({
    id: 'user-client-demo',
    name: 'Blaise Mutombo (Client Démo)',
    email: 'demo@client.com',
    phone: '+243812345678',
    password: 'demoPass123',
    accountType: 'client',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  });

  users.push({
    id: 'user-vendor-demo',
    name: 'Chimène Tshisekedi (Grossiste Viande)',
    email: 'demo@vendor.com',
    phone: '+243825556677',
    password: 'demoPass123',
    accountType: 'vendor',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  });

  users.push({
    id: 'user-admin-demo',
    name: 'Abraham Lumbuku (Admin)',
    email: 'abrahamlumbuku@gmial.com',
    phone: '+243859998877',
    password: 'solodivinda',
    accountType: 'admin',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
  });

  users.push({
    id: 'user-superadmin-demo',
    name: 'Abraham Lumbuku (Super Admin)',
    email: 'abrahamlumbuku@gmial.com',
    phone: '+243891001100',
    password: 'solodivinda',
    accountType: 'superadmin',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80'
  });

  // Generate remaining clients (45)
  for (let i = 1; i <= 45; i++) {
    const isMale = Math.random() > 0.5;
    const firstName = isMale 
      ? FIRST_NAMES_MALE[Math.floor(Math.random() * FIRST_NAMES_MALE.length)]
      : FIRST_NAMES_FEMALE[Math.floor(Math.random() * FIRST_NAMES_FEMALE.length)];
    const surname = SURNAMES[Math.floor(Math.random() * SURNAMES.length)];
    const fullName = `${firstName} ${surname}`;
    users.push({
      id: `user-client-${i}`,
      name: fullName,
      email: `${firstName.toLowerCase()}.${surname.toLowerCase()}${i}@safi.cd`,
      phone: generateRandomPhone(),
      accountType: 'client',
      status: Math.random() > 0.05 ? 'active' : 'suspended',
      avatar: `https://images.unsplash.com/photo-${1500000000000 + i * 1000}?auto=format&fit=crop&w=150&q=80`
    });
  }

  // Generate remaining wholesalers/vendors (49 vendors)
  // Types: Grossiste viande, Grossiste poisson, Grossiste volaille, Grossiste produits agricoles
  const vendorTypes: ('viande' | 'poisson' | 'volaille' | 'produits agricoles')[] = ['viande', 'poisson', 'volaille', 'produits agricoles'];
  const wholesalersProfiles: WholesalerProfile[] = [];

  // Push profile for our demo vendor first
  wholesalersProfiles.push({
    userId: 'user-vendor-demo',
    companyName: 'Mashamba Viandes & Charcuterie SAS',
    type: 'viande',
    revenue: 145200,
    rating: 4.8
  });

  for (let i = 1; i <= 49; i++) {
    const isMale = Math.random() > 0.5;
    const firstName = isMale ? FIRST_NAMES_MALE[Math.floor(Math.random() * FIRST_NAMES_MALE.length)] : FIRST_NAMES_FEMALE[Math.floor(Math.random() * FIRST_NAMES_FEMALE.length)];
    const surname = SURNAMES[Math.floor(Math.random() * SURNAMES.length)];
    const fullName = `${firstName} ${surname}`;
    const vendorType = vendorTypes[Math.floor(Math.random() * vendorTypes.length)];
    
    const vId = `user-vendor-${i}`;
    users.push({
      id: vId,
      name: fullName,
      email: `contact@${surname.toLowerCase()}agro${i}.cd`,
      phone: generateRandomPhone(),
      accountType: 'vendor',
      status: Math.random() > 0.07 ? 'active' : 'suspended',
      avatar: `https://images.unsplash.com/photo-${1530000000000 + i * 1500}?auto=format&fit=crop&w=150&q=80`
    });

    const companyNames = {
      'viande': `Élevage Pro-Viande du ${DEPARTMENTS[i % DEPARTMENTS.length]}`,
      'poisson': `Pêcheries Coopératives de ${DEPARTMENTS[(i+1) % DEPARTMENTS.length]}`,
      'volaille': `Ferme Avicole Elanga & Fils`,
      'produits agricoles': `Agro-Mashamba Coopérative ${DEPARTMENTS[(i+2) % DEPARTMENTS.length]}`
    };

    wholesalersProfiles.push({
      userId: vId,
      companyName: companyNames[vendorType],
      type: vendorType,
      revenue: Math.floor(Math.random() * 80000) + 12000,
      rating: Number((4.0 + Math.random() * 1.0).toFixed(1))
    });
  }

  // Remaining admins (2 more admins to round up dashboard numbers and demonstrate actions)
  users.push({
    id: 'user-admin-1',
    name: 'Rachel Kapinga (Modérateur)',
    email: 'rachel@mashamba.cd',
    phone: generateRandomPhone(),
    accountType: 'admin',
    status: 'active',
  });
  users.push({
    id: 'user-admin-2',
    name: 'Samuel Ngoy (Rapports)',
    email: 'samuel@mashamba.cd',
    phone: generateRandomPhone(),
    accountType: 'admin',
    status: 'active',
  });

  // --- 2. GENERATE PRODUCTS (500 total) ---
  const products: Product[] = [];
  const categories = Object.keys(PRODUCT_TEMPLATES);
  const coreVendors = users.filter(u => u.accountType === 'vendor' && u.status === 'active');

  for (let i = 1; i <= 500; i++) {
    const category = categories[i % categories.length];
    const template = PRODUCT_TEMPLATES[category];
    
    // Choose a name from the list and append a distinguishing lot/packaging
    const baseName = template.names[Math.floor(Math.random() * template.names.length)];
    const packageOptions = ['(Carton de 10 kg)', '(Sac de 25 kg)', '(Lot de Ggros 50 kg)', '(Colis Restaurant 15 kg)', 'Standard Premium', '(Caisse de Gros)'];
    const pack = packageOptions[i % packageOptions.length];
    const name = `${baseName} ${pack}`;
    
    // Distribute among active vendors
    const vendor = coreVendors[i % coreVendors.length];
    const basePrice = template.basePrice;
    
    // Slightly randomize prices (within ±30% margin) and keep decimals premium (e.g., .99 or flat)
    const variance = (Math.random() * 0.6 - 0.3) * basePrice;
    const finalPrice = Math.max(2, Math.round((basePrice + variance) * 10) / 10);
    
    const scaleDescriptions = [
      `Produit de qualité supérieure élevé, pêché ou récolté localement en République Démocratique du Congo. Rigoureusement contrôlé pour les hôteliers, supermarchés, restaurants, cantines minières et acheteurs en fardes de gros.`,
      `Idéal pour l'approvisionnement en gros des collectivités, complexes miniers et restaurants. Traçabilité complète du champ à l'assiette avec contrôle sanitaire Chakula Safi approuvé.`,
      `Mashamba vous garantit fraîcheur supérieure et prix ultra-compétitifs pour achats groupés. Convient aux grossistes, distributeurs et marchés locaux.`
    ];
    const description = `${name}. ${scaleDescriptions[i % scaleDescriptions.length]}`;

    products.push({
      id: `product-${i}`,
      name,
      price: finalPrice,
      category,
      image: template.image,
      description,
      vendorId: vendor.id,
      vendorName: wholesalersProfiles.find(p => p.userId === vendor.id)?.companyName || vendor.name,
      status: i < 480 ? 'approved' : (i < 495 ? 'pending' : 'rejected'),
      stock: Math.floor(Math.random() * 800) + 120,
      salesCount: Math.floor(Math.random() * 200) + 5
    });
  }

  // --- 3. GENERATE ORDERS (300 total) ---
  const orders: Order[] = [];
  const clients = users.filter(u => u.accountType === 'client' && u.status === 'active');
  const approvedProducts = products.filter(p => p.status === 'approved');

  const orderStatuses: ('En cours' | 'Livré' | 'Annulé')[] = ['Livré', 'Livré', 'Livré', 'En cours', 'En cours', 'Annulé'];

  for (let i = 1; i <= 300; i++) {
    const client = clients[i % clients.length];
    
    // Pick 1 to 4 random approved products
    const itemCount = Math.floor(Math.random() * 3) + 1;
    const itemsList = [];
    let totalAmount = 0;
    
    // Keep it from the same vendor to simulate single merchant shipments (clean marketplace)
    const randomProduct = approvedProducts[Math.floor(Math.random() * approvedProducts.length)];
    const vendorObj = users.find(u => u.id === randomProduct.vendorId);
    const vendorName = wholesalersProfiles.find(p => p.userId === randomProduct.vendorId)?.companyName || randomProduct.vendorName;

    // Filter products from this specific vendor to populate items list
    const merchantProducts = approvedProducts.filter(p => p.vendorId === randomProduct.vendorId);

    for (let c = 0; c < itemCount; c++) {
      const p = merchantProducts[c % merchantProducts.length] || randomProduct;
      const quantity = Math.floor(Math.random() * 15) + 3; // Wholesale quantities (3 to 17 items)
      
      itemsList.push({
        productId: p.id,
        name: p.name,
        price: p.price,
        quantity
      });
      totalAmount += p.price * quantity;
    }

    // Format historical dates over last 6 months to feed charts
    const today = new Date();
    const daysAgo = Math.floor(Math.random() * 180);
    const orderDate = new Date(today.getTime() - daysAgo * 24 * 60 * 60 * 1000).toISOString();

    orders.push({
      id: `order-100${i}`,
      userId: client.id,
      userName: client.name,
      vendorId: randomProduct.vendorId,
      vendorName: vendorName,
      items: itemsList,
      totalAmount: Math.round(totalAmount * 100) / 100,
      status: orderStatuses[i % orderStatuses.length],
      createdAt: orderDate
    });
  }

  // --- 4. GENERATE NOTIFICATIONS (50 total) ---
  const notifications: Notification[] = [];
  const notificationTitles = [
    'Nouvelle commande reçue', 
    'Alerte de rupture de stock', 
    'Tirage de la tombola éclair', 
    'Compte grossiste approuvé', 
    'Rapport mensuel prêt', 
    'Validation de produit requise'
  ];
  const notificationMessages = [
    'Une commande de gros a été passée par un complexe minier.',
    'Le stock de Tilapia frais du lac Kivu est inférieur au minimum requis de 50 kg.',
    'Un client de Kinshasa vient de remporter un bon d\'achat de 50$ !',
    'Félicitations, votre profil de grossiste a été vérifié et activé par l\'administrateur.',
    'Le rapport des ventes de mai 2026 est maintenant disponible dans votre espace.',
    'Le lot #490 de Viande de Brousse fumée requiert l\'approbation de la modération.'
  ];
  const types: ('info' | 'success' | 'warning' | 'error')[] = ['info', 'warning', 'success', 'success', 'info', 'warning'];

  for (let i = 1; i <= 50; i++) {
    const today = new Date();
    const minsAgo = Math.floor(Math.random() * 4800);
    const date = new Date(today.getTime() - minsAgo * 60 * 1000).toISOString();
    
    notifications.push({
      id: `notification-${i}`,
      title: notificationTitles[i % notificationTitles.length],
      message: notificationMessages[i % notificationMessages.length],
      type: types[i % types.length],
      createdAt: date,
      read: i > 10,
    });
  }

  // Default Superadmin Permissions for Admins Customization
  const defaultPermissions: AdminPermissions = {
    manageUsers: true,
    manageProducts: true,
    manageOrders: true,
    manageReports: true,
    managePayments: true,
    manageVendors: true
  };

  // Save to client local storage lists
  localStorage.setItem('mashamba_users', JSON.stringify(users));
  localStorage.setItem('mashamba_wholesalers', JSON.stringify(wholesalersProfiles));
  localStorage.setItem('mashamba_products', JSON.stringify(products));
  localStorage.setItem('mashamba_orders', JSON.stringify(orders));
  localStorage.setItem('mashamba_notifications', JSON.stringify(notifications));
  localStorage.setItem('mashamba_permissions', JSON.stringify(defaultPermissions));
  localStorage.setItem('mashamba_initialized_v11', 'true');
}

// Get helper methods to read/write state
export function getStoredData<T>(key: string, defaultValue: T): T {
  initializeSaaSData();
  const raw = localStorage.getItem(key);
  if (!raw) return defaultValue;
  try {
    return JSON.parse(raw) as T;
  } catch (e) {
    return defaultValue;
  }
}

export function writeStoredData<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}
