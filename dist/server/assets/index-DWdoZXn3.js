import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import React, { useState, useMemo } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { convexQuery } from "@convex-dev/react-query";
import { useMutation } from "convex/react";
import { a as api } from "./api-B4qLQuEf.js";
import "convex/server";
const categoryTranslations = {
  "Shawarma": { ar: "شاورما", ku: "شاورما" },
  "Shawarma Meals": { ar: "وجبات شاورما", ku: "ژەمەکانی شاورما" },
  "Western Sandwiches": { ar: "سندويشات غربية", ku: "لەفەی ڕۆژئاوایی" },
  "Western Meals": { ar: "وجبات غربية", ku: "ژەمەکانی ڕۆژئاوایی" },
  "Rizzo": { ar: "ريزو", ku: "ڕیزۆ" },
  "Burgers": { ar: "برجر", ku: "بەرگر" },
  "Sauces": { ar: "صوصات", ku: "سۆس" },
  "Fries & Potatoes": { ar: "بطاطس ومقليات", ku: "پەتاتە و سورەوکراو" },
  "Appetizers & Salads": { ar: "مقبلات وسلطات", ku: "پێشخواردن و زەڵاتە" },
  "Chicken Meals": { ar: "وجبات دجاج", ku: "ژەمەکانی مریشک" },
  "Drinks": { ar: "مشروبات", ku: "خواردنەوەکان" }
};
const foodTranslations = {
  "Lebanese Bread Shawarma": { ar: "شاورما بخبز لبناني", ku: "شاورما بە نانی لوبنانی" },
  "Saj Bread Shawarma": { ar: "شاورما بخبز الصاج", ku: "شاورما بە نانی ساج" },
  "Double Shawarma": { ar: "شاورما دبل", ku: "شاورما دەبڵ" },
  "Spicy Shawarma": { ar: "شاورما سبايسي", ku: "شاورما تیژ" },
  "Samoon Shawarma": { ar: "شاورما صمون", ku: "شاورما بە سەموون" },
  "Italian Shawarma": { ar: "شاورما إيطالي", ku: "شاورما ئیتالی" },
  "Arabic Shawarma Meal": { ar: "وجبة شاورما عربي", ku: "ژەمی شاورمای عەرەبی" },
  "Double Arabic Shawarma Meal": { ar: "وجبة شاورما عربي دبل", ku: "ژەمی شاورمای عەرەبی دەبڵ" },
  "Italian Shawarma Meal": { ar: "وجبة شاورما إيطالي", ku: "ژەمی شاورمای ئیتالی" },
  "Shawarma Slices Meal": { ar: "وجبة شرائح شاورما", ku: "ژەمی قاشی شاورما" },
  "2 Pieces Shawarma": { ar: "شاورما قطعتين", ku: "دوو پارچە شاورما" },
  "4 Pieces Shawarma": { ar: "شاورما ٤ قطع", ku: "چوار پارچە شاورما" },
  "15 Pieces Shawarma (Family)": { ar: "شاورما ١٥ قطعة (عائلي)", ku: "پانزە پارچە شاورما (خێزانی)" },
  "Crispy": { ar: "كرسبي", ku: "کریسپی" },
  "Zinger": { ar: "زنجر", ku: "زنجەر" },
  "Scallop": { ar: "سكالوب", ku: "سکالۆپ" },
  "Fajita": { ar: "فاهيتا", ku: "فاهیتا" },
  "Franchise": { ar: "فرانشايز", ku: "فرانچایز" },
  "Mexican": { ar: "مكسيكي", ku: "مەکسیکی" },
  "Supreme": { ar: "سوبريم", ku: "سوپریم" },
  "Steak (Meat)": { ar: "ستيك لحم", ku: "ستیكی گۆشت" },
  "Shish Tawook": { ar: "شيش طاووق", ku: "شیش تاووک" },
  "Crispy Meal": { ar: "وجبة كرسبي", ku: "ژەمی کریسپی" },
  "Zinger Meal": { ar: "وجبة زنجر", ku: "ژەمی زنجەر" },
  "Scallop Meal": { ar: "وجبة سكالوب", ku: "ژەمی سکالۆپ" },
  "Fajita Meal": { ar: "وجبة فاهيتا", ku: "ژەمی فاهیتا" },
  "Franchise Meal": { ar: "وجبة فرانشايز", ku: "ژەمی فرانچایز" },
  "Mexican Meal": { ar: "وجبة مكسيكي", ku: "ژەمی مەکسیکی" },
  "Classic Rizzo": { ar: "ريزو كلاسيك", ku: "ڕیزۆی کلاسیک" },
  "BBQ Rizzo": { ar: "ريزو باربكيو", ku: "ڕیزۆی باربیکیو" },
  "Herb Rizzo": { ar: "ريزو بالأعشاب", ku: "ڕیزۆ بە گژوگیا" },
  "Shawarma Rizzo": { ar: "ريزو شاورما", ku: "ڕیزۆی شاورما" },
  "Cheese Rizzo": { ar: "ريزو بالجبن", ku: "ڕیزۆ بە پەنییر" },
  "Double Rizzo": { ar: "ريزو دبل", ku: "ڕیزۆی دەبڵ" },
  "Chicken Burger": { ar: "برجر دجاج", ku: "بەرگری مریشک" },
  "Chicken Cheese Burger": { ar: "برجر دجاج بالجبن", ku: "بەرگری مریشک بە پەنییر" },
  "Beef Burger": { ar: "برجر لحم", ku: "بەرگری گۆشت" },
  "Beef Cheese Burger": { ar: "برجر لحم بالجبن", ku: "بەرگری گۆشت بە پەنییر" },
  "Small Rizzo Sauce": { ar: "صوص ريزو صغير", ku: "سۆسی ڕیزۆی بچووک" },
  "Small Crispy Sauce": { ar: "صوص كرسبي صغير", ku: "سۆسی کریسپی بچووک" },
  "Small BBQ Sauce": { ar: "صوص باربكيو صغير", ku: "سۆسی باربیکیوی بچووک" },
  "Small Hot Sauce": { ar: "صوص حار صغير", ku: "سۆسی تیژی بچووک" },
  "Double Bread Fries": { ar: "بطاطس بخبز دبل", ku: "پەتاتە بە نانی دەبڵ" },
  "Samoon Fries": { ar: "بطاطس صمون", ku: "پەتاتە بە سەموون" },
  "Italian Swiss Fries": { ar: "بطاطس سويسرية إيطالية", ku: "پەتاتەی سویسری ئیتالی" },
  "Cheese Funker Plate": { ar: "صحن فنكر بالجبن", ku: "قاپی فەنکەر بە پەنییر" },
  "Medium Funker Plate": { ar: "صحن فنكر وسط", ku: "قاپی فەنکەری مامناوەند" },
  "Large Funker Plate": { ar: "صحن فنكر كبير", ku: "قاپی فەنکەری گەورە" },
  "Fattoush": { ar: "فتوش", ku: "فەتوش" },
  "Tabbouleh": { ar: "تبولة", ku: "تەبولە" },
  "Arugula Salad": { ar: "سلطة جرجير", ku: "زەڵاتەی جەرجیر" },
  "Hummus": { ar: "حمص", ku: "حومس" },
  "Baba Ganoush": { ar: "بابا غنوج", ku: "بابا غەنوج" },
  "Garlic Plate": { ar: "صحن ثومية", ku: "قاپی سیر" },
  "Coleslaw Plate": { ar: "صحن كولسلو", ku: "قاپی کۆلسڵۆ" },
  "Macaroni Plate": { ar: "صحن معكرونة", ku: "قاپی مەکارۆنی" },
  "Mixed Vegetables Plate": { ar: "صحن خضار مشكل", ku: "قاپی سەوزەواتی تێکەڵ" },
  "Spicy Bread": { ar: "خبز حار", ku: "نانی تیژ" },
  "Spicy Cheese Bread": { ar: "خبز حار بالجبن", ku: "نانی تیژ بە پەنییر" },
  "Grilled Chicken with Rizzo (Full)": { ar: "دجاج مشوي مع الريزو (كاملة)", ku: "مریشکی برژاو لەگەڵ ڕیزۆ (تەواو)" },
  "Half Chicken Roast with Rizzo": { ar: "نصف دجاجة مشوية مع الريزو", ku: "نیو مریشکی برژاو لەگەڵ ڕیزۆ" },
  "4 Piece Broasted Meal": { ar: "وجبة بروستد ٤ قطع", ku: "ژەمی برۆستدی ٤ پارچە" },
  "8 Piece Broasted Meal": { ar: "وجبة بروستد ٨ قطع", ku: "ژەمی برۆستدی ٨ پارچە" },
  "Pepsi Can": { ar: "بيبسي علبة", ku: "قووتی پێپسی" },
  "Pepsi Medium": { ar: "بيبسي وسط", ku: "پێپسی مامناوەند" },
  "Pepsi Family": { ar: "بيبسي عائلي", ku: "پێپسی خێزانی" },
  "Rani Juice": { ar: "عصير راني", ku: "شەربەتی ڕانی" },
  "Laban": { ar: "لبن", ku: "ماستاو" },
  "Espresso": { ar: "إسبريسو", ku: "ئیسپرێسۆ" },
  "Tea": { ar: "شاي", ku: "چا" },
  "Water": { ar: "ماء", ku: "ئاو" }
};
const translations = {
  en: {
    home: "Home",
    menu: "Menu",
    about: "About",
    contact: "Contact",
    cart: "Cart",
    allCategory: "All",
    addToCart: "Add to Cart",
    heroTagline: "Premium Grilled Chicken. Real Fire. Bold Flavors.",
    exploreMenu: "Explore Menu",
    findUs: "Find Us",
    specialties: "Our Specialties",
    sectionTitle: "The Menu",
    aboutTitle: "Spicy Chicken. Hot Soul.",
    aboutBody: "Born from a passion for premium chicken and bold spices, Spicy Chicken represents the pinnacle of modern dining where incredible flavor meets an unforgettable fiery atmosphere.",
    learnStory: "Learn Our Story",
    bagTitle: "Your Bag",
    checkout: "Checkout",
    orderSent: "Order Sent!",
    fullName: "Full Name",
    tableNumber: "Table Number",
    foodNote: "Food Note (optional)",
    notePlaceholder: "Extra spicy, extra sauce, allergies, etc.",
    backToBag: "← Back to Bag",
    total: "Total",
    checkoutNow: "Checkout Now",
    confirmOrder: "Confirm Order",
    sending: "Sending...",
    keepBrowsing: "Keep Browsing",
    emptyBag: "Your bag is empty",
    language: "Language",
    pendingBadge: "Orders on Grill",
    orderSuccessBody: "Your order is in the kitchen now.",
    notePreview: "Note",
    browseAsGuest: "Browse menu and order at your table.",
    location: "Location",
    hours: "Hours",
    staffLogin: "Staff Login",
    confirmedToday: "Confirmed orders today"
  },
  ar: {
    home: "الرئيسية",
    menu: "القائمة",
    about: "من نحن",
    contact: "تواصل",
    cart: "السلة",
    allCategory: "الكل",
    addToCart: "أضف للسلة",
    heroTagline: "دجاج مشوي فاخر. نار حقيقية. نكهات جريئة.",
    exploreMenu: "استكشف القائمة",
    findUs: "اعثر علينا",
    specialties: "أطباقنا المميزة",
    sectionTitle: "القائمة",
    aboutTitle: "سبايسي تشكن. روح حارة.",
    aboutBody: "سبايسي تشكن يجمع بين الدجاج الفاخر والبهارات الجريئة في أجواء نارية لا تُنسى.",
    learnStory: "تعرف على قصتنا",
    bagTitle: "سلتك",
    checkout: "إتمام الطلب",
    orderSent: "تم إرسال الطلب!",
    fullName: "الاسم الكامل",
    tableNumber: "رقم الطاولة",
    foodNote: "ملاحظة للطعام (اختياري)",
    notePlaceholder: "حار جداً، صوص إضافي، حساسية... إلخ",
    backToBag: "← العودة إلى السلة",
    total: "الإجمالي",
    checkoutNow: "إتمام الطلب الآن",
    confirmOrder: "تأكيد الطلب",
    sending: "جارٍ الإرسال...",
    keepBrowsing: "تابع التصفح",
    emptyBag: "السلة فارغة",
    language: "اللغة",
    pendingBadge: "طلبات قيد التحضير",
    orderSuccessBody: "تم إرسال طلبك إلى المطبخ الآن.",
    notePreview: "الملاحظة",
    browseAsGuest: "تصفح القائمة واطلب من طاولتك.",
    location: "الموقع",
    hours: "ساعات العمل",
    staffLogin: "دخول الموظفين",
    confirmedToday: "الطلبات المؤكدة اليوم"
  },
  ku: {
    home: "سەرەکی",
    menu: "مێنوو",
    about: "دەربارە",
    contact: "پەیوەندی",
    cart: "سەبەتە",
    allCategory: "هەموو",
    addToCart: "زیادکردن بۆ سەبەتە",
    heroTagline: "مریشکی برژاوی نایاب. ئاگری ڕاستەقینە. تامی بەهێز.",
    exploreMenu: "گەڕان لە مێنوو",
    findUs: "شوێنمان بدۆزەوە",
    specialties: "خواردنە تایبەتەکانمان",
    sectionTitle: "مێنوو",
    aboutTitle: "سپایسی چیکن. ڕۆحی گەرم.",
    aboutBody: "سپایسی چیکن تامی مریشکی نایاب و بەهاراتی بەهێز لە کەشێکی ئاگریندا کۆدەکاتەوە.",
    learnStory: "چیرۆکی ئێمە بخوێنە",
    bagTitle: "سەبەتەکەت",
    checkout: "تەواوکردنی داواکاری",
    orderSent: "داواکاری نێردرا!",
    fullName: "ناوی تەواو",
    tableNumber: "ژمارەی مێز",
    foodNote: "تێبینی بۆ خواردن (ئیختیاری)",
    notePlaceholder: "زۆر تیژ، سۆسی زیاد، هەستیاری... هتد",
    backToBag: "← گەڕانەوە بۆ سەبەتە",
    total: "کۆی گشتی",
    checkoutNow: "ئێستا داوا بکە",
    confirmOrder: "پشتڕاستکردنەوەی داواکاری",
    sending: "لە ناردندایە...",
    keepBrowsing: "بەردەوام بە لە گەڕان",
    emptyBag: "سەبەتەکەت بەتاڵە",
    language: "زمان",
    pendingBadge: "داواکارییەکانی گرڵ",
    orderSuccessBody: "داواکارییەکەت ئێستا لە چێشتخانەیە.",
    notePreview: "تێبینی",
    browseAsGuest: "مێنوو ببینە و لەسەر مێزەکەت داوا بکە.",
    location: "شوێن",
    hours: "کاتژمێر",
    staffLogin: "چوونەژوورەوەی ستاف",
    confirmedToday: "داواکارییە پشتڕاستکراوەکانی ئەمڕۆ"
  }
};
const menuItems = [
  // Shawarma
  {
    name: "Lebanese Bread Shawarma",
    price: "1,250 IQD",
    category: "Shawarma",
    image: "https://kommodo.ai/i/0Yct6xEux0vjrhRmiMqZ"
  },
  {
    name: "Saj Bread Shawarma",
    price: "1,500 IQD",
    category: "Shawarma",
    image: "https://kommodo.ai/i/dSmvqjtN9OBOkf9GlXvj"
  },
  {
    name: "Double Shawarma",
    price: "2,000 IQD",
    category: "Shawarma",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Spicy Shawarma",
    price: "3,000 IQD",
    category: "Shawarma",
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Samoon Shawarma",
    price: "2,000 IQD",
    category: "Shawarma",
    image: "https://images.unsplash.com/photo-1625938146369-adc83368bda7?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Italian Shawarma",
    price: "3,500 IQD",
    category: "Shawarma",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop"
  },
  // Shawarma Meals
  {
    name: "Arabic Shawarma Meal",
    price: "3,500 IQD",
    category: "Shawarma Meals",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Double Arabic Shawarma Meal",
    price: "5,000 IQD",
    category: "Shawarma Meals",
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Italian Shawarma Meal",
    price: "7,000 IQD",
    category: "Shawarma Meals",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Shawarma Slices Meal",
    price: "7,000 IQD",
    category: "Shawarma Meals",
    image: "https://images.unsplash.com/photo-1625938146369-adc83368bda7?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "2 Pieces Shawarma",
    price: "8,000 IQD",
    category: "Shawarma Meals",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "4 Pieces Shawarma",
    price: "11,000 IQD",
    category: "Shawarma Meals",
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "15 Pieces Shawarma (Family)",
    price: "15,000 IQD",
    category: "Shawarma Meals",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop"
  },
  // Western Sandwiches
  {
    name: "Crispy",
    price: "4,500 IQD",
    category: "Western Sandwiches",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Zinger",
    price: "4,500 IQD",
    category: "Western Sandwiches",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Scallop",
    price: "4,500 IQD",
    category: "Western Sandwiches",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Fajita",
    price: "4,500 IQD",
    category: "Western Sandwiches",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Franchise",
    price: "4,500 IQD",
    category: "Western Sandwiches",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Mexican",
    price: "4,500 IQD",
    category: "Western Sandwiches",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Supreme",
    price: "4,500 IQD",
    category: "Western Sandwiches",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Steak (Meat)",
    price: "6,000 IQD",
    category: "Western Sandwiches",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Shish Tawook",
    price: "5,000 IQD",
    category: "Western Sandwiches",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop"
  },
  // Western Meals
  {
    name: "Crispy Meal",
    price: "8,000 IQD",
    category: "Western Meals",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Zinger Meal",
    price: "8,000 IQD",
    category: "Western Meals",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Scallop Meal",
    price: "8,000 IQD",
    category: "Western Meals",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Fajita Meal",
    price: "8,000 IQD",
    category: "Western Meals",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Franchise Meal",
    price: "8,000 IQD",
    category: "Western Meals",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Mexican Meal",
    price: "8,000 IQD",
    category: "Western Meals",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  // Rizzo
  {
    name: "Classic Rizzo",
    price: "5,000 IQD",
    category: "Rizzo",
    image: "https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "BBQ Rizzo",
    price: "5,000 IQD",
    category: "Rizzo",
    image: "https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Herb Rizzo",
    price: "5,000 IQD",
    category: "Rizzo",
    image: "https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Shawarma Rizzo",
    price: "5,000 IQD",
    category: "Rizzo",
    image: "https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Cheese Rizzo",
    price: "6,000 IQD",
    category: "Rizzo",
    image: "https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Double Rizzo",
    price: "7,000 IQD",
    category: "Rizzo",
    image: "https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop"
  },
  // Burgers
  {
    name: "Chicken Burger",
    price: "2,500 IQD",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Chicken Cheese Burger",
    price: "3,000 IQD",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Beef Burger",
    price: "3,500 IQD",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Beef Cheese Burger",
    price: "4,000 IQD",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800&auto=format&fit=crop"
  },
  // Sauces
  {
    name: "Small Rizzo Sauce",
    price: "500 IQD",
    category: "Sauces",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Small Crispy Sauce",
    price: "500 IQD",
    category: "Sauces",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Small BBQ Sauce",
    price: "500 IQD",
    category: "Sauces",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Small Hot Sauce",
    price: "500 IQD",
    category: "Sauces",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop"
  },
  // Fries & Potatoes
  {
    name: "Double Bread Fries",
    price: "2,000 IQD",
    category: "Fries & Potatoes",
    image: "https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Samoon Fries",
    price: "2,000 IQD",
    category: "Fries & Potatoes",
    image: "https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Italian Swiss Fries",
    price: "3,000 IQD",
    category: "Fries & Potatoes",
    image: "https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Cheese Funker Plate",
    price: "3,000 IQD",
    category: "Fries & Potatoes",
    image: "https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Medium Funker Plate",
    price: "2,000 IQD",
    category: "Fries & Potatoes",
    image: "https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Large Funker Plate",
    price: "3,000 IQD",
    category: "Fries & Potatoes",
    image: "https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop"
  },
  // Appetizers & Salads
  {
    name: "Fattoush",
    price: "3,500 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Tabbouleh",
    price: "3,500 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Arugula Salad",
    price: "3,500 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Hummus",
    price: "3,000 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Baba Ganoush",
    price: "3,000 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Garlic Plate",
    price: "500 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Coleslaw Plate",
    price: "2,500 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Macaroni Plate",
    price: "2,000 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Mixed Vegetables Plate",
    price: "2,000 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Spicy Bread",
    price: "1,000 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Spicy Cheese Bread",
    price: "2,000 IQD",
    category: "Appetizers & Salads",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop"
  },
  // Chicken Meals
  {
    name: "Grilled Chicken with Rizzo (Full)",
    price: "12,000 IQD",
    category: "Chicken Meals",
    image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Half Chicken Roast with Rizzo",
    price: "6,000 IQD",
    category: "Chicken Meals",
    image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "4 Piece Broasted Meal",
    price: "10,000 IQD",
    category: "Chicken Meals",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "8 Piece Broasted Meal",
    price: "19,000 IQD",
    category: "Chicken Meals",
    image: "https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop"
  },
  // Drinks
  {
    name: "Pepsi Can",
    price: "500 IQD",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Pepsi Medium",
    price: "750 IQD",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Pepsi Family",
    price: "1,250 IQD",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Rani Juice",
    price: "500 IQD",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Laban",
    price: "500 IQD",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Espresso",
    price: "2,000 IQD",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Tea",
    price: "500 IQD",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Water",
    price: "500 IQD",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=800&auto=format&fit=crop"
  }
];
function OrderStatusTracker({
  orderId
}) {
  const {
    data: order
  } = useSuspenseQuery(convexQuery(api.orders.getOrder, {
    id: orderId
  }));
  if (!order) return null;
  return /* @__PURE__ */ jsxs("div", { className: "mt-4 p-4 border border-orange-600/30 bg-orange-600/10 rounded-lg text-left w-full shadow-[0_0_15px_rgba(234,88,12,0.1)]", children: [
    /* @__PURE__ */ jsx("h4", { className: "text-orange-500 font-black uppercase text-xs tracking-widest mb-2 text-center", children: "Order Tracker" }),
    order.estimatedTime ? /* @__PURE__ */ jsxs("p", { className: "text-white font-bold text-sm text-center", children: [
      "Estimated wait time: ",
      /* @__PURE__ */ jsx("span", { className: "text-orange-500 text-lg block mt-1", children: order.estimatedTime })
    ] }) : /* @__PURE__ */ jsx("p", { className: "text-white/60 text-xs font-bold uppercase tracking-widest text-center animate-pulse", children: "Awaiting kitchen confirmation..." })
  ] });
}
function HomePage() {
  const [language, setLanguage] = useState("en");
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderStatus, setOrderStatus] = useState("idle");
  const [submittedOrderId, setSubmittedOrderId] = useState(null);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    tableNumber: ""
  });
  const [orderNote, setOrderNote] = useState("");
  const [checkoutError, setCheckoutError] = useState("");
  const createOrder = useMutation(api.orders.create);
  const {
    data: stats
  } = useSuspenseQuery(convexQuery(api.orders.getPublicStats, {}));
  const t = translations[language];
  const isRtl = language !== "en";
  const categories = useMemo(() => ["all", ...Array.from(new Set(menuItems.map((item) => item.category)))], []);
  const filteredItems = activeCategory === "all" ? menuItems : menuItems.filter((item) => item.category === activeCategory);
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) {
        return prev.map((i) => i.name === item.name ? {
          ...i,
          quantity: i.quantity + 1
        } : i);
      }
      return [...prev, {
        ...item,
        quantity: 1
      }];
    });
    setIsCartOpen(true);
    setIsCheckingOut(false);
    setOrderStatus("idle");
    setCheckoutError("");
  };
  const removeFromCart = (name) => {
    setCart((prev) => prev.filter((i) => i.name !== name));
  };
  const updateQuantity = (name, delta) => {
    setCart((prev) => prev.map((i) => {
      if (i.name === name) {
        return {
          ...i,
          quantity: Math.max(1, i.quantity + delta)
        };
      }
      return i;
    }));
  };
  const cartTotal = cart.reduce((acc, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, "")) || 0;
    return acc + price * item.quantity;
  }, 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.tableNumber) return;
    setCheckoutError("");
    setOrderStatus("submitting");
    try {
      const orderId = await createOrder({
        customerName: customerInfo.name,
        tableNumber: customerInfo.tableNumber,
        items: cart.map((i) => ({
          name: i.name,
          quantity: i.quantity,
          price: i.price
        })),
        totalPrice: cartTotal,
        note: orderNote.trim() ? orderNote.trim() : null
      });
      setSubmittedOrderId(orderId);
      setOrderStatus("success");
      setCart([]);
      setOrderNote("");
    } catch (error) {
      console.error(error);
      setCheckoutError(error.message || "Failed to place order.");
      setOrderStatus("idle");
    }
  };
  return /* @__PURE__ */ jsxs("div", { dir: isRtl ? "rtl" : "ltr", className: "min-h-screen bg-black text-white font-sans selection:bg-orange-500 selection:text-black", children: [
    /* @__PURE__ */ jsx("nav", { className: "fixed top-0 w-full z-50 bg-black/85 backdrop-blur-md border-b border-white/10", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 md:gap-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("img", { src: "/logo.png", alt: "Spicy Chicken", className: "h-8 md:h-10 object-contain" }),
          /* @__PURE__ */ jsx("span", { className: "text-xl sm:text-2xl font-black tracking-tight text-orange-600", children: "SPICY CHICKEN" })
        ] }),
        stats.pendingCount > 0 && /* @__PURE__ */ jsx("div", { className: "hidden sm:flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-2 py-1 md:px-3 md:py-1 rounded-full", children: /* @__PURE__ */ jsxs("span", { className: "text-[8px] md:text-[10px] font-black uppercase tracking-widest text-orange-500", children: [
          stats.pendingCount,
          " ",
          t.pendingBadge
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hidden md:flex space-x-8 font-bold uppercase tracking-widest text-sm", children: [
        /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-orange-500 transition-colors", children: t.home }),
        /* @__PURE__ */ jsx("a", { href: "#menu", className: "hover:text-orange-500 transition-colors", children: t.menu }),
        /* @__PURE__ */ jsx("a", { href: "#about", className: "hover:text-orange-500 transition-colors", children: t.about }),
        /* @__PURE__ */ jsx("a", { href: "#contact", className: "hover:text-orange-500 transition-colors", children: t.contact })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 border border-white/20 px-3 py-2 hidden md:flex", children: [
          /* @__PURE__ */ jsx("label", { className: "text-[10px] uppercase font-bold text-white/60", children: t.language }),
          /* @__PURE__ */ jsxs("select", { value: language, onChange: (e) => setLanguage(e.target.value), className: "bg-transparent text-xs font-bold uppercase outline-none", children: [
            /* @__PURE__ */ jsx("option", { value: "en", className: "text-black", children: "English" }),
            /* @__PURE__ */ jsx("option", { value: "ar", className: "text-black", children: "العربية" }),
            /* @__PURE__ */ jsx("option", { value: "ku", className: "text-black", children: "کوردی" })
          ] })
        ] }),
        submittedOrderId && /* @__PURE__ */ jsx("button", { onClick: () => setIsTrackerOpen(true), className: "bg-zinc-900 border border-orange-600/50 text-orange-500 px-3 md:px-5 py-2 font-black uppercase text-[10px] md:text-xs tracking-widest hover:bg-orange-600/10 transition-all flex items-center gap-2 whitespace-nowrap", children: language === "ar" ? "تتبع" : language === "ku" ? "بەدواداچوون" : "Track" }),
        /* @__PURE__ */ jsxs("button", { onClick: () => {
          setIsCartOpen(true);
          setIsCheckingOut(false);
          setOrderStatus("idle");
        }, className: "bg-orange-600 text-white px-3 md:px-5 py-2 font-black uppercase text-[10px] md:text-xs tracking-widest hover:bg-orange-500 transition-all flex items-center gap-2 relative shadow-[0_0_15px_rgba(234,88,12,0.5)] whitespace-nowrap", children: [
          t.cart,
          cartCount > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -top-2 -right-2 bg-white text-black w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-black", children: cartCount })
        ] })
      ] })
    ] }) }),
    isTrackerOpen && submittedOrderId && /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm", onClick: () => setIsTrackerOpen(false), children: /* @__PURE__ */ jsxs("div", { className: "bg-zinc-950 border border-orange-600/30 p-6 md:p-8 max-w-sm w-full relative shadow-[0_0_30px_rgba(234,88,12,0.2)]", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsx("button", { onClick: () => setIsTrackerOpen(false), className: "absolute top-4 right-4 text-white/40 hover:text-white font-black text-xs uppercase tracking-widest", children: "Close" }),
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-6", children: [
        /* @__PURE__ */ jsx("div", { className: "text-4xl mb-4", children: "🔥" }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black uppercase tracking-tight text-orange-600", children: "Your Order" })
      ] }),
      /* @__PURE__ */ jsx(React.Suspense, { fallback: /* @__PURE__ */ jsx("div", { className: "text-xs text-white/40 uppercase font-bold tracking-widest text-center animate-pulse", children: "Loading tracker..." }), children: /* @__PURE__ */ jsx(OrderStatusTracker, { orderId: submittedOrderId }) })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: `fixed inset-0 z-[100] transition-opacity duration-300 ${isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`, children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-black/60 backdrop-blur-sm", onClick: () => setIsCartOpen(false) }),
      /* @__PURE__ */ jsxs("div", { className: `absolute right-0 top-0 h-full w-full sm:w-[400px] max-w-full bg-zinc-950 border-l border-white/10 p-6 md:p-8 transform transition-transform duration-500 flex flex-col ${isCartOpen ? "translate-x-0" : "translate-x-full"}`, children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center mb-8", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-3xl font-black tracking-tight text-orange-600", children: orderStatus === "success" ? t.orderSent : isCheckingOut ? t.checkout : t.bagTitle }),
          /* @__PURE__ */ jsx("button", { onClick: () => setIsCartOpen(false), className: "text-white/50 hover:text-white font-bold uppercase text-xs tracking-widest", children: "Close" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto space-y-6 pr-4 custom-scrollbar", children: orderStatus === "success" ? /* @__PURE__ */ jsxs("div", { className: "h-full flex flex-col items-center justify-center text-center gap-6", children: [
          /* @__PURE__ */ jsx("div", { className: "text-6xl", children: "🔥" }),
          /* @__PURE__ */ jsx("h3", { className: "text-2xl font-black tracking-tight", children: t.orderSent }),
          /* @__PURE__ */ jsx("p", { className: "text-white/50 font-bold uppercase tracking-widest text-xs leading-relaxed", children: t.orderSuccessBody }),
          submittedOrderId && /* @__PURE__ */ jsx(React.Suspense, { fallback: /* @__PURE__ */ jsx("div", { className: "text-xs text-white/40 uppercase font-bold tracking-widest mt-4", children: "Loading tracker..." }), children: /* @__PURE__ */ jsx(OrderStatusTracker, { orderId: submittedOrderId }) }),
          /* @__PURE__ */ jsx("button", { onClick: () => setIsCartOpen(false), className: "mt-4 border-2 border-orange-600 text-orange-600 px-8 py-3 font-black uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all shadow-[0_0_15px_rgba(234,88,12,0.2)]", children: t.keepBrowsing })
        ] }) : isCheckingOut ? /* @__PURE__ */ jsxs("form", { id: "checkout-form", onSubmit: handleCheckout, className: "space-y-5", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-white/40", children: t.fullName }),
            /* @__PURE__ */ jsx("input", { required: true, type: "text", value: customerInfo.name, onChange: (e) => setCustomerInfo({
              ...customerInfo,
              name: e.target.value
            }), className: "w-full bg-white/5 border border-white/10 p-4 font-bold placeholder:text-white/10 focus:border-orange-600 outline-none transition-colors text-white focus:shadow-[0_0_15px_rgba(234,88,12,0.2)]" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-white/40", children: t.tableNumber }),
            /* @__PURE__ */ jsx("input", { required: true, type: "text", inputMode: "numeric", pattern: "\\d*", value: customerInfo.tableNumber, onChange: (e) => {
              const val = e.target.value.replace(/\D/g, "");
              if (val === "" || parseInt(val, 10) >= 1 && parseInt(val, 10) <= 24) {
                setCustomerInfo({
                  ...customerInfo,
                  tableNumber: val
                });
              }
            }, onKeyDown: (e) => {
              if (e.key === "e" || e.key === "E" || e.key === "-" || e.key === ".") {
                e.preventDefault();
              }
            }, className: "w-full bg-white/5 border border-white/10 p-4 font-bold placeholder:text-white/10 focus:border-orange-600 outline-none transition-colors text-white focus:shadow-[0_0_15px_rgba(234,88,12,0.2)]" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-white/40", children: t.foodNote }),
            /* @__PURE__ */ jsx("textarea", { value: orderNote, onChange: (e) => setOrderNote(e.target.value), placeholder: t.notePlaceholder, rows: 3, className: "w-full resize-none bg-white/5 border border-white/10 p-4 font-semibold placeholder:text-white/25 focus:border-orange-600 outline-none transition-colors text-white focus:shadow-[0_0_15px_rgba(234,88,12,0.2)]" })
          ] }),
          /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setIsCheckingOut(false), className: "text-white/30 hover:text-white font-bold uppercase text-[10px] tracking-[0.2em] transition-colors text-left", children: t.backToBag })
        ] }) : cart.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "h-full flex flex-col items-center justify-center text-center opacity-40 gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "text-6xl text-orange-500/50", children: "🍗" }),
          /* @__PURE__ */ jsx("p", { className: "font-bold uppercase tracking-widest text-sm", children: t.emptyBag })
        ] }) : cart.map((item) => {
          const translatedName = language === "en" ? item.name : foodTranslations[item.name]?.[language] || item.name;
          return /* @__PURE__ */ jsxs("div", { className: "flex gap-4 items-center group", children: [
            /* @__PURE__ */ jsx("div", { className: "w-20 h-20 bg-white/5 border border-white/10 shrink-0 overflow-hidden rounded-md", children: /* @__PURE__ */ jsx("img", { src: item.image, className: "w-full h-full object-cover opacity-80", alt: translatedName }) }),
            /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsx("h3", { className: "font-black uppercase text-sm tracking-tight", children: translatedName }),
              /* @__PURE__ */ jsx("p", { className: "text-orange-500 font-bold text-xs", children: item.price }),
              /* @__PURE__ */ jsx("div", { className: "flex items-center gap-4 mt-2", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center border border-white/10 bg-white/5", children: [
                /* @__PURE__ */ jsx("button", { onClick: () => updateQuantity(item.name, -1), className: "px-2 py-1 hover:bg-white/10 transition-colors", children: "-" }),
                /* @__PURE__ */ jsx("span", { className: "px-3 text-xs font-bold", children: item.quantity }),
                /* @__PURE__ */ jsx("button", { onClick: () => updateQuantity(item.name, 1), className: "px-2 py-1 hover:bg-white/10 transition-colors", children: "+" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsx("button", { onClick: () => removeFromCart(item.name), className: "text-white/20 hover:text-orange-500 transition-colors text-xs font-black uppercase", children: "Remove" })
          ] }, item.name);
        }) }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8 pt-8 border-t border-white/10 space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-end", children: [
            /* @__PURE__ */ jsx("span", { className: "text-white/40 font-bold uppercase text-xs tracking-widest", children: t.total }),
            /* @__PURE__ */ jsxs("span", { className: "text-3xl font-black text-orange-600", children: [
              cartTotal.toLocaleString(),
              " IQD"
            ] })
          ] }),
          orderNote.trim() && !isCheckingOut && /* @__PURE__ */ jsxs("p", { className: "text-[11px] text-white/60 border border-white/10 p-3 bg-white/5", children: [
            /* @__PURE__ */ jsxs("strong", { children: [
              t.notePreview,
              ":"
            ] }),
            " ",
            orderNote
          ] }),
          checkoutError && /* @__PURE__ */ jsx("div", { className: "bg-red-500/20 border border-red-500/50 p-3 text-red-400 text-xs font-bold rounded-sm", children: checkoutError }),
          orderStatus !== "success" && /* @__PURE__ */ jsx("button", { type: "button", disabled: cart.length === 0 || orderStatus === "submitting", onClick: (e) => {
            if (!isCheckingOut) {
              setIsCheckingOut(true);
            } else {
              const form = document.getElementById("checkout-form");
              if (form && form.checkValidity()) {
                handleCheckout(e);
              } else if (form) {
                form.reportValidity();
              }
            }
          }, className: "w-full bg-orange-600 text-white py-4 font-black uppercase tracking-widest hover:bg-orange-500 transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(234,88,12,0.4)]", children: orderStatus === "submitting" ? t.sending : isCheckingOut ? t.confirmOrder : t.checkoutNow })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "relative h-screen flex items-center justify-center overflow-hidden bg-zinc-950", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 z-0", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-zinc-950 via-black/40 to-zinc-950 z-10" }),
        /* @__PURE__ */ jsx("img", { src: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=2000&auto=format&fit=crop", className: "w-full h-full object-cover opacity-30 mix-blend-overlay", alt: "Hero background" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 z-10 pointer-events-none overflow-hidden", children: Array.from({
        length: 25
      }).map((_, i) => /* @__PURE__ */ jsx("div", { className: "absolute w-1.5 h-1.5 bg-orange-500 rounded-full blur-[1px] animate-float-logo", style: {
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${3 + Math.random() * 4}s`,
        opacity: Math.random() * 0.8 + 0.2
      } }, i)) }),
      /* @__PURE__ */ jsxs("div", { className: "relative z-20 text-center px-4 flex flex-col items-center", children: [
        /* @__PURE__ */ jsx("div", { className: "animate-float-logo", children: /* @__PURE__ */ jsx("img", { src: "/logo.png", alt: "Spicy Chicken Logo", className: "w-64 md:w-96 mx-auto drop-shadow-[0_0_35px_rgba(234,88,12,0.8)]" }) }),
        /* @__PURE__ */ jsx("p", { className: "mt-8 text-xl md:text-2xl font-bold uppercase tracking-[0.2em] text-orange-100 drop-shadow-md", children: t.heroTagline }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-white/60 font-semibold", children: t.browseAsGuest }),
        /* @__PURE__ */ jsxs("div", { className: "mt-12 flex flex-col md:flex-row gap-6 justify-center w-full max-w-lg", children: [
          /* @__PURE__ */ jsx("a", { href: "#menu", className: "bg-orange-600 text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-orange-500 transition-all text-sm shadow-[0_0_25px_rgba(234,88,12,0.6)] rounded-sm flex-1", children: t.exploreMenu }),
          /* @__PURE__ */ jsx("a", { href: "#contact", className: "border-2 border-white/20 bg-black/40 backdrop-blur-sm text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all text-sm rounded-sm flex-1", children: t.findUs })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6 md:gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-orange-500 font-black uppercase tracking-widest text-sm", children: t.specialties }),
          /* @__PURE__ */ jsx("h2", { className: "text-5xl md:text-7xl font-black uppercase tracking-tight mt-2 drop-shadow-[0_0_15px_rgba(234,88,12,0.2)]", children: t.sectionTitle })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex gap-4 overflow-x-auto w-full md:w-auto pb-4 md:pb-0 no-scrollbar", children: categories.map((cat) => {
          const translatedCat = language === "en" ? cat : categoryTranslations[cat]?.[language] || cat;
          return /* @__PURE__ */ jsx("button", { onClick: () => setActiveCategory(cat), className: `px-4 py-2 font-bold text-xs uppercase tracking-widest border transition-all whitespace-nowrap rounded-full ${activeCategory === cat ? "bg-orange-600 border-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.4)]" : "bg-white/5 border-white/10 hover:border-orange-600/50 hover:bg-white/10"}`, children: cat === "all" ? t.allCategory : translatedCat }, cat);
        }) })
      ] }),
      /* @__PURE__ */ jsx("div", { id: "menu", className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: filteredItems.map((item) => {
        const translatedName = language === "en" ? item.name : foodTranslations[item.name]?.[language] || item.name;
        const translatedCategory = language === "en" ? item.category : categoryTranslations[item.category]?.[language] || item.category;
        return /* @__PURE__ */ jsxs("div", { className: "group relative bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(234,88,12,0.4)] hover:border-orange-600/50 flex flex-col", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-1000 transform -translate-x-full group-hover:translate-x-full pointer-events-none" }),
          /* @__PURE__ */ jsxs("div", { className: "aspect-[4/3] overflow-hidden shrink-0 relative", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10 opacity-60 mix-blend-multiply" }),
            /* @__PURE__ */ jsx("img", { src: item.image, alt: translatedName, className: "w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "p-4 md:p-6 flex-1 flex flex-col relative z-20", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start mb-2 gap-2", children: [
              /* @__PURE__ */ jsx("h3", { className: "text-lg md:text-xl font-black uppercase tracking-tight leading-tight", children: translatedName }),
              /* @__PURE__ */ jsx("span", { className: "text-orange-500 font-bold shrink-0 text-sm md:text-base", children: item.price })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "mt-auto", children: /* @__PURE__ */ jsx("button", { type: "button", onClick: (e) => {
              e.stopPropagation();
              e.preventDefault();
              addToCart(item);
            }, className: "w-full mt-4 py-3 bg-white/5 border border-white/10 rounded-sm font-black uppercase text-[10px] md:text-xs tracking-widest hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all active:scale-95 relative z-30 cursor-pointer shadow-sm hover:shadow-[0_0_15px_rgba(234,88,12,0.5)]", children: t.addToCart }) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "absolute top-4 left-4 bg-orange-600/90 backdrop-blur-sm text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest z-20 rounded-full shadow-[0_0_10px_rgba(234,88,12,0.3)] border border-white/10", children: translatedCategory })
        ] }, item.name);
      }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { id: "about", className: "py-24 bg-zinc-900 text-white overflow-hidden relative border-y border-white/5", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-[800px] h-[800px] bg-orange-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "text-5xl md:text-7xl font-black uppercase tracking-tight leading-none mb-8 drop-shadow-[0_0_15px_rgba(234,88,12,0.3)] text-transparent bg-clip-text bg-gradient-to-br from-white to-orange-200", children: t.aboutTitle }),
          /* @__PURE__ */ jsx("p", { className: "text-xl font-bold leading-relaxed mb-8 text-white/80", children: t.aboutBody }),
          /* @__PURE__ */ jsx("button", { className: "bg-orange-600 text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-orange-500 transition-all rounded-sm shadow-[0_0_20px_rgba(234,88,12,0.4)]", children: t.learnStory })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-orange-600/20 rounded-2xl blur-[40px] transform rotate-6 scale-95" }),
          /* @__PURE__ */ jsx("img", { src: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop", alt: "Restaurant interior", className: "w-full rounded-2xl shadow-2xl relative z-10 border border-white/10" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("footer", { id: "contact", className: "bg-zinc-950 py-24", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
            /* @__PURE__ */ jsx("img", { src: "/logo.png", alt: "Spicy Chicken", className: "h-10 object-contain grayscale opacity-80" }),
            /* @__PURE__ */ jsx("span", { className: "text-3xl font-black tracking-tight text-white/80", children: "SPICY CHICKEN" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-white/50 max-w-sm mb-8 leading-relaxed font-bold", children: t.heroTagline })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "font-black uppercase tracking-widest text-sm mb-8 text-orange-500", children: t.location }),
          /* @__PURE__ */ jsxs("p", { className: "text-white/60 leading-relaxed font-bold", children: [
            "123 Fire Street",
            /* @__PURE__ */ jsx("br", {}),
            "Downtown District",
            /* @__PURE__ */ jsx("br", {}),
            "SC 54321"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "font-black uppercase tracking-widest text-sm mb-8 text-orange-500", children: t.hours }),
          /* @__PURE__ */ jsxs("p", { className: "text-white/60 leading-relaxed font-bold", children: [
            "Mon - Thu: 11am - 12am",
            /* @__PURE__ */ jsx("br", {}),
            "Fri - Sat: 11am - 2am",
            /* @__PURE__ */ jsx("br", {}),
            "Sun: 12pm - 12am"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/30", children: [
        /* @__PURE__ */ jsx("p", { children: "© 2026 SPICY CHICKEN RESTAURANT. ALL RIGHTS RESERVED." }),
        /* @__PURE__ */ jsx("div", { className: "flex gap-8", children: /* @__PURE__ */ jsx(Link, { to: "/admin", className: "hover:text-orange-500 transition-colors", children: t.staffLogin }) })
      ] })
    ] })
  ] });
}
export {
  HomePage as component
};
