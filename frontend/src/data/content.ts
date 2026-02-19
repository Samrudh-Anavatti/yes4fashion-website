export interface Product {
  image: string;
  title: string;
  description: string;
}

export interface ProductCategory {
  name: string;
  color: string;
  items: Product[];
}

export interface ContactItem {
  type: 'phone' | 'email' | 'facebook';
  label: string;
  value: string;
  href?: string;
}

export const navItems = ['About', 'Collections', 'Classes', 'Contact'];

export const aboutText =
  'Welcome to Yes4Fashion! Discover a curated collection of exquisite Indian clothing, blending timeless tradition with contemporary style. We offer authentic ethnic wear for the whole family, from elegant sarees and lehengas to sophisticated sherwanis and charming kids\' outfits. Each piece is carefully selected to bring you the finest quality and craftsmanship.';

// ── Homepage preview items (4 per category) ──

export const womensWear: Product[] = [
  {
    image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhcmVlJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzcxMDA5NjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Elegant Silk Saree',
    description: 'Beautiful handwoven silk saree perfect for special occasions',
  },
  {
    image: 'https://images.unsplash.com/photo-1756483510841-913b86f2ddc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGxlaGVuZ2ElMjBlbGVnYW50fGVufDF8fHx8MTc3MTEyNjU4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Festive Lehenga',
    description: 'Stunning lehenga with intricate embroidery and vibrant colors',
  },
  {
    image: 'https://images.unsplash.com/photo-1759851684030-818f50799ce5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhbHdhciUyMGthbWVlenxlbnwxfHx8fDE3NzExMjY1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Traditional Salwar Kameez',
    description: 'Comfortable and elegant salwar kameez for everyday elegance',
  },
  {
    image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMDg3NzQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Designer Anarkali',
    description: 'Graceful anarkali suit with modern patterns and classic charm',
  },
];

export const mensWear: Product[] = [
  {
    image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Premium Kurta Set',
    description: 'Classic kurta pajama set crafted from fine cotton',
  },
  {
    image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBzaGVyd2FuaSUyMHdlZGRpbmd8ZW58MXx8fHwxNzcxMDA5NjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Wedding Sherwani',
    description: 'Luxurious sherwani with gold detailing for special occasions',
  },
  {
    image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Ethnic Nehru Jacket',
    description: 'Contemporary Nehru jacket perfect for modern festivities',
  },
  {
    image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBldGhuaWMlMjB3ZWFyfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Festive Bandhgala',
    description: 'Sophisticated bandhgala suit blending tradition and elegance',
  },
];

export const kidsWear: Product[] = [
  {
    image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaGlsZCUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMTI2NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Girls Lehenga Choli',
    description: 'Adorable lehenga set for your little princess',
  },
  {
    image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Kids Ethnic Set',
    description: 'Comfortable and colorful ethnic wear for children',
  },
  {
    image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnaXJsJTIwbGVoZW5nYSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Traditional Pattu Pavadai',
    description: 'Beautiful traditional outfit for special celebrations',
  },
  {
    image: 'https://images.unsplash.com/photo-1767775498862-d4740ce574ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBib3klMjBrdXJ0YSUyMGZlc3RpdmV8ZW58MXx8fHwxNzcxMTI2NTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Boys Kurta Pajama',
    description: 'Charming kurta set for your handsome young gentleman',
  },
];

// ── Full collection page data (7 categories x 4 items each) ──

export const womensWearCategories: ProductCategory[] = [
  {
    name: 'Silk Sarees', color: '#8B1A1A', items: [
      { image: 'https://images.unsplash.com/photo-1763017795729-e8560384df27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2FyZWUlMjB0cmFkaXRpb25hbCUyMGVsZWdhbnR8ZW58MXx8fHwxNzcxMjEwNTM4fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Royal Purple Silk Saree', description: 'Luxurious pure silk saree with gold zari work' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhcmVlJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzcxMDA5NjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Emerald Green Silk Saree', description: 'Elegant silk saree perfect for weddings and celebrations' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMDg3NzQzfDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Crimson Red Silk Saree', description: 'Traditional silk saree with intricate border design' },
      { image: 'https://images.unsplash.com/photo-1763017795729-e8560384df27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2FyZWUlMjB0cmFkaXRpb25hbCUyMGVsZWdhbnR8ZW58MXx8fHwxNzcxMjEwNTM4fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Navy Blue Silk Saree', description: 'Premium quality silk with contemporary patterns' },
    ],
  },
  {
    name: 'Cotton Sarees', color: '#A63030', items: [
      { image: 'https://images.unsplash.com/photo-1742800786544-e935375035e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBzYXJlZSUyMGluZGlhbiUyMGNhc3VhbHxlbnwxfHx8fDE3NzEyMTA1Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Handloom Cotton Saree', description: 'Comfortable pure cotton saree for daily wear' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhcmVlJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzcxMDA5NjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Block Print Cotton Saree', description: 'Artistic block printed cotton saree with traditional motifs' },
      { image: 'https://images.unsplash.com/photo-1742800786544-e935375035e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBzYXJlZSUyMGluZGlhbiUyMGNhc3VhbHxlbnwxfHx8fDE3NzEyMTA1Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Organic Cotton Saree', description: 'Eco-friendly organic cotton saree in vibrant colors' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMDg3NzQzfDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Printed Cotton Saree', description: 'Lightweight cotton saree with modern print designs' },
    ],
  },
  {
    name: 'Kanchipuram Sarees', color: '#C62828', items: [
      { image: 'https://images.unsplash.com/photo-1726981448126-c7fc9237cdb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYW5jaGlwdXJhbSUyMHNhcmVlJTIwYnJpZGFsfGVufDF8fHx8MTc3MTIxMDU0MXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Bridal Kanchipuram Saree', description: 'Authentic Kanchipuram silk saree with temple border' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhcmVlJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzcxMDA5NjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Traditional Kanchipuram', description: 'Classic Kanchipuram weave with rich golden border' },
      { image: 'https://images.unsplash.com/photo-1726981448126-c7fc9237cdb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYW5jaGlwdXJhbSUyMHNhcmVlJTIwYnJpZGFsfGVufDF8fHx8MTc3MTIxMDU0MXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Kanchipuram', description: 'Contemporary Kanchipuram saree in trendy colors' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMDg3NzQzfDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Festive Kanchipuram', description: 'Handwoven Kanchipuram silk for special occasions' },
    ],
  },
  {
    name: 'Lehengas', color: '#8B3A3A', items: [
      { image: 'https://images.unsplash.com/photo-1767955694884-d4bf352c23c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMGxlaGVuZ2ElMjB3ZWRkaW5nfGVufDF8fHx8MTc3MTIxMDUzOXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Wedding Lehenga', description: 'Grand designer lehenga with heavy embroidery' },
      { image: 'https://images.unsplash.com/photo-1756483510841-913b86f2ddc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGxlaGVuZ2ElMjBlbGVnYW50fGVufDF8fHx8MTc3MTEyNjU4Mnww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Party Wear Lehenga', description: 'Elegant lehenga perfect for festive celebrations' },
      { image: 'https://images.unsplash.com/photo-1767955694884-d4bf352c23c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMGxlaGVuZ2ElMjB3ZWRkaW5nfGVufDF8fHx8MTc3MTIxMDUzOXcw&ixlib=rb-4.1.0&q=80&w=1080', title: 'Bridal Lehenga Choli', description: 'Stunning bridal lehenga with mirror work and sequins' },
      { image: 'https://images.unsplash.com/photo-1756483510841-913b86f2ddc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGxlaGVuZ2ElMjBlbGVnYW50fGVufDF8fHx8MTc3MTEyNjU4Mnww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Lehenga', description: 'Modern lehenga with contemporary embellishments' },
    ],
  },
  {
    name: 'Salwar Kameez', color: '#9B2828', items: [
      { image: 'https://images.unsplash.com/photo-1759851684030-818f50799ce5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhbHdhciUyMGthbWVlenxlbnwxfHx8fDE3NzExMjY1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Embroidered Salwar Set', description: 'Beautiful embroidered salwar kameez with dupatta' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhcmVlJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzcxMDA5NjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Cotton Salwar Suit', description: 'Comfortable cotton salwar for everyday elegance' },
      { image: 'https://images.unsplash.com/photo-1759851684030-818f50799ce5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhbHdhciUyMGthbWVlenxlbnwxfHx8fDE3NzExMjY1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Silk Salwar Kameez', description: 'Luxurious silk salwar set for special occasions' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMDg3NzQzfDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Printed Salwar Suit', description: 'Stylish printed salwar kameez with modern patterns' },
    ],
  },
  {
    name: 'Anarkali Suits', color: '#7A1A1A', items: [
      { image: 'https://images.unsplash.com/photo-1576065996669-ad573ce02210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFya2FsaSUyMHN1aXQlMjBmZXN0aXZlfGVufDF8fHx8MTc3MTIxMDU0MHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Floor Length Anarkali', description: 'Graceful floor-length anarkali with intricate work' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhcmVlJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzcxMDA5NjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Anarkali Suit', description: 'Contemporary designer anarkali with modern cuts' },
      { image: 'https://images.unsplash.com/photo-1576065996669-ad573ce02210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFya2FsaSUyMHN1aXQlMjBmZXN0aXZlfGVufDF8fHx8MTc3MTIxMDU0MHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Festive Anarkali', description: 'Beautiful anarkali suit perfect for celebrations' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMDg3NzQzfDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Embroidered Anarkali', description: 'Elegant anarkali with delicate embroidery details' },
    ],
  },
  {
    name: 'Churidars', color: '#B84040', items: [
      { image: 'https://images.unsplash.com/photo-1740457301794-efd94cebbccc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyaWRhciUyMGluZGlhbiUyMGV0aG5pY3xlbnwxfHx8fDE3NzEyMTA1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Classic Churidar Set', description: 'Traditional churidar with matching dupatta' },
      { image: 'https://images.unsplash.com/photo-1759851684030-818f50799ce5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNhbHdhciUyMGthbWVlenxlbnwxfHx8fDE3NzExMjY1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Silk Churidar Suit', description: 'Premium silk churidar for special events' },
      { image: 'https://images.unsplash.com/photo-1740457301794-efd94cebbccc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyaWRhciUyMGluZGlhbiUyMGV0aG5pY3xlbnwxfHx8fDE3NzEyMTA1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Printed Churidar', description: 'Stylish printed churidar in vibrant colors' },
      { image: 'https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMDg3NzQzfDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Embroidered Churidar', description: 'Beautiful embroidered churidar suit with intricate details' },
    ],
  },
];

export const mensWearCategories: ProductCategory[] = [
  {
    name: 'Kurta Sets', color: '#8B6914', items: [
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Premium Cotton Kurta Set', description: 'Classic kurta pajama in pure cotton fabric' },
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Silk Kurta Pajama', description: 'Luxurious silk kurta set for special occasions' },
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Printed Kurta Set', description: 'Contemporary printed kurta with modern patterns' },
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Festive Kurta Pajama', description: 'Elegant kurta set perfect for celebrations' },
    ],
  },
  {
    name: 'Sherwanis', color: '#A67C1A', items: [
      { image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBzaGVyd2FuaSUyMHdlZGRpbmd8ZW58MXx8fHwxNzcxMDA5NjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Royal Wedding Sherwani', description: 'Grand sherwani with intricate gold embroidery' },
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Sherwani', description: 'Contemporary sherwani with modern embellishments' },
      { image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBzaGVyd2FuaSUyMHdlZGRpbmd8ZW58MXx8fHwxNzcxMDA5NjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Bridal Sherwani', description: 'Luxurious sherwani perfect for grooms' },
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Classic Sherwani', description: 'Traditional sherwani with elegant detailing' },
    ],
  },
  {
    name: 'Nehru Jackets', color: '#C69020', items: [
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Embroidered Nehru Jacket', description: 'Stylish Nehru jacket with traditional embroidery' },
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Silk Nehru Jacket', description: 'Premium silk Nehru jacket for festive occasions' },
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Contemporary Nehru Jacket', description: 'Modern Nehru jacket with sleek design' },
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Velvet Nehru Jacket', description: 'Luxurious velvet Nehru jacket for special events' },
    ],
  },
  {
    name: 'Bandhgalas', color: '#8B7520', items: [
      { image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBldGhuaWMlMjB3ZWFyfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Royal Bandhgala Suit', description: 'Sophisticated bandhgala with royal elegance' },
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Bandhgala', description: 'Modern bandhgala suit with contemporary cuts' },
      { image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBldGhuaWMlMjB3ZWFyfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Wedding Bandhgala', description: 'Grand bandhgala perfect for weddings' },
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Classic Bandhgala', description: 'Traditional bandhgala with timeless appeal' },
    ],
  },
  {
    name: 'Indo-Western', color: '#9B8226', items: [
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Fusion Kurta Jacket', description: 'Modern indo-western outfit blending cultures' },
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Contemporary Ethnic Suit', description: 'Stylish indo-western suit for modern men' },
      { image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBldGhuaWMlMjB3ZWFyfGVufDF8fHx8MTc3MTEyNjU4NXww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Indo-Western', description: 'Premium designer indo-western ensemble' },
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXcw&ixlib=rb-4.1.0&q=80&w=1080', title: 'Party Wear Fusion', description: 'Trendy fusion wear for party occasions' },
    ],
  },
  {
    name: 'Pathani Suits', color: '#7A5F14', items: [
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Classic Pathani Suit', description: 'Traditional pathani suit in premium cotton' },
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXcw&ixlib=rb-4.1.0&q=80&w=1080', title: 'Embroidered Pathani', description: 'Elegant pathani suit with subtle embroidery' },
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHcw&ixlib=rb-4.1.0&q=80&w=1080', title: 'Festive Pathani Suit', description: 'Stylish pathani suit for celebrations' },
      { image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBldGhuaWMlMjB3ZWFyfGVufDF8fHx8MTc3MTEyNjU4NXcw&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Pathani', description: 'Contemporary pathani with modern styling' },
    ],
  },
  {
    name: 'Wedding Wear', color: '#B89830', items: [
      { image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBzaGVyd2FuaSUyMHdlZGRpbmd8ZW58MXx8fHwxNzcxMDA5NjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: "Groom's Special Sherwani", description: 'Luxurious wedding sherwani for the groom' },
      { image: 'https://images.unsplash.com/photo-1765572144265-8f7a7e1c8b14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTEyNjU4NXcw&ixlib=rb-4.1.0&q=80&w=1080', title: 'Royal Wedding Ensemble', description: 'Grand wedding outfit with royal detailing' },
      { image: 'https://images.unsplash.com/photo-1729347917808-e3e35a462fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBldGhuaWMlMjB3ZWFyfGVufDF8fHx8MTc3MTEyNjU4NXcw&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Wedding Suit', description: 'Premium designer suit for wedding ceremonies' },
      { image: 'https://images.unsplash.com/photo-1768807478287-9e7953cfdca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBrdXJ0YSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4NHcw&ixlib=rb-4.1.0&q=80&w=1080', title: 'Bridal Party Attire', description: 'Elegant outfit for wedding guests and parties' },
    ],
  },
];

export const kidsWearCategories: ProductCategory[] = [
  {
    name: 'Girls Lehengas', color: '#A63030', items: [
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaGlsZCUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMTI2NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Princess Lehenga Choli', description: 'Adorable lehenga set for your little princess' },
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Girls Lehenga', description: 'Elegant designer lehenga for special occasions' },
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnaXJsJTIwbGVoZW5nYSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4Nnww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Festive Lehenga Set', description: 'Colorful festive lehenga for celebrations' },
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Embroidered Lehenga', description: 'Beautiful embroidered lehenga with mirror work' },
    ],
  },
  {
    name: 'Boys Kurtas', color: '#C65050', items: [
      { image: 'https://images.unsplash.com/photo-1767775498862-d4740ce574ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBib3klMjBrdXJ0YSUyMGZlc3RpdmV8ZW58MXx8fHwxNzcxMTI2NTg3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Boys Kurta Pajama Set', description: 'Charming kurta set for your handsome young gentleman' },
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Festive Boys Kurta', description: 'Traditional kurta perfect for festive occasions' },
      { image: 'https://images.unsplash.com/photo-1767775498862-d4740ce574ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBib3klMjBrdXJ0YSUyMGZlc3RpdmV8ZW58MXx8fHwxNzcxMTI2NTg3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Kurta Set', description: 'Stylish designer kurta for young boys' },
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Cotton Kurta Pajama', description: 'Comfortable cotton kurta for daily wear' },
    ],
  },
  {
    name: 'Ethnic Sets', color: '#8B2020', items: [
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Kids Ethnic Ensemble', description: 'Complete ethnic set for boys and girls' },
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaGlsZCUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMTI2NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Traditional Ethnic Set', description: 'Traditional outfit with modern comfort' },
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Designer Ethnic Wear', description: 'Designer ethnic set with contemporary styling' },
      { image: 'https://images.unsplash.com/photo-1767775498862-d4740ce574ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBib3klMjBrdXJ0YSUyMGZlc3RpdmV8ZW58MXx8fHwxNzcxMTI2NTg3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Coordinated Ethnic Set', description: 'Perfectly coordinated ethnic outfit for kids' },
    ],
  },
  {
    name: 'Party Wear', color: '#D64040', items: [
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnaXJsJTIwbGVoZW5nYSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4Nnww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Girls Party Dress', description: 'Glamorous party dress for special celebrations' },
      { image: 'https://images.unsplash.com/photo-1767775498862-d4740ce574ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBib3klMjBrdXJ0YSUyMGZlc3RpdmV8ZW58MXx8fHwxNzcxMTI2NTg3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Boys Party Outfit', description: 'Stylish party wear for young boys' },
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaGlsZCUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMTI2NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Kids Party Collection', description: 'Trendy party wear for modern kids' },
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Festive Party Wear', description: 'Festive attire perfect for birthday parties' },
    ],
  },
  {
    name: 'Traditional Dresses', color: '#9B2828', items: [
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnaXJsJTIwbGVoZW5nYSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4Nnww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Pattu Pavadai', description: 'Traditional South Indian dress for girls' },
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Traditional Dhoti Set', description: 'Classic dhoti kurta for young boys' },
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaGlsZCUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMTI2NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Anarkali for Kids', description: 'Beautiful kids anarkali suit' },
      { image: 'https://images.unsplash.com/photo-1767775498862-d4740ce574ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBib3klMjBrdXJ0YSUyMGZlc3RpdmV8ZW58MXx8fHwxNzcxMTI2NTg3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Sherwani for Boys', description: 'Miniature sherwani for special occasions' },
    ],
  },
  {
    name: 'Festive Collection', color: '#B83838', items: [
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnaXJsJTIwbGVoZW5nYSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTEyNjU4Nnww&ixlib=rb-4.1.0&q=80&w=1080', title: 'Diwali Special Outfit', description: 'Festive wear perfect for Diwali celebrations' },
      { image: 'https://images.unsplash.com/photo-1767775498862-d4740ce574ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBib3klMjBrdXJ0YSUyMGZlc3RpdmV8ZW58MXx8fHwxNzcxMTI2NTg3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Eid Collection', description: 'Special ethnic wear for Eid festivities' },
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Navratri Outfit', description: 'Colorful attire for Navratri celebrations' },
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaGlsZCUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMTI2NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Wedding Season Special', description: 'Elegant outfits for wedding season' },
    ],
  },
  {
    name: 'Casual Ethnic', color: '#7A1515', items: [
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Casual Kurta for Girls', description: 'Comfortable ethnic wear for daily occasions' },
      { image: 'https://images.unsplash.com/photo-1767775498862-d4740ce574ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBib3klMjBrdXJ0YSUyMGZlc3RpdmV8ZW58MXx8fHwxNzcxMTI2NTg3fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Boys Casual Kurta', description: 'Simple and comfortable kurta for everyday wear' },
      { image: 'https://images.unsplash.com/photo-1716655359683-791d415c3f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaGlsZCUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzcxMTI2NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Cotton Ethnic Set', description: 'Breathable cotton ethnic wear for kids' },
      { image: 'https://images.unsplash.com/photo-1764967411658-64b8bdecb0be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBraWRzJTIwZXRobmljJTIwd2VhcnxlbnwxfHx8fDE3NzExMjY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', title: 'Everyday Ethnic Wear', description: 'Stylish yet comfortable ethnic outfits' },
    ],
  },
];

export const storeInfo = {
  image: 'https://images.unsplash.com/photo-1769107805465-bfd41863f1a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHN0b3JlJTIwaW50ZXJpb3IlMjBib3V0aXF1ZXxlbnwxfHx8fDE3NzExMjY1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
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
