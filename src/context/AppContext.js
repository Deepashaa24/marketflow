import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Events State
  const [events, setEvents] = useState([
    {
      id: 1,
      eventName: "Downtown Farmer's Market",
      eventDate: '2025-11-15',
      vendorCount: 9,
      location: 'Main Street Plaza',
      description: 'Weekly farmers market featuring local produce and artisan goods',
      status: 'upcoming',
      maxVendors: 30,
    },
    {
      id: 2,
      eventName: 'Spring Craft Fair',
      eventDate: '2025-11-22',
      vendorCount: 6,
      location: 'Community Center',
      description: 'Handmade crafts and artisan marketplace',
      status: 'upcoming',
      maxVendors: 25,
    },
    {
      id: 3,
      eventName: 'Holiday Makers Market',
      eventDate: '2025-12-10',
      vendorCount: 5,
      location: 'City Hall Square',
      description: 'Holiday shopping event with local vendors',
      status: 'upcoming',
      maxVendors: 40,
    },
    {
      id: 4,
      eventName: 'Summer Music & Food Festival',
      eventDate: '2025-11-28',
      vendorCount: 5,
      location: 'Riverside Park',
      description: 'Annual festival combining live music performances with diverse food vendors',
      status: 'upcoming',
      maxVendors: 50,
    },
    {
      id: 5,
      eventName: 'Tech Startup Expo',
      eventDate: '2025-12-05',
      vendorCount: 4,
      location: 'Convention Center Hall A',
      description: 'Showcase of innovative tech startups and networking event',
      status: 'upcoming',
      maxVendors: 35,
    },
    {
      id: 6,
      eventName: 'Vintage & Antique Fair',
      eventDate: '2025-12-12',
      vendorCount: 4,
      location: 'Historic District Plaza',
      description: 'Curated collection of vintage items, antiques, and collectibles',
      status: 'upcoming',
      maxVendors: 20,
    },
    {
      id: 7,
      eventName: 'Organic Beauty & Wellness Expo',
      eventDate: '2025-12-18',
      vendorCount: 4,
      location: 'Wellness Center',
      description: 'Natural beauty products, wellness services, and holistic health vendors',
      status: 'upcoming',
      maxVendors: 30,
    },
    {
      id: 8,
      eventName: 'Kids & Family Fun Fair',
      eventDate: '2025-12-20',
      vendorCount: 5,
      location: 'Central Park Grounds',
      description: 'Family-friendly event with activities, games, and kid-focused vendors',
      status: 'upcoming',
      maxVendors: 45,
    },
    {
      id: 9,
      eventName: 'New Year Art & Design Market',
      eventDate: '2025-12-28',
      vendorCount: 4,
      location: 'Art District Gallery',
      description: 'Contemporary art, design pieces, and creative goods from local artists',
      status: 'upcoming',
      maxVendors: 25,
    },
    {
      id: 10,
      eventName: 'Pet Lovers Expo',
      eventDate: '2026-01-08',
      vendorCount: 5,
      location: 'Exhibition Hall B',
      description: 'Everything for pet owners - supplies, services, adoption events',
      status: 'upcoming',
      maxVendors: 40,
    },
  ]);

  // Profile State - Load from localStorage or use defaults
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem('eventgrid_profile');
    return savedProfile ? JSON.parse(savedProfile) : {
      name: 'John Doe',
      email: 'john.doe@eventgrid.com',
      phone: '+1 (555) 123-4567',
      organization: 'EventGrid Inc.',
      role: 'Senior Event Organizer',
      avatar: 'JD'
    };
  });

  // Notification Settings State - Load from localStorage or use defaults
  const [notifications, setNotifications] = useState(() => {
    const savedNotifications = localStorage.getItem('eventgrid_notifications');
    return savedNotifications ? JSON.parse(savedNotifications) : {
      emailNewVendor: true,
      emailPayment: true,
      emailEventReminder: false,
      smsNotifications: false
    };
  });

  // Payment Settings State - Load from localStorage or use defaults
  const [paymentSettings, setPaymentSettings] = useState(() => {
    const savedPaymentSettings = localStorage.getItem('eventgrid_payment_settings');
    return savedPaymentSettings ? JSON.parse(savedPaymentSettings) : {
      defaultFee: '150',
      currency: 'USD',
      paymentMethods: ['card', 'bank', 'cash']
    };
  });

  // Vendors State
  const [vendors, setVendors] = useState([
    {
      id: 1,
      eventId: 1,
      name: 'Green Valley Farms',
      email: 'contact@greenvalley.com',
      phone: '555-0101',
      businessType: 'Produce',
      status: 'approved',
      applicationDate: '2025-10-15',
      paymentStatus: 'paid',
      boothNumber: 'A12',
    },
    {
      id: 2,
      eventId: 1,
      name: 'Artisan Breads Co',
      email: 'hello@artisanbreads.com',
      phone: '555-0102',
      businessType: 'Bakery',
      status: 'approved',
      applicationDate: '2025-10-16',
      paymentStatus: 'paid',
      boothNumber: 'B05',
    },
    {
      id: 3,
      eventId: 1,
      name: 'Honey Haven',
      email: 'info@honeyhaven.com',
      phone: '555-0103',
      businessType: 'Honey & Bee Products',
      status: 'pending',
      applicationDate: '2025-10-28',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    {
      id: 4,
      eventId: 2,
      name: 'Handmade Pottery Studio',
      email: 'pottery@studio.com',
      phone: '555-0104',
      businessType: 'Crafts',
      status: 'approved',
      applicationDate: '2025-10-20',
      paymentStatus: 'paid',
      boothNumber: 'C08',
    },
    {
      id: 5,
      eventId: 1,
      name: 'Fresh Juice Bar',
      email: 'info@freshjuice.com',
      phone: '555-0105',
      businessType: 'Beverages',
      status: 'approved',
      applicationDate: '2025-10-17',
      paymentStatus: 'paid',
      boothNumber: 'D03',
    },
    {
      id: 6,
      eventId: 1,
      name: 'Organic Veggies Direct',
      email: 'sales@organicveggies.com',
      phone: '555-0106',
      businessType: 'Produce',
      status: 'pending',
      applicationDate: '2025-10-29',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    {
      id: 7,
      eventId: 2,
      name: 'Knitted Dreams',
      email: 'hello@knitteddreams.com',
      phone: '555-0107',
      businessType: 'Textiles & Crafts',
      status: 'approved',
      applicationDate: '2025-10-21',
      paymentStatus: 'paid',
      boothNumber: 'E12',
    },
    {
      id: 8,
      eventId: 2,
      name: 'Wood & Leather Works',
      email: 'contact@woodleather.com',
      phone: '555-0108',
      businessType: 'Crafts',
      status: 'pending',
      applicationDate: '2025-10-30',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    {
      id: 9,
      eventId: 3,
      name: 'Holiday Candle Co.',
      email: 'info@holidaycandles.com',
      phone: '555-0109',
      businessType: 'Home Decor',
      status: 'approved',
      applicationDate: '2025-10-22',
      paymentStatus: 'paid',
      boothNumber: 'F05',
    },
    {
      id: 10,
      eventId: 3,
      name: 'Festive Ornaments',
      email: 'sales@festiveornaments.com',
      phone: '555-0110',
      businessType: 'Decorations',
      status: 'approved',
      applicationDate: '2025-10-23',
      paymentStatus: 'pending',
      boothNumber: 'G08',
    },
    {
      id: 11,
      eventId: 1,
      name: 'Cheese & More',
      email: 'cheese@cheeseandmore.com',
      phone: '555-0111',
      businessType: 'Dairy Products',
      status: 'approved',
      applicationDate: '2025-10-18',
      paymentStatus: 'paid',
      boothNumber: 'H02',
    },
    {
      id: 12,
      eventId: 2,
      name: 'Jewelry by Jane',
      email: 'jane@jewelrybyjane.com',
      phone: '555-0112',
      businessType: 'Jewelry',
      status: 'pending',
      applicationDate: '2025-10-28',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    {
      id: 13,
      eventId: 3,
      name: 'Gourmet Gift Baskets',
      email: 'gifts@gourmetbaskets.com',
      phone: '555-0113',
      businessType: 'Food & Gifts',
      status: 'approved',
      applicationDate: '2025-10-24',
      paymentStatus: 'paid',
      boothNumber: 'I10',
    },
    {
      id: 14,
      eventId: 1,
      name: 'Farm Fresh Eggs',
      email: 'eggs@farmfresh.com',
      phone: '555-0114',
      businessType: 'Poultry Products',
      status: 'approved',
      applicationDate: '2025-10-19',
      paymentStatus: 'paid',
      boothNumber: 'J04',
    },
    {
      id: 15,
      eventId: 2,
      name: 'Soap & Skincare Natural',
      email: 'natural@soapcare.com',
      phone: '555-0115',
      businessType: 'Beauty & Wellness',
      status: 'approved',
      applicationDate: '2025-10-25',
      paymentStatus: 'pending',
      boothNumber: 'K07',
    },
    {
      id: 16,
      eventId: 3,
      name: 'Toy Workshop',
      email: 'toys@workshop.com',
      phone: '555-0116',
      businessType: 'Toys & Games',
      status: 'pending',
      applicationDate: '2025-10-31',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    {
      id: 17,
      eventId: 1,
      name: 'Spice Market',
      email: 'info@spicemarket.com',
      phone: '555-0117',
      businessType: 'Spices & Herbs',
      status: 'approved',
      applicationDate: '2025-10-20',
      paymentStatus: 'paid',
      boothNumber: 'L09',
    },
    {
      id: 18,
      eventId: 2,
      name: 'Vintage Prints & Art',
      email: 'vintage@prints.com',
      phone: '555-0118',
      businessType: 'Art & Prints',
      status: 'approved',
      applicationDate: '2025-10-26',
      paymentStatus: 'paid',
      boothNumber: 'M11',
    },
    {
      id: 19,
      eventId: 3,
      name: 'Sweet Treats Bakery',
      email: 'sweet@treatsbakery.com',
      phone: '555-0119',
      businessType: 'Bakery & Desserts',
      status: 'approved',
      applicationDate: '2025-10-27',
      paymentStatus: 'paid',
      boothNumber: 'N06',
    },
    {
      id: 20,
      eventId: 1,
      name: 'Coffee Roasters',
      email: 'roast@coffeeroasters.com',
      phone: '555-0120',
      businessType: 'Coffee & Tea',
      status: 'pending',
      applicationDate: '2025-10-30',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    // Event 4: Summer Music & Food Festival
    {
      id: 21,
      eventId: 4,
      name: 'Taco Fiesta',
      email: 'info@tacofiesta.com',
      phone: '555-0121',
      businessType: 'Mexican Food',
      status: 'approved',
      applicationDate: '2025-10-25',
      paymentStatus: 'paid',
      boothNumber: 'A01',
    },
    {
      id: 22,
      eventId: 4,
      name: 'BBQ Masters',
      email: 'bbq@masters.com',
      phone: '555-0122',
      businessType: 'BBQ & Grills',
      status: 'approved',
      applicationDate: '2025-10-26',
      paymentStatus: 'paid',
      boothNumber: 'A02',
    },
    {
      id: 23,
      eventId: 4,
      name: 'Sushi Express',
      email: 'contact@sushiexpress.com',
      phone: '555-0123',
      businessType: 'Japanese Food',
      status: 'approved',
      applicationDate: '2025-10-27',
      paymentStatus: 'pending',
      boothNumber: 'A03',
    },
    {
      id: 24,
      eventId: 4,
      name: 'Craft Beer Garden',
      email: 'beer@craftgarden.com',
      phone: '555-0124',
      businessType: 'Beverages',
      status: 'approved',
      applicationDate: '2025-10-28',
      paymentStatus: 'paid',
      boothNumber: 'B01',
    },
    {
      id: 25,
      eventId: 4,
      name: 'Vegan Delights',
      email: 'vegan@delights.com',
      phone: '555-0125',
      businessType: 'Vegan Food',
      status: 'pending',
      applicationDate: '2025-10-31',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    // Event 5: Tech Startup Expo
    {
      id: 26,
      eventId: 5,
      name: 'AI Innovations Inc',
      email: 'contact@aiinnovations.com',
      phone: '555-0126',
      businessType: 'AI & Machine Learning',
      status: 'approved',
      applicationDate: '2025-10-20',
      paymentStatus: 'paid',
      boothNumber: 'T01',
    },
    {
      id: 27,
      eventId: 5,
      name: 'CloudTech Solutions',
      email: 'info@cloudtech.com',
      phone: '555-0127',
      businessType: 'Cloud Services',
      status: 'approved',
      applicationDate: '2025-10-21',
      paymentStatus: 'paid',
      boothNumber: 'T02',
    },
    {
      id: 28,
      eventId: 5,
      name: 'Mobile App Studio',
      email: 'studio@mobileapps.com',
      phone: '555-0128',
      businessType: 'App Development',
      status: 'pending',
      applicationDate: '2025-10-30',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    {
      id: 29,
      eventId: 5,
      name: 'Blockchain Ventures',
      email: 'hello@blockchainventures.com',
      phone: '555-0129',
      businessType: 'Blockchain & Crypto',
      status: 'approved',
      applicationDate: '2025-10-22',
      paymentStatus: 'paid',
      boothNumber: 'T03',
    },
    // Event 6: Vintage & Antique Fair
    {
      id: 30,
      eventId: 6,
      name: 'Antique Treasures',
      email: 'treasures@antiques.com',
      phone: '555-0130',
      businessType: 'Antiques',
      status: 'approved',
      applicationDate: '2025-10-23',
      paymentStatus: 'paid',
      boothNumber: 'V01',
    },
    {
      id: 31,
      eventId: 6,
      name: 'Vintage Vinyl Records',
      email: 'vinyl@records.com',
      phone: '555-0131',
      businessType: 'Music & Records',
      status: 'approved',
      applicationDate: '2025-10-24',
      paymentStatus: 'pending',
      boothNumber: 'V02',
    },
    {
      id: 32,
      eventId: 6,
      name: 'Classic Collectibles',
      email: 'info@classiccollectibles.com',
      phone: '555-0132',
      businessType: 'Collectibles',
      status: 'approved',
      applicationDate: '2025-10-25',
      paymentStatus: 'paid',
      boothNumber: 'V03',
    },
    {
      id: 33,
      eventId: 6,
      name: 'Retro Fashion Boutique',
      email: 'retro@fashion.com',
      phone: '555-0133',
      businessType: 'Vintage Clothing',
      status: 'pending',
      applicationDate: '2025-10-29',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    // Event 7: Organic Beauty & Wellness Expo
    {
      id: 34,
      eventId: 7,
      name: 'Pure Essence Skincare',
      email: 'pure@essence.com',
      phone: '555-0134',
      businessType: 'Organic Skincare',
      status: 'approved',
      applicationDate: '2025-10-26',
      paymentStatus: 'paid',
      boothNumber: 'W01',
    },
    {
      id: 35,
      eventId: 7,
      name: 'Herbal Wellness Co.',
      email: 'herbal@wellness.com',
      phone: '555-0135',
      businessType: 'Herbal Remedies',
      status: 'approved',
      applicationDate: '2025-10-27',
      paymentStatus: 'paid',
      boothNumber: 'W02',
    },
    {
      id: 36,
      eventId: 7,
      name: 'Aromatherapy Studio',
      email: 'aroma@therapy.com',
      phone: '555-0136',
      businessType: 'Essential Oils',
      status: 'approved',
      applicationDate: '2025-10-28',
      paymentStatus: 'pending',
      boothNumber: 'W03',
    },
    {
      id: 37,
      eventId: 7,
      name: 'Yoga & Meditation Center',
      email: 'yoga@meditation.com',
      phone: '555-0137',
      businessType: 'Wellness Services',
      status: 'pending',
      applicationDate: '2025-10-31',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    // Event 8: Kids & Family Fun Fair
    {
      id: 38,
      eventId: 8,
      name: 'Bounce House Kingdom',
      email: 'bounce@kingdom.com',
      phone: '555-0138',
      businessType: 'Entertainment',
      status: 'approved',
      applicationDate: '2025-10-24',
      paymentStatus: 'paid',
      boothNumber: 'K01',
    },
    {
      id: 39,
      eventId: 8,
      name: 'Face Painting Magic',
      email: 'face@painting.com',
      phone: '555-0139',
      businessType: 'Entertainment',
      status: 'approved',
      applicationDate: '2025-10-25',
      paymentStatus: 'paid',
      boothNumber: 'K02',
    },
    {
      id: 40,
      eventId: 8,
      name: 'Cotton Candy Dreams',
      email: 'cotton@candy.com',
      phone: '555-0140',
      businessType: 'Food & Treats',
      status: 'approved',
      applicationDate: '2025-10-26',
      paymentStatus: 'pending',
      boothNumber: 'K03',
    },
    {
      id: 41,
      eventId: 8,
      name: 'Educational Toys Plus',
      email: 'toys@educational.com',
      phone: '555-0141',
      businessType: 'Toys & Learning',
      status: 'approved',
      applicationDate: '2025-10-27',
      paymentStatus: 'paid',
      boothNumber: 'K04',
    },
    {
      id: 42,
      eventId: 8,
      name: 'Kids Craft Corner',
      email: 'crafts@kids.com',
      phone: '555-0142',
      businessType: 'Crafts & Activities',
      status: 'pending',
      applicationDate: '2025-10-30',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    // Event 9: New Year Art & Design Market
    {
      id: 43,
      eventId: 9,
      name: 'Modern Canvas Gallery',
      email: 'modern@canvas.com',
      phone: '555-0143',
      businessType: 'Contemporary Art',
      status: 'approved',
      applicationDate: '2025-10-28',
      paymentStatus: 'paid',
      boothNumber: 'D01',
    },
    {
      id: 44,
      eventId: 9,
      name: 'Sculpture Studio',
      email: 'sculpture@studio.com',
      phone: '555-0144',
      businessType: 'Sculptures',
      status: 'approved',
      applicationDate: '2025-10-29',
      paymentStatus: 'paid',
      boothNumber: 'D02',
    },
    {
      id: 45,
      eventId: 9,
      name: 'Digital Art Collective',
      email: 'digital@art.com',
      phone: '555-0145',
      businessType: 'Digital Art & NFTs',
      status: 'approved',
      applicationDate: '2025-10-30',
      paymentStatus: 'pending',
      boothNumber: 'D03',
    },
    {
      id: 46,
      eventId: 9,
      name: 'Ceramic Designs',
      email: 'ceramic@designs.com',
      phone: '555-0146',
      businessType: 'Ceramics',
      status: 'pending',
      applicationDate: '2025-10-31',
      paymentStatus: 'pending',
      boothNumber: null,
    },
    // Event 10: Pet Lovers Expo
    {
      id: 47,
      eventId: 10,
      name: 'Premium Pet Foods',
      email: 'premium@petfoods.com',
      phone: '555-0147',
      businessType: 'Pet Food & Nutrition',
      status: 'approved',
      applicationDate: '2025-10-26',
      paymentStatus: 'paid',
      boothNumber: 'P01',
    },
    {
      id: 48,
      eventId: 10,
      name: 'Pet Grooming Studio',
      email: 'grooming@pets.com',
      phone: '555-0148',
      businessType: 'Pet Services',
      status: 'approved',
      applicationDate: '2025-10-27',
      paymentStatus: 'paid',
      boothNumber: 'P02',
    },
    {
      id: 49,
      eventId: 10,
      name: 'Custom Pet Accessories',
      email: 'custom@petaccessories.com',
      phone: '555-0149',
      businessType: 'Pet Accessories',
      status: 'approved',
      applicationDate: '2025-10-28',
      paymentStatus: 'pending',
      boothNumber: 'P03',
    },
    {
      id: 50,
      eventId: 10,
      name: 'Animal Rescue Alliance',
      email: 'rescue@animals.org',
      phone: '555-0150',
      businessType: 'Adoption Services',
      status: 'approved',
      applicationDate: '2025-10-29',
      paymentStatus: 'paid',
      boothNumber: 'P04',
    },
    {
      id: 51,
      eventId: 10,
      name: 'Veterinary Care Plus',
      email: 'vet@careplus.com',
      phone: '555-0151',
      businessType: 'Veterinary Services',
      status: 'pending',
      applicationDate: '2025-10-31',
      paymentStatus: 'pending',
      boothNumber: null,
    },
  ]);

  // Payments State
  const [payments, setPayments] = useState([
    {
      id: 1,
      vendorId: 1,
      eventId: 1,
      vendorName: 'Green Valley Farms',
      eventName: "Downtown Farmer's Market",
      amount: 150,
      paymentDate: '2025-10-16',
      paymentMethod: 'Credit Card',
      status: 'completed',
      transactionId: 'TXN001234',
    },
    {
      id: 2,
      vendorId: 2,
      eventId: 1,
      vendorName: 'Artisan Breads Co',
      eventName: "Downtown Farmer's Market",
      amount: 150,
      paymentDate: '2025-10-17',
      paymentMethod: 'PayPal',
      status: 'completed',
      transactionId: 'TXN001235',
    },
    {
      id: 3,
      vendorId: 3,
      eventId: 1,
      vendorName: 'Honey Haven',
      eventName: "Downtown Farmer's Market",
      amount: 150,
      paymentDate: null,
      paymentMethod: null,
      status: 'pending',
      transactionId: null,
    },
    {
      id: 4,
      vendorId: 4,
      eventId: 2,
      vendorName: 'Handmade Pottery Studio',
      eventName: 'Spring Craft Fair',
      amount: 200,
      paymentDate: '2025-10-21',
      paymentMethod: 'Bank Transfer',
      status: 'completed',
      transactionId: 'TXN001236',
    },
    {
      id: 5,
      vendorId: 5,
      eventId: 1,
      vendorName: 'Fresh Juice Bar',
      eventName: "Downtown Farmer's Market",
      amount: 150,
      paymentDate: '2025-10-18',
      paymentMethod: 'card',
      status: 'completed',
      transactionId: 'TXN001237',
    },
    {
      id: 6,
      vendorId: 7,
      eventId: 2,
      vendorName: 'Knitted Dreams',
      eventName: 'Spring Craft Fair',
      amount: 200,
      paymentDate: '2025-10-22',
      paymentMethod: 'card',
      status: 'completed',
      transactionId: 'TXN001238',
    },
    {
      id: 7,
      vendorId: 9,
      eventId: 3,
      vendorName: 'Holiday Candle Co.',
      eventName: 'Holiday Makers Market',
      amount: 175,
      paymentDate: '2025-10-23',
      paymentMethod: 'bank',
      status: 'completed',
      transactionId: 'TXN001239',
    },
    {
      id: 8,
      vendorId: 11,
      eventId: 1,
      vendorName: 'Cheese & More',
      eventName: "Downtown Farmer's Market",
      amount: 150,
      paymentDate: '2025-10-19',
      paymentMethod: 'card',
      status: 'completed',
      transactionId: 'TXN001240',
    },
    {
      id: 9,
      vendorId: 13,
      eventId: 3,
      vendorName: 'Gourmet Gift Baskets',
      eventName: 'Holiday Makers Market',
      amount: 175,
      paymentDate: '2025-10-25',
      paymentMethod: 'card',
      status: 'completed',
      transactionId: 'TXN001241',
    },
    {
      id: 10,
      vendorId: 14,
      eventId: 1,
      vendorName: 'Farm Fresh Eggs',
      eventName: "Downtown Farmer's Market",
      amount: 150,
      paymentDate: '2025-10-20',
      paymentMethod: 'cash',
      status: 'completed',
      transactionId: 'TXN001242',
    },
    {
      id: 11,
      vendorId: 17,
      eventId: 1,
      vendorName: 'Spice Market',
      eventName: "Downtown Farmer's Market",
      amount: 150,
      paymentDate: '2025-10-21',
      paymentMethod: 'card',
      status: 'completed',
      transactionId: 'TXN001243',
    },
    {
      id: 12,
      vendorId: 18,
      eventId: 2,
      vendorName: 'Vintage Prints & Art',
      eventName: 'Spring Craft Fair',
      amount: 200,
      paymentDate: '2025-10-27',
      paymentMethod: 'bank',
      status: 'completed',
      transactionId: 'TXN001244',
    },
    {
      id: 13,
      vendorId: 19,
      eventId: 3,
      vendorName: 'Sweet Treats Bakery',
      eventName: 'Holiday Makers Market',
      amount: 175,
      paymentDate: '2025-10-28',
      paymentMethod: 'card',
      status: 'completed',
      transactionId: 'TXN001245',
    },
    {
      id: 14,
      vendorId: 10,
      eventId: 3,
      vendorName: 'Festive Ornaments',
      eventName: 'Holiday Makers Market',
      amount: 175,
      paymentDate: null,
      paymentMethod: null,
      status: 'pending',
      transactionId: null,
    },
    {
      id: 15,
      vendorId: 15,
      eventId: 2,
      vendorName: 'Soap & Skincare Natural',
      eventName: 'Spring Craft Fair',
      amount: 200,
      paymentDate: null,
      paymentMethod: null,
      status: 'pending',
      transactionId: null,
    },
  ]);

  // Event Functions
  const addEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: Date.now(),
      status: 'upcoming',
    };
    setEvents([...events, newEvent]);
    return newEvent;
  };

  const updateEvent = (eventId, updates) => {
    setEvents(events.map(event => 
      event.id === eventId ? { ...event, ...updates } : event
    ));
  };

  const deleteEvent = (eventId) => {
    setEvents(events.filter(event => event.id !== eventId));
    // Also remove associated vendors and payments
    setVendors(vendors.filter(vendor => vendor.eventId !== eventId));
    setPayments(payments.filter(payment => payment.eventId !== eventId));
  };

  const getEventById = (eventId) => {
    return events.find(event => event.id === parseInt(eventId));
  };

  // Vendor Functions
  const addVendor = (vendorData) => {
    const newVendor = {
      ...vendorData,
      id: Date.now(),
      applicationDate: new Date().toISOString().split('T')[0],
      status: 'pending',
      paymentStatus: 'pending',
      boothNumber: null,
    };
    setVendors([...vendors, newVendor]);
    
    // Update event vendor count
    const event = events.find(e => e.id === vendorData.eventId);
    if (event) {
      updateEvent(event.id, { vendorCount: event.vendorCount + 1 });
    }
    
    return newVendor;
  };

  const updateVendor = (vendorId, updates) => {
    setVendors(vendors.map(vendor => 
      vendor.id === vendorId ? { ...vendor, ...updates } : vendor
    ));
  };

  const deleteVendor = (vendorId) => {
    const vendor = vendors.find(v => v.id === vendorId);
    if (vendor) {
      setVendors(vendors.filter(v => v.id !== vendorId));
      // Update event vendor count
      const event = events.find(e => e.id === vendor.eventId);
      if (event && event.vendorCount > 0) {
        updateEvent(event.id, { vendorCount: event.vendorCount - 1 });
      }
      // Remove associated payments
      setPayments(payments.filter(payment => payment.vendorId !== vendorId));
    }
  };

  const getVendorsByEvent = (eventId) => {
    return vendors.filter(vendor => vendor.eventId === parseInt(eventId));
  };

  const approveVendor = (vendorId) => {
    updateVendor(vendorId, { status: 'approved' });
  };

  const rejectVendor = (vendorId) => {
    updateVendor(vendorId, { status: 'rejected' });
  };

  // Payment Functions
  const addPayment = (paymentData) => {
    const newPayment = {
      ...paymentData,
      id: Date.now(),
      paymentDate: new Date().toISOString().split('T')[0],
      status: 'completed',
      transactionId: `TXN${Date.now().toString().slice(-6)}`,
    };
    setPayments([...payments, newPayment]);
    
    // Update vendor payment status
    updateVendor(paymentData.vendorId, { paymentStatus: 'paid' });
    
    return newPayment;
  };

  const getPaymentsByEvent = (eventId) => {
    return payments.filter(payment => payment.eventId === parseInt(eventId));
  };

  const getTotalRevenue = () => {
    return payments
      .filter(p => p.status === 'completed')
      .reduce((sum, payment) => sum + payment.amount, 0);
  };

  const getPendingPayments = () => {
    return payments.filter(p => p.status === 'pending');
  };

  // Statistics
  const getStats = () => {
    return {
      totalEvents: events.length,
      upcomingEvents: events.filter(e => e.status === 'upcoming').length,
      totalVendors: vendors.length,
      approvedVendors: vendors.filter(v => v.status === 'approved').length,
      pendingVendors: vendors.filter(v => v.status === 'pending').length,
      totalRevenue: getTotalRevenue(),
      pendingPayments: getPendingPayments().length,
    };
  };

  // Profile Functions
  const updateProfile = (updates) => {
    const updatedProfile = { ...profile, ...updates };
    setProfile(updatedProfile);
    // Save to localStorage for persistence
    localStorage.setItem('eventgrid_profile', JSON.stringify(updatedProfile));
    return true;
  };

  const getProfile = () => {
    return profile;
  };

  // Notification Functions
  const updateNotifications = (updates) => {
    const updatedNotifications = { ...notifications, ...updates };
    setNotifications(updatedNotifications);
    // Save to localStorage for persistence
    localStorage.setItem('eventgrid_notifications', JSON.stringify(updatedNotifications));
    return true;
  };

  const getNotifications = () => {
    return notifications;
  };

  // Payment Settings Functions
  const updatePaymentSettings = (updates) => {
    const updatedSettings = { ...paymentSettings, ...updates };
    setPaymentSettings(updatedSettings);
    // Save to localStorage for persistence
    localStorage.setItem('eventgrid_payment_settings', JSON.stringify(updatedSettings));
    return true;
  };

  const getPaymentSettings = () => {
    return paymentSettings;
  };

  const value = {
    // Events
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    
    // Vendors
    vendors,
    addVendor,
    updateVendor,
    deleteVendor,
    getVendorsByEvent,
    approveVendor,
    rejectVendor,
    
    // Payments
    payments,
    addPayment,
    getPaymentsByEvent,
    getTotalRevenue,
    getPendingPayments,
    
    // Statistics
    getStats,

    // Profile & Settings
    profile,
    updateProfile,
    getProfile,
    notifications,
    updateNotifications,
    getNotifications,
    paymentSettings,
    updatePaymentSettings,
    getPaymentSettings,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
