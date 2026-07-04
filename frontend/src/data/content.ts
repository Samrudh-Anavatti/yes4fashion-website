export interface Product {
  image: string;
  title: string;
  description: string;
}

export interface ProductCategory {
  name: string;
  color: string;
  gradient?: string;
  items: Product[];
}

export interface ContactItem {
  type: 'phone' | 'email' | 'facebook';
  label: string;
  value: string;
  href?: string;
}

export const navItems = ['About', 'Deals', 'Collections', 'Classes', 'Contact'];

export interface Deal {
  image: string;
  title: string;
}

// Add your deal poster images to /public/images/deals/ and list them here
export const deals: Deal[] = [
  { image: '/images/deals/deal-1.jpg', title: '' },
  { image: '/images/deals/deal-2.jpg', title: '' },
  { image: '/images/deals/deal-3.jpg', title: '' },
  { image: '/images/deals/deal-4.jpg', title: '' },
  { image: '/images/deals/deal-5.jpg', title: '' },
  { image: '/images/deals/deal-6.jpg', title: '' },
];

export const aboutText =
  'Welcome to Yes4Fashion! Discover a curated collection of exquisite Indian clothing, blending timeless tradition with contemporary style. We offer authentic ethnic wear for the whole family, from elegant sarees and lehengas to sophisticated sherwanis and charming kids\' outfits. Each piece is carefully selected to bring you the finest quality and craftsmanship.';

// ── Homepage featured preview (one from each category) ──

export const featuredProducts: Product[] = [
  { image: '/images/products/women/sari/pink-sari.jpg', title: 'Women\'s Saree', description: 'Elegant traditional saree for special occasions' },
  { image: '/images/products/women/blouse/mixed-blouse.jpg', title: 'Women\'s Blouse', description: 'Beautiful blouse with intricate detailing' },
  { image: '/images/products/women/sets/blue-top.jpg', title: 'Women\'s Sets', description: 'Gorgeous sets for a stylish look' },
  { image: '/images/products/kids/pink-set.jpeg', title: 'Kids\' Wear', description: 'Vibrant outfit perfect for the little ones' },
];

// ── Our Collection page (5 categories) ──

export const ourCollectionCategories: ProductCategory[] = [
  {
    name: "Women's Saree",
    color: '#8B1A1A',
    gradient: 'bg-gradient-to-r from-rose-100 via-red-50 to-amber-50',
    items: [
      { image: '/images/products/women/sari/black & pink sari.jpeg', title: 'Black & Pink Saree', description: 'Elegant two-tone saree for a striking look' },
      { image: '/images/products/women/sari/dark puple sari.jpeg', title: 'Dark Purple Saree', description: 'Rich dark purple saree for special occasions' },
      { image: '/images/products/women/sari/green-sari.jpg', title: 'Green Saree', description: 'Vibrant green saree perfect for celebrations' },
      { image: '/images/products/women/sari/orange sari.jpeg', title: 'Orange Saree', description: 'Warm orange saree with beautiful detailing' },
      { image: '/images/products/women/sari/pink-sari.jpg', title: 'Pink Saree', description: 'Elegant pink saree for special occasions' },
      { image: '/images/products/women/sari/purple & white sari.jpeg', title: 'Purple & White Saree', description: 'Graceful purple and white saree combination' },
      { image: '/images/products/women/sari/red-sari.jpg', title: 'Red Saree', description: 'Classic red saree for weddings and festivities' },
      { image: '/images/products/women/sari/white-sari.jpg', title: 'White Saree', description: 'Classic white saree with graceful draping' },
    ],
  },
  {
    name: "Women's Blouse",
    color: '#9B2060',
    gradient: 'bg-gradient-to-r from-pink-100 via-rose-50 to-fuchsia-50',
    items: [
      { image: '/images/products/women/blouse/gold-blouse.jpg', title: 'Gold Blouse', description: 'Luxurious gold blouse with fine embroidery' },
      { image: '/images/products/women/blouse/mixed-blouse.jpg', title: 'Mixed Print Blouse', description: 'Colourful blouse with a vibrant mixed print' },
      { image: '/images/products/women/blouse/green-blouse.jpg', title: 'Green Blouse', description: 'Versatile green blouse for any occasion' },
      { image: '/images/products/women/blouse/red-blouse.jpg', title: 'Red Blouse', description: 'Bold red blouse for a striking look' },
    ],
  },
  {
    name: "Women's Sets",
    color: '#6B3A9B',
    gradient: 'bg-gradient-to-r from-purple-100 via-violet-50 to-pink-50',
    items: [
      { image: '/images/products/women/sets/blue-top.jpg', title: 'Blue Top Set', description: 'Chic blue top set for a modern look' },
      { image: '/images/products/women/sets/flower-top.jpg', title: 'Floral Top Set', description: 'Beautiful floral print set for festive occasions' },
      { image: '/images/products/women/sets/red-top.jpg', title: 'Red Top Set', description: 'Vibrant red set with elegant styling' },
      { image: '/images/products/women/sets/tunic-set.jpg', title: 'Tunic Set', description: 'Comfortable and stylish tunic set' },
    ],
  },
  {
    name: "Men's",
    color: '#8B6914',
    gradient: 'bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-50',
    items: [
      { image: '/images/products/men/designer-kurtha.jpeg', title: 'Designer Kurtha', description: 'Stylish designer kurtha for a modern look' },
      { image: '/images/products/men/kurtha-vest.jpeg', title: 'Kurtha Vest Set', description: 'Classic kurtha with matching vest' },
      { image: '/images/products/men/pink-kurtha.jpeg', title: 'Pink Kurtha', description: 'Elegant pink kurtha for festive occasions' },
      { image: '/images/products/men/puple-kurtha.jpeg', title: 'Purple Kurtha', description: 'Rich purple kurtha with fine detailing' },
    ],
  },
  {
    name: "Kids'",
    color: '#A63030',
    gradient: 'bg-gradient-to-r from-red-100 via-pink-50 to-yellow-50',
    items: [
      { image: '/images/products/kids/light-blue-set.jpeg', title: 'Light Blue Set', description: 'Sweet light blue outfit for little ones' },
      { image: '/images/products/kids/maroon-set.jpeg', title: 'Maroon Set', description: 'Charming maroon set for festive celebrations' },
      { image: '/images/products/kids/orange-set.jpeg', title: 'Orange Set', description: 'Vibrant orange outfit perfect for celebrations' },
      { image: '/images/products/kids/pink-set.jpeg', title: 'Pink Set', description: 'Adorable pink set for your little one' },
    ],
  },
];

export const masterclasses = [
  { image: '/images/stiching-images/baby-items.jpeg', title: 'Baby Items' },
  { image: '/images/stiching-images/blouse-crop-top.jpeg', title: 'Blouse & Crop Top' },
  { image: '/images/stiching-images/cotton-bags.jpeg', title: 'Cotton Bags' },
  { image: '/images/stiching-images/fall-and-picco.jpeg', title: 'Fall & Picco' },
  { image: '/images/stiching-images/saree-blouse.jpeg', title: 'Saree Blouse' },
  { image: '/images/stiching-images/saree-petticot.jpeg', title: 'Saree Petticoat' },
  { image: '/images/stiching-images/soft-toy-making.jpeg', title: 'Soft Toy Making' },
];

export const storeInfo = {
  image: '/images/streetview.jpg',
  description: 'Visit my store to explore the full collection in person. I\'m available to help you find the perfect outfit for any occasion.',
  address: ['Please reach out to me on 0422341024', 'I will share my address and we can organise a time to visit'],
  hours: ['Monday - Saturday: 10:00 AM - 8:00 PM', 'Sunday: 11:00 AM - 6:00 PM'],
};

export const contactItems: ContactItem[] = [
  {
    type: 'phone',
    label: 'Phone / WhatsApp',
    value: '+61 422 341 024',
    href: 'tel:+61422341024',
  },
  {
    type: 'email',
    label: 'Email',
    value: 'yes4fashion1@gmail.com',
    href: 'mailto:yes4fashion1@gmail.com',
  },
  {
    type: 'facebook',
    label: 'Facebook',
    value: '@yes4fashion',
    href: 'https://www.facebook.com/yes4fashion',
  },
];
