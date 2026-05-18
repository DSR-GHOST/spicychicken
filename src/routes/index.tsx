import { createFileRoute, Link } from '@tanstack/react-router'
import React, { useMemo, useState } from 'react'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { categoryTranslations, foodTranslations } from './-translations'
import type { Id } from '../../convex/_generated/dataModel'

export const Route = createFileRoute('/')({
  component: HomePage,
})

type Language = 'en' | 'ar' | 'ku'

type MenuItem = {
  name: string
  price: string
  category: string
  image: string
}

type CartItem = MenuItem & {
  quantity: number
}

const translations: Record<
  Language,
  {
    home: string
    menu: string
    about: string
    contact: string
    cart: string
    allCategory: string
    addToCart: string
    heroTagline: string
    exploreMenu: string
    findUs: string
    specialties: string
    sectionTitle: string
    aboutTitle: string
    aboutBody: string
    learnStory: string
    bagTitle: string
    checkout: string
    orderSent: string
    fullName: string
    tableNumber: string
    foodNote: string
    notePlaceholder: string
    backToBag: string
    total: string
    checkoutNow: string
    confirmOrder: string
    sending: string
    keepBrowsing: string
    emptyBag: string
    language: string
    pendingBadge: string
    orderSuccessBody: string
    notePreview: string
    browseAsGuest: string
    location: string
    hours: string
    staffLogin: string
    confirmedToday: string
  }
> = {
  en: {
    home: 'Home',
    menu: 'Menu',
    about: 'About',
    contact: 'Contact',
    cart: 'Cart',
    allCategory: 'All',
    addToCart: 'Add to Cart',
    heroTagline: 'Premium Grilled Chicken. Real Fire. Bold Flavors.',
    exploreMenu: 'Explore Menu',
    findUs: 'Find Us',
    specialties: 'Our Specialties',
    sectionTitle: 'The Menu',
    aboutTitle: 'Spicy Chicken. Hot Soul.',
    aboutBody:
      "Born from a passion for premium chicken and bold spices, Spicy Chicken represents the pinnacle of modern dining where incredible flavor meets an unforgettable fiery atmosphere.",
    learnStory: 'Learn Our Story',
    bagTitle: 'Your Bag',
    checkout: 'Checkout',
    orderSent: 'Order Sent!',
    fullName: 'Full Name',
    tableNumber: 'Table Number',
    foodNote: 'Food Note (optional)',
    notePlaceholder: 'Extra spicy, extra sauce, allergies, etc.',
    backToBag: '← Back to Bag',
    total: 'Total',
    checkoutNow: 'Checkout Now',
    confirmOrder: 'Confirm Order',
    sending: 'Sending...',
    keepBrowsing: 'Keep Browsing',
    emptyBag: 'Your bag is empty',
    language: 'Language',
    pendingBadge: 'Orders on Grill',
    orderSuccessBody: "Your order is in the kitchen now.",
    notePreview: 'Note',
    browseAsGuest: 'Browse menu and order at your table.',
    location: 'Location',
    hours: 'Hours',
    staffLogin: 'Staff Login',
    confirmedToday: 'Confirmed orders today',
  },
  ar: {
    home: 'الرئيسية',
    menu: 'القائمة',
    about: 'من نحن',
    contact: 'تواصل',
    cart: 'السلة',
    allCategory: 'الكل',
    addToCart: 'أضف للسلة',
    heroTagline: 'دجاج مشوي فاخر. نار حقيقية. نكهات جريئة.',
    exploreMenu: 'استكشف القائمة',
    findUs: 'اعثر علينا',
    specialties: 'أطباقنا المميزة',
    sectionTitle: 'القائمة',
    aboutTitle: 'سبايسي تشكن. روح حارة.',
    aboutBody: 'سبايسي تشكن يجمع بين الدجاج الفاخر والبهارات الجريئة في أجواء نارية لا تُنسى.',
    learnStory: 'تعرف على قصتنا',
    bagTitle: 'سلتك',
    checkout: 'إتمام الطلب',
    orderSent: 'تم إرسال الطلب!',
    fullName: 'الاسم الكامل',
    tableNumber: 'رقم الطاولة',
    foodNote: 'ملاحظة للطعام (اختياري)',
    notePlaceholder: 'حار جداً، صوص إضافي، حساسية... إلخ',
    backToBag: '← العودة إلى السلة',
    total: 'الإجمالي',
    checkoutNow: 'إتمام الطلب الآن',
    confirmOrder: 'تأكيد الطلب',
    sending: 'جارٍ الإرسال...',
    keepBrowsing: 'تابع التصفح',
    emptyBag: 'السلة فارغة',
    language: 'اللغة',
    pendingBadge: 'طلبات قيد التحضير',
    orderSuccessBody: 'تم إرسال طلبك إلى المطبخ الآن.',
    notePreview: 'الملاحظة',
    browseAsGuest: 'تصفح القائمة واطلب من طاولتك.',
    location: 'الموقع',
    hours: 'ساعات العمل',
    staffLogin: 'دخول الموظفين',
    confirmedToday: 'الطلبات المؤكدة اليوم',
  },
  ku: {
    home: 'سەرەکی',
    menu: 'مێنوو',
    about: 'دەربارە',
    contact: 'پەیوەندی',
    cart: 'سەبەتە',
    allCategory: 'هەموو',
    addToCart: 'زیادکردن بۆ سەبەتە',
    heroTagline: 'مریشکی برژاوی نایاب. ئاگری ڕاستەقینە. تامی بەهێز.',
    exploreMenu: 'گەڕان لە مێنوو',
    findUs: 'شوێنمان بدۆزەوە',
    specialties: 'خواردنە تایبەتەکانمان',
    sectionTitle: 'مێنوو',
    aboutTitle: 'سپایسی چیکن. ڕۆحی گەرم.',
    aboutBody: 'سپایسی چیکن تامی مریشکی نایاب و بەهاراتی بەهێز لە کەشێکی ئاگریندا کۆدەکاتەوە.',
    learnStory: 'چیرۆکی ئێمە بخوێنە',
    bagTitle: 'سەبەتەکەت',
    checkout: 'تەواوکردنی داواکاری',
    orderSent: 'داواکاری نێردرا!',
    fullName: 'ناوی تەواو',
    tableNumber: 'ژمارەی مێز',
    foodNote: 'تێبینی بۆ خواردن (ئیختیاری)',
    notePlaceholder: 'زۆر تیژ، سۆسی زیاد، هەستیاری... هتد',
    backToBag: '← گەڕانەوە بۆ سەبەتە',
    total: 'کۆی گشتی',
    checkoutNow: 'ئێستا داوا بکە',
    confirmOrder: 'پشتڕاستکردنەوەی داواکاری',
    sending: 'لە ناردندایە...',
    keepBrowsing: 'بەردەوام بە لە گەڕان',
    emptyBag: 'سەبەتەکەت بەتاڵە',
    language: 'زمان',
    pendingBadge: 'داواکارییەکانی گرڵ',
    orderSuccessBody: 'داواکارییەکەت ئێستا لە چێشتخانەیە.',
    notePreview: 'تێبینی',
    browseAsGuest: 'مێنوو ببینە و لەسەر مێزەکەت داوا بکە.',
    location: 'شوێن',
    hours: 'کاتژمێر',
    staffLogin: 'چوونەژوورەوەی ستاف',
    confirmedToday: 'داواکارییە پشتڕاستکراوەکانی ئەمڕۆ',
  },
}

const menuItems: MenuItem[] = [
  // Shawarma
  { name: 'Lebanese Bread Shawarma', price: '1,250 IQD', category: 'Shawarma', image: '/shawarma.png' },
  { name: 'Saj Bread Shawarma', price: '1,500 IQD', category: 'Shawarma', image: '/shawarma.png' },
  { name: 'Double Shawarma', price: '2,000 IQD', category: 'Shawarma', image: '/shawarma.png' },
  { name: 'Spicy Shawarma', price: '3,000 IQD', category: 'Shawarma', image: '/shawarma.png' },
  { name: 'Samoon Shawarma', price: '2,000 IQD', category: 'Shawarma', image: '/shawarma.png' },
  { name: 'Italian Shawarma', price: '3,500 IQD', category: 'Shawarma', image: '/shawarma.png' },
  
  // Shawarma Meals
  { name: 'Arabic Shawarma Meal', price: '3,500 IQD', category: 'Shawarma Meals', image: '/shawarma.png' },
  { name: 'Double Arabic Shawarma Meal', price: '5,000 IQD', category: 'Shawarma Meals', image: '/shawarma.png' },
  { name: 'Italian Shawarma Meal', price: '7,000 IQD', category: 'Shawarma Meals', image: '/shawarma.png' },
  { name: 'Shawarma Slices Meal', price: '7,000 IQD', category: 'Shawarma Meals', image: '/shawarma.png' },
  { name: '2 Pieces Shawarma', price: '8,000 IQD', category: 'Shawarma Meals', image: '/shawarma.png' },
  { name: '4 Pieces Shawarma', price: '11,000 IQD', category: 'Shawarma Meals', image: '/shawarma.png' },
  { name: '15 Pieces Shawarma (Family)', price: '15,000 IQD', category: 'Shawarma Meals', image: '/shawarma.png' },

  // Western Sandwiches
  { name: 'Crispy', price: '4,500 IQD', category: 'Western Sandwiches', image: '/crispy_sandwich.png' },
  { name: 'Zinger', price: '4,500 IQD', category: 'Western Sandwiches', image: '/zinger_sandwich.png' },
  { name: 'Scallop', price: '4,500 IQD', category: 'Western Sandwiches', image: '/scallop_sandwich.png' },
  { name: 'Fajita', price: '4,500 IQD', category: 'Western Sandwiches', image: '/fajita_sandwich.jpg' },
  { name: 'Franchise', price: '4,500 IQD', category: 'Western Sandwiches', image: '/franchise_sandwich.jpg' },
  { name: 'Mexican', price: '4,500 IQD', category: 'Western Sandwiches', image: '/mexican_sandwich.jpg' },
  { name: 'Supreme', price: '4,500 IQD', category: 'Western Sandwiches', image: '/supreme_sandwich.jpg' },
  { name: 'Steak (Meat)', price: '6,000 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop' },
  { name: 'Shish Tawook', price: '5,000 IQD', category: 'Western Sandwiches', image: '/shish_tawook.jpg' },

  // Western Meals
  { name: 'Crispy Meal', price: '8,000 IQD', category: 'Western Meals', image: '/crispy_meal.png' },
  { name: 'Zinger Meal', price: '8,000 IQD', category: 'Western Meals', image: '/zinger_sandwich.png' },
  { name: 'Scallop Meal', price: '8,000 IQD', category: 'Western Meals', image: '/scallop_sandwich.png' },
  { name: 'Fajita Meal', price: '8,000 IQD', category: 'Western Meals', image: '/fajita_sandwich.jpg' },
  { name: 'Franchise Meal', price: '8,000 IQD', category: 'Western Meals', image: '/franchise_sandwich.jpg' },
  { name: 'Mexican Meal', price: '8,000 IQD', category: 'Western Meals', image: '/mexican_sandwich.jpg' },

  // Rizzo
  { name: 'Classic Rizzo', price: '5,000 IQD', category: 'Rizzo', image: '/rizzo_classic.jpg' },
  { name: 'BBQ Rizzo', price: '5,000 IQD', category: 'Rizzo', image: '/rizzo_bbq.jpg' },
  { name: 'Herb Rizzo', price: '5,000 IQD', category: 'Rizzo', image: 'https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop' },
  { name: 'Shawarma Rizzo', price: '5,000 IQD', category: 'Rizzo', image: '/shawarma.png' },
  { name: 'Cheese Rizzo', price: '6,000 IQD', category: 'Rizzo', image: '/rizzo_cheese.png' },
  { name: 'Double Rizzo', price: '7,000 IQD', category: 'Rizzo', image: 'https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop' },

  // Burgers
  { name: 'Chicken Burger', price: '2,500 IQD', category: 'Burgers', image: '/chicken_burger.jpg' },
  { name: 'Chicken Cheese Burger', price: '3,000 IQD', category: 'Burgers', image: '/chicken_cheese_burger.jpg' },
  { name: 'Beef Burger', price: '3,500 IQD', category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop' },
  { name: 'Beef Cheese Burger', price: '4,000 IQD', category: 'Burgers', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800&auto=format&fit=crop' },

  // Sauces
  { name: 'Small Rizzo Sauce', price: '500 IQD', category: 'Sauces', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop' },
  { name: 'Small Crispy Sauce', price: '500 IQD', category: 'Sauces', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop' },
  { name: 'Small BBQ Sauce', price: '500 IQD', category: 'Sauces', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop' },
  { name: 'Small Hot Sauce', price: '500 IQD', category: 'Sauces', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop' },

  // Fries & Potatoes
  { name: 'Double Bread Fries', price: '2,000 IQD', category: 'Fries & Potatoes', image: '/fries_bread_double.jpg' },
  { name: 'Samoon Fries', price: '2,000 IQD', category: 'Fries & Potatoes', image: '/fries_bread_double.jpg' },
  { name: 'Italian Swiss Fries', price: '3,000 IQD', category: 'Fries & Potatoes', image: '/fries_bread_double.jpg' },
  { name: 'Cheese Funker Plate', price: '3,000 IQD', category: 'Fries & Potatoes', image: 'https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop' },
  { name: 'Medium Funker Plate', price: '2,000 IQD', category: 'Fries & Potatoes', image: 'https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop' },
  { name: 'Large Funker Plate', price: '3,000 IQD', category: 'Fries & Potatoes', image: 'https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop' },

  // Appetizers & Salads
  { name: 'Fattoush', price: '3,500 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop' },
  { name: 'Tabbouleh', price: '3,500 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop' },
  { name: 'Arugula Salad', price: '3,500 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop' },
  { name: 'Hummus', price: '3,000 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop' },
  { name: 'Baba Ganoush', price: '3,000 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop' },
  { name: 'Garlic Plate', price: '500 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop' },
  { name: 'Coleslaw Plate', price: '2,500 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop' },
  { name: 'Macaroni Plate', price: '2,000 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop' },
  { name: 'Mixed Vegetables Plate', price: '2,000 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop' },
  { name: 'Spicy Bread', price: '1,000 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop' },
  { name: 'Spicy Cheese Bread', price: '2,000 IQD', category: 'Appetizers & Salads', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop' },

  // Chicken Meals
  { name: 'Grilled Chicken with Rizzo (Full)', price: '12,000 IQD', category: 'Chicken Meals', image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop' },
  { name: 'Half Chicken Roast with Rizzo', price: '6,000 IQD', category: 'Chicken Meals', image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop' },
  { name: '4 Piece Broasted Meal', price: '10,000 IQD', category: 'Chicken Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: '8 Piece Broasted Meal', price: '19,000 IQD', category: 'Chicken Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },

  // Drinks
  { name: 'Pepsi Can', price: '500 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop' },
  { name: 'Pepsi Medium', price: '750 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop' },
  { name: 'Pepsi Family', price: '1,250 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop' },
  { name: 'Rani Juice', price: '500 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop' },
  { name: 'Laban', price: '500 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop' },
  { name: 'Espresso', price: '2,000 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop' },
  { name: 'Tea', price: '500 IQD', category: 'Drinks', image: '/tea.jpg' },
  { name: 'Water', price: '500 IQD', category: 'Drinks', image: '/water.jpg' }
]

function OrderStatusTracker({ orderId }: { orderId: Id<"orders"> }) {
  const { data: order } = useSuspenseQuery(convexQuery(api.orders.getOrder, { id: orderId }) as any) as { data: any }

  if (!order) return null;

  return (
    <div className="mt-4 p-4 border border-orange-600/30 bg-orange-600/10 rounded-lg text-left w-full shadow-[0_0_15px_rgba(234,88,12,0.1)]">
      <h4 className="text-orange-500 font-black uppercase text-xs tracking-widest mb-2 text-center">Order Tracker</h4>
      {order.estimatedTime ? (
        <p className="text-white font-bold text-sm text-center">
          Estimated wait time: <span className="text-orange-500 text-lg block mt-1">{order.estimatedTime}</span>
        </p>
      ) : (
        <p className="text-white/60 text-xs font-bold uppercase tracking-widest text-center animate-pulse">
          Awaiting kitchen confirmation...
        </p>
      )}
    </div>
  )
}

function HomePage() {
  const [language, setLanguage] = useState<Language>('en')
  const [activeCategory, setActiveCategory] = useState('all')
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [orderStatus, setOrderStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [submittedOrderId, setSubmittedOrderId] = useState<Id<"orders"> | null>(null)
  const [isTrackerOpen, setIsTrackerOpen] = useState(false)

  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    tableNumber: '',
  })
  const [orderNote, setOrderNote] = useState('')
  const [checkoutError, setCheckoutError] = useState('')

  const createOrder = useMutation(api.orders.create)
  const { data: stats } = useSuspenseQuery(convexQuery(api.orders.getPublicStats, {}) as any) as { data: any }

  const t = translations[language]
  const isRtl = language !== 'en'

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(menuItems.map((item) => item.category)))],
    [],
  )

  const filteredItems =
    activeCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory)

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === item.name)
      if (existing) {
        return prev.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i,
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
    setIsCartOpen(true)
    setIsCheckingOut(false)
    setOrderStatus('idle')
    setCheckoutError('')
  }

  const removeFromCart = (name: string) => {
    setCart((prev) => prev.filter((i) => i.name !== name))
  }

  const updateQuantity = (name: string, delta: number) => {
    setCart((prev) =>
      prev.map((i) => {
        if (i.name === name) {
          return { ...i, quantity: Math.max(1, i.quantity + delta) }
        }
        return i
      }),
    )
  }

  const cartTotal = cart.reduce((acc, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0
    return acc + price * item.quantity
  }, 0)

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!customerInfo.name || !customerInfo.tableNumber) return

    setCheckoutError('')
    setOrderStatus('submitting')
    try {
      const orderId = await createOrder({
        customerName: customerInfo.name,
        tableNumber: customerInfo.tableNumber,
        items: cart.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
        totalPrice: cartTotal,
        note: orderNote.trim() ? orderNote.trim() : null,
      })
      setSubmittedOrderId(orderId as Id<"orders">)
      setOrderStatus('success')
      setCart([])
      setOrderNote('')
    } catch (error: any) {
      console.error(error)
      setCheckoutError(error.message || "Failed to place order.")
      setOrderStatus('idle')
    }
  }

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-black text-white font-sans selection:bg-orange-500 selection:text-black"
    >
      <nav className="fixed top-0 w-full z-50 bg-black/85 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-red-600">spicychicken</span>
            </div>
            {stats.pendingCount > 0 && (
              <div className="hidden sm:flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-2 py-1 md:px-3 md:py-1 rounded-full">
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-orange-500">
                  {stats.pendingCount} {t.pendingBadge}
                </span>
              </div>
            )}
          </div>

          <div className="hidden md:flex space-x-8 font-bold uppercase tracking-widest text-sm">
            <a href="#" className="hover:text-orange-500 transition-colors">
              {t.home}
            </a>
            <a href="#menu" className="hover:text-orange-500 transition-colors">
              {t.menu}
            </a>
            <a href="#about" className="hover:text-orange-500 transition-colors">
              {t.about}
            </a>
            <a href="#contact" className="hover:text-orange-500 transition-colors">
              {t.contact}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 border border-white/20 px-3 py-2 hidden md:flex">
              <label className="text-[10px] uppercase font-bold text-white/60">{t.language}</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-xs font-bold uppercase outline-none"
              >
                <option value="en" className="text-black">
                  English
                </option>
                <option value="ar" className="text-black">
                  العربية
                </option>
                <option value="ku" className="text-black">
                  کوردی
                </option>
              </select>
            </div>

            {submittedOrderId && (
              <button
                onClick={() => setIsTrackerOpen(true)}
                className="bg-zinc-900 border border-orange-600/50 text-orange-500 px-3 md:px-5 py-2 font-black uppercase text-[10px] md:text-xs tracking-widest hover:bg-orange-600/10 transition-all flex items-center gap-2 whitespace-nowrap"
              >
                {language === 'ar' ? 'تتبع' : language === 'ku' ? 'بەدواداچوون' : 'Track'}
              </button>
            )}

            <button
              onClick={() => {
                setIsCartOpen(true)
                setIsCheckingOut(false)
                setOrderStatus('idle')
              }}
              className="bg-orange-600 text-white px-3 md:px-5 py-2 font-black uppercase text-[10px] md:text-xs tracking-widest hover:bg-orange-500 transition-all flex items-center gap-2 relative shadow-[0_0_15px_rgba(234,88,12,0.5)] whitespace-nowrap"
            >
              {t.cart}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-black">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {isTrackerOpen && submittedOrderId && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setIsTrackerOpen(false)}>
          <div className="bg-zinc-950 border border-orange-600/30 p-6 md:p-8 max-w-sm w-full relative shadow-[0_0_30px_rgba(234,88,12,0.2)]" onClick={e => e.stopPropagation()}>
            <button onClick={() => setIsTrackerOpen(false)} className="absolute top-4 right-4 text-white/40 hover:text-white font-black text-xs uppercase tracking-widest">
              Close
            </button>
            <div className="text-center mb-6">
              <div className="text-4xl mb-4">🔥</div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-orange-600">Your Order</h2>
            </div>
            <React.Suspense fallback={<div className="text-xs text-white/40 uppercase font-bold tracking-widest text-center animate-pulse">Loading tracker...</div>}>
              <OrderStatusTracker orderId={submittedOrderId} />
            </React.Suspense>
          </div>
        </div>
      )}

      <div
        className={`fixed inset-0 z-[100] transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
        <div
          className={`absolute right-0 top-0 h-full w-full sm:w-[400px] max-w-full bg-zinc-950 border-l border-white/10 p-6 md:p-8 transform transition-transform duration-500 flex flex-col ${
            isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black tracking-tight text-orange-600">
              {orderStatus === 'success' ? t.orderSent : isCheckingOut ? t.checkout : t.bagTitle}
            </h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-white/50 hover:text-white font-bold uppercase text-xs tracking-widest"
            >
              Close
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-6 pr-4 custom-scrollbar">
            {orderStatus === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-6">
                <div className="text-6xl">🔥</div>
                <h3 className="text-2xl font-black tracking-tight">{t.orderSent}</h3>
                <p className="text-white/50 font-bold uppercase tracking-widest text-xs leading-relaxed">
                  {t.orderSuccessBody}
                </p>
                {submittedOrderId && (
                  <React.Suspense fallback={<div className="text-xs text-white/40 uppercase font-bold tracking-widest mt-4">Loading tracker...</div>}>
                    <OrderStatusTracker orderId={submittedOrderId} />
                  </React.Suspense>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-4 border-2 border-orange-600 text-orange-600 px-8 py-3 font-black uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all shadow-[0_0_15px_rgba(234,88,12,0.2)]"
                >
                  {t.keepBrowsing}
                </button>
              </div>
            ) : isCheckingOut ? (
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40">
                    {t.fullName}
                  </label>
                  <input
                    required
                    type="text"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 p-4 font-bold placeholder:text-white/10 focus:border-orange-600 outline-none transition-colors text-white focus:shadow-[0_0_15px_rgba(234,88,12,0.2)]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40">
                    {t.tableNumber}
                  </label>
                  <input
                    required
                    type="text"
                    inputMode="numeric"
                    pattern="\d*"
                    value={customerInfo.tableNumber}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '');
                      if (val === '' || (parseInt(val, 10) >= 1 && parseInt(val, 10) <= 24)) {
                        setCustomerInfo({ ...customerInfo, tableNumber: val })
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'e' || e.key === 'E' || e.key === '-' || e.key === '.') {
                        e.preventDefault();
                      }
                    }}
                    className="w-full bg-white/5 border border-white/10 p-4 font-bold placeholder:text-white/10 focus:border-orange-600 outline-none transition-colors text-white focus:shadow-[0_0_15px_rgba(234,88,12,0.2)]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40">
                    {t.foodNote}
                  </label>
                  <textarea
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder={t.notePlaceholder}
                    rows={3}
                    className="w-full resize-none bg-white/5 border border-white/10 p-4 font-semibold placeholder:text-white/25 focus:border-orange-600 outline-none transition-colors text-white focus:shadow-[0_0_15px_rgba(234,88,12,0.2)]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setIsCheckingOut(false)}
                  className="text-white/30 hover:text-white font-bold uppercase text-[10px] tracking-[0.2em] transition-colors text-left"
                >
                  {t.backToBag}
                </button>
              </form>
            ) : cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-40 gap-4">
                <div className="text-6xl text-orange-500/50">🍗</div>
                <p className="font-bold uppercase tracking-widest text-sm">{t.emptyBag}</p>
              </div>
            ) : (
              cart.map((item) => {
                const translatedName = language === 'en' ? item.name : foodTranslations[item.name]?.[language] || item.name;
                return (
                  <div key={item.name} className="flex gap-4 items-center group">
                    <div className="w-20 h-20 bg-white/5 border border-white/10 shrink-0 overflow-hidden rounded-md">
                      <img src={item.image} className="w-full h-full object-cover opacity-80" alt={translatedName} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-black uppercase text-sm tracking-tight">{translatedName}</h3>
                      <p className="text-orange-500 font-bold text-xs">{item.price}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center border border-white/10 bg-white/5">
                          <button
                            onClick={() => updateQuantity(item.name, -1)}
                            className="px-2 py-1 hover:bg-white/10 transition-colors"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.name, 1)}
                            className="px-2 py-1 hover:bg-white/10 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.name)}
                      className="text-white/20 hover:text-orange-500 transition-colors text-xs font-black uppercase"
                    >
                      Remove
                    </button>
                  </div>
                )
              })
            )}
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 space-y-6">
            <div className="flex justify-between items-end">
              <span className="text-white/40 font-bold uppercase text-xs tracking-widest">{t.total}</span>
              <span className="text-3xl font-black text-orange-600">{cartTotal.toLocaleString()} IQD</span>
            </div>
            {orderNote.trim() && !isCheckingOut && (
              <p className="text-[11px] text-white/60 border border-white/10 p-3 bg-white/5">
                <strong>{t.notePreview}:</strong> {orderNote}
              </p>
            )}
            {checkoutError && (
              <div className="bg-red-500/20 border border-red-500/50 p-3 text-red-400 text-xs font-bold rounded-sm">
                {checkoutError}
              </div>
            )}
            {orderStatus !== 'success' && (
              <button
                type="button"
                disabled={cart.length === 0 || orderStatus === 'submitting'}
                onClick={(e) => {
                  if (!isCheckingOut) {
                    setIsCheckingOut(true)
                  } else {
                    const form = document.getElementById('checkout-form') as HTMLFormElement
                    if (form && form.checkValidity()) {
                      handleCheckout(e)
                    } else if (form) {
                      form.reportValidity()
                    }
                  }
                }}
                className="w-full bg-orange-600 text-white py-4 font-black uppercase tracking-widest hover:bg-orange-500 transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(234,88,12,0.4)]"
              >
                {orderStatus === 'submitting'
                  ? t.sending
                  : isCheckingOut
                    ? t.confirmOrder
                    : t.checkoutNow}
              </button>
            )}
          </div>
        </div>
      </div>

      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-black/40 to-zinc-950 z-10" />
          <img
            src="https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
            alt="Hero background"
          />
        </div>
        
        {/* Floating Sparks / Particles */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          {Array.from({ length: 25 }).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-1.5 h-1.5 bg-orange-500 rounded-full blur-[1px] animate-float-logo"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
                opacity: Math.random() * 0.8 + 0.2
              }}
            />
          ))}
        </div>

        <div className="relative z-20 text-center px-4 flex flex-col items-center">
          <div className="animate-float-logo">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-red-600 drop-shadow-[0_0_35px_rgba(220,38,38,0.8)]">
              spicychicken
            </h1>
          </div>
          <p className="mt-8 text-xl md:text-2xl font-bold uppercase tracking-[0.2em] text-orange-100 drop-shadow-md">
            {t.heroTagline}
          </p>
          <p className="mt-4 text-white/60 font-semibold">{t.browseAsGuest}</p>

          <div className="mt-12 flex flex-col md:flex-row gap-6 justify-center w-full max-w-lg">
            <a
              href="#menu"
              className="bg-orange-600 text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-orange-500 transition-all text-sm shadow-[0_0_25px_rgba(234,88,12,0.6)] rounded-sm flex-1"
            >
              {t.exploreMenu}
            </a>
            <a
              href="#contact"
              className="border-2 border-white/20 bg-black/40 backdrop-blur-sm text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all text-sm rounded-sm flex-1"
            >
              {t.findUs}
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6 md:gap-4">
          <div>
            <span className="text-orange-500 font-black uppercase tracking-widest text-sm">
              {t.specialties}
            </span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight mt-2 drop-shadow-[0_0_15px_rgba(234,88,12,0.2)]">
              {t.sectionTitle}
            </h2>
          </div>
          <div className="flex gap-4 overflow-x-auto w-full md:w-auto pb-4 md:pb-0 no-scrollbar">
            {categories.map((cat) => {
              const translatedCat = language === 'en' ? cat : (categoryTranslations[cat]?.[language] || cat);
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 font-bold text-xs uppercase tracking-widest border transition-all whitespace-nowrap rounded-full ${
                    activeCategory === cat
                      ? 'bg-orange-600 border-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.4)]'
                      : 'bg-white/5 border-white/10 hover:border-orange-600/50 hover:bg-white/10'
                  }`}
                >
                  {cat === 'all' ? t.allCategory : translatedCat}
                </button>
              )
            })}
          </div>
        </div>

        <div id="menu" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const translatedName = language === 'en' ? item.name : (foodTranslations[item.name]?.[language] || item.name);
            const translatedCategory = language === 'en' ? item.category : (categoryTranslations[item.category]?.[language] || item.category);
            
            return (
              <div
                key={item.name}
                className="group relative bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(234,88,12,0.4)] hover:border-orange-600/50 flex flex-col"
              >
                <div className="absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-1000 transform -translate-x-full group-hover:translate-x-full pointer-events-none" />
                
                <div className="aspect-[4/3] overflow-hidden shrink-0 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10 opacity-60 mix-blend-multiply" />
                  <img
                    src={item.image}
                    alt={translatedName}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 md:p-6 flex-1 flex flex-col relative z-20">
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-tight leading-tight">{translatedName}</h3>
                    <span className="text-orange-500 font-bold shrink-0 text-sm md:text-base">{item.price}</span>
                  </div>
                  <div className="mt-auto">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        addToCart(item);
                      }}
                      className="w-full mt-4 py-3 bg-white/5 border border-white/10 rounded-sm font-black uppercase text-[10px] md:text-xs tracking-widest hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all active:scale-95 relative z-30 cursor-pointer shadow-sm hover:shadow-[0_0_15px_rgba(234,88,12,0.5)]"
                    >
                      {t.addToCart}
                    </button>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-orange-600/90 backdrop-blur-sm text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest z-20 rounded-full shadow-[0_0_10px_rgba(234,88,12,0.3)] border border-white/10">
                  {translatedCategory}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section id="about" className="py-24 bg-zinc-900 text-white overflow-hidden relative border-y border-white/5">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none mb-8 drop-shadow-[0_0_15px_rgba(234,88,12,0.3)] text-transparent bg-clip-text bg-gradient-to-br from-white to-orange-200">
              {t.aboutTitle}
            </h2>
            <p className="text-xl font-bold leading-relaxed mb-8 text-white/80">{t.aboutBody}</p>
            <button className="bg-orange-600 text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-orange-500 transition-all rounded-sm shadow-[0_0_20px_rgba(234,88,12,0.4)]">
              {t.learnStory}
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-orange-600/20 rounded-2xl blur-[40px] transform rotate-6 scale-95" />
            <img
              src="https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop"
              alt="Restaurant interior"
              className="w-full rounded-2xl shadow-2xl relative z-10 border border-white/10"
            />
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-zinc-950 py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-black tracking-tight text-red-600">spicychicken</span>
            </div>
            <p className="text-white/50 max-w-sm mb-8 leading-relaxed font-bold">{t.heroTagline}</p>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-widest text-sm mb-8 text-orange-500">{t.location}</h4>
            <p className="text-white/60 leading-relaxed font-bold">
              Ankawa Branch
              <br />
              Adala Branch
              <br />
              Erbil, Iraq
            </p>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-widest text-sm mb-8 text-orange-500">{t.hours}</h4>
            <p className="text-white/60 leading-relaxed font-bold">
              Mon - Thu: 11am - 12am
              <br />
              Fri - Sat: 11am - 2am
              <br />
              Sun: 12pm - 12am
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/30">
          <p>© 2026 SPICY CHICKEN RESTAURANT. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <Link to="/admin" className="hover:text-orange-500 transition-colors">
              {t.staffLogin}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
