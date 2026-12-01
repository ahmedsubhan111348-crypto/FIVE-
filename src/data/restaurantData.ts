import { FaqItem, MenuItem, SpecialOffer, Testimonial } from '../types/restaurant';

export const HERO_SPREAD_IMAGE = '/src/assets/images/hero_five_fast_food_1796128675778.jpg';
export const HERO_ANTIGRAVITY_BURGER = '/src/assets/images/hero_antigravity_burger_1796129378908.jpg';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '4-kabab-parathas',
    name: '4 Kabab Parathas',
    price: 999,
    category: 'Parathas & Wraps',
    description:
      'Four flaky golden pan-seared parathas wrapped around smoky spiced seekh kababs, crisp red onions, and fresh house mint chutney.',
    serves: 'Sharing Pack · 4 Rolls',
    image: '/src/assets/images/menu_kabab_parathas_1796128676881.jpg',
  },
  {
    id: 'zinger-paratha-combo',
    name: 'Zinger Paratha + Fries + Drink',
    price: 550,
    category: 'Parathas & Wraps',
    description:
      'Shatteringly crisp spiced chicken zinger fillet folded inside a buttery layered paratha with creamy garlic-chili glaze, golden fries, and a chilled drink.',
    serves: 'Complete Meal · 1 Person',
    image: '/src/assets/images/menu_zinger_paratha_combo_1796129376020.jpg',
  },
  {
    id: '4-chapli-burgers',
    name: '4 Chapli Burgers',
    price: 999,
    category: 'Burgers',
    description:
      'Four handcrafted spiced chapli patties seared crisp on the griddle, topped with melted cheddar, vine tomatoes, and toasted sesame brioche buns.',
    serves: 'Group Box · 4 Burgers',
    image: '/src/assets/images/menu_chapli_burgers_1796128677634.jpg',
  },
  {
    id: 'zinger-burger-combo',
    name: 'Zinger Burger + Fries + Drink',
    price: 500,
    category: 'Burgers',
    badge: 'BEST SELLER',
    description:
      'Our iconic golden-crunch buttermilk fried chicken fillet, melted cheddar, crisp iceberg lettuce, and smoky house sauce with seasoned fries and a cold drink.',
    serves: 'Signature Combo · 1 Person',
    image: '/src/assets/images/menu_zinger_burger_combo_1796128678192.jpg',
  },
  {
    id: 'fillet-burger-combo',
    name: 'Fillet Burger + Fries + Drink',
    price: 550,
    category: 'Burgers',
    description:
      'Tender whole-muscle chicken breast fillet coated in a light spiced herb crust, layered with signature sauce and crisp greens alongside fries and a drink.',
    serves: 'Complete Meal · 1 Person',
    image: '/src/assets/images/menu_fillet_burger_combo_1796129377845.jpg',
  },
  {
    id: 'five-special-burger-combo',
    name: 'Five Special Burger + Fries + Drink',
    price: 600,
    category: 'Burgers',
    badge: 'OUR SPECIAL',
    description:
      'The house masterpiece: stacked crispy chicken & seared patty, double aged cheddar, caramelized onions, jalapeños, and fiery signature glaze with fries and a drink.',
    serves: 'Chef Signature · 1 Person',
    image: '/src/assets/images/menu_five_special_combo_1796128677998.jpg',
  },
  {
    id: '2-loaded-fries',
    name: '2 Loaded Fries',
    price: 999,
    category: 'Loaded Fries',
    badge: 'BEST SELLER',
    description:
      'Two generous trays of double-cooked golden fries drenched in warm cheddar velvet, smoky spiced chicken chunks, jalapeños, crispy shallots, and chipotle drizzle.',
    serves: 'Twin Feast · 2 Trays',
    image: '/src/assets/images/menu_loaded_fries_1796128678785.jpg',
  },
  {
    id: '2-zinger-wraps',
    name: '2 Zinger Wraps',
    price: 999,
    category: 'Parathas & Wraps',
    description:
      'Two warm tortilla wraps packed with crunchy golden zinger strips, crisp slaw, and fire-roasted garlic mayo grilled to a clean golden seal.',
    serves: 'Duo Pack · 2 Wraps',
    image: '/src/assets/images/menu_two_zinger_wraps_1796129377767.jpg',
  },
  {
    id: '3-fillet-burgers',
    name: '3 Fillet Burgers',
    price: 1199,
    category: 'Burgers',
    description:
      'Three signature crispy-herb chicken fillet burgers dressed with melted cheese, crisp lettuce, and creamy house pepper mayo for family or squad nights.',
    serves: 'Triple Pack · 3 Burgers',
    image: '/src/assets/images/menu_three_fillet_burgers_1796129378656.jpg',
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-zinger-combo',
    label: 'BEST SELLER COMBO',
    title: 'ZINGER BURGER + FRIES + DRINK',
    subtitle: 'Full crunch combo served hot with seasoned fries and a chilled beverage.',
    linkedMenuItemId: 'zinger-burger-combo',
    displayPrice: 500,
    image: '/src/assets/images/menu_zinger_burger_combo_1796128678192.jpg',
    accentTone: 'fire',
  },
  {
    id: 'offer-five-special',
    label: 'OUR SPECIAL',
    title: 'FIVE SPECIAL BURGER + FRIES + DRINK',
    subtitle: 'Double-layered house flagship with signature fiery glaze, fries, and drink.',
    linkedMenuItemId: 'five-special-burger-combo',
    displayPrice: 600,
    image: '/src/assets/images/menu_five_special_combo_1796128677998.jpg',
    accentTone: 'gold',
  },
  {
    id: 'offer-loaded-fries',
    label: 'TWIN SHARE FAVORITE',
    title: '2 LOADED FRIES',
    subtitle: 'Two full trays stacked with melted cheddar, crispy chicken, and smoky sauce.',
    linkedMenuItemId: '2-loaded-fries',
    displayPrice: 999,
    image: '/src/assets/images/menu_loaded_fries_1796128678785.jpg',
    accentTone: 'ember',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Hand-Breaded Per Ticket',
    description: 'Every Zinger and Fillet patty is dredged and fried fresh on demand so the signature shatter-crunch holds from kitchen to table.',
  },
  {
    number: '02',
    title: 'Flaky Griddle Craft',
    description: 'Golden layered parathas pressed to order around char-grilled seekh kababs, smoky spices, and crisp garden greens.',
  },
  {
    number: '03',
    title: 'Small-Batch House Glazes',
    description: 'Fiery chipotle, roasted garlic mayo, and fresh mint chutney blended daily using whole spices and aged cheddar sauces.',
  },
  {
    number: '04',
    title: 'Frictionless WhatsApp Dispatch',
    description: 'Zero middleman fees or delays. Your itemized order lands straight at our counter for immediate fire-up.',
  },
];

export const RESTAURANT_HIGHLIGHTS = [
  { metric: '9', label: 'Signature Combos & Packs' },
  { metric: '100%', label: 'Freshly Fried to Order' },
  { metric: 'Rs. 500', label: 'Full Zinger Combo Meal' },
  { metric: '2 AM', label: 'Late-Night Kitchen Service' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    customerName: 'Hamza Tariq',
    context: 'Late-Night Regular · City Center',
    orderedItem: 'Zinger Burger + Fries + Drink',
    quote:
      'Used to settle for soggy delivery burgers elsewhere. Five Fast Food sends the Zinger out piping hot with actual crunch and balanced heat every single time.',
  },
  {
    id: 't2',
    customerName: 'Ayesha Kamran',
    context: 'Weekend Family Order · Food District',
    orderedItem: '4 Kabab Parathas & 2 Loaded Fries',
    quote:
      'Ordered the 4 Kabab Parathas and 2 Loaded Fries for a family dinner. The parathas stayed flaky and the cheese sauce on the fries was rich from top to bottom.',
  },
  {
    id: 't3',
    customerName: 'Saad Mahmood',
    context: 'Verified Guest · Office Lunch',
    orderedItem: 'Five Special Burger + Fries + Drink',
    quote:
      'Ordering straight through WhatsApp took under a minute, and the Five Special Burger easily beats gourmet spots twice its price.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How does ordering on WhatsApp work?',
    answer:
      'Add your favorite combos or sharing packs to your bag, open the Cart Drawer, enter your delivery name and address, and click CONFIRM ORDER. Your complete itemized bill opens directly in WhatsApp ready to send to our counter.',
  },
  {
    id: 'faq-2',
    question: 'Are fries and a drink included in the combo prices?',
    answer:
      'Yes. Zinger Burger + Fries + Drink (Rs. 500), Zinger Paratha + Fries + Drink (Rs. 550), Fillet Burger + Fries + Drink (Rs. 550), and Five Special Burger + Fries + Drink (Rs. 600) all include crispy seasoned fries and a chilled drink.',
  },
  {
    id: 'faq-3',
    question: 'Which packs are best for groups and family gatherings?',
    answer:
      'Our Rs. 999 sharing boxes—4 Kabab Parathas, 4 Chapli Burgers, 2 Loaded Fries, and 2 Zinger Wraps—plus the 3 Fillet Burgers pack (Rs. 1199) are built specifically for sharing.',
  },
  {
    id: 'faq-4',
    question: 'Can I customize spice levels or add extra notes?',
    answer:
      'Absolutely. Use the Order Notes field inside the Cart Drawer before confirming, and your instructions will be included cleanly inside your formatted WhatsApp order.',
  },
];
