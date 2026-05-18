const fs = require('fs');
const path = './src/routes/index.tsx';
let content = fs.readFileSync(path, 'utf8');

const newMenuItems = `const menuItems: MenuItem[] = [
  // Shawarma
  { name: 'Lebanese Bread Shawarma', price: '1,250 IQD', category: 'Shawarma', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop' },
  { name: 'Saj Bread Shawarma', price: '1,500 IQD', category: 'Shawarma', image: 'https://images.unsplash.com/photo-1625938146369-adc83368bda7?q=80&w=800&auto=format&fit=crop' },
  { name: 'Double Shawarma', price: '2,000 IQD', category: 'Shawarma', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop' },
  { name: 'Spicy Shawarma', price: '3,000 IQD', category: 'Shawarma', image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=800&auto=format&fit=crop' },
  { name: 'Samoon Shawarma', price: '2,000 IQD', category: 'Shawarma', image: 'https://images.unsplash.com/photo-1625938146369-adc83368bda7?q=80&w=800&auto=format&fit=crop' },
  { name: 'Italian Shawarma', price: '3,500 IQD', category: 'Shawarma', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop' },
  
  // Shawarma Meals
  { name: 'Arabic Shawarma Meal', price: '3,500 IQD', category: 'Shawarma Meals', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop' },
  { name: 'Double Arabic Shawarma Meal', price: '5,000 IQD', category: 'Shawarma Meals', image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=800&auto=format&fit=crop' },
  { name: 'Italian Shawarma Meal', price: '7,000 IQD', category: 'Shawarma Meals', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop' },
  { name: 'Shawarma Slices Meal', price: '7,000 IQD', category: 'Shawarma Meals', image: 'https://images.unsplash.com/photo-1625938146369-adc83368bda7?q=80&w=800&auto=format&fit=crop' },
  { name: '2 Pieces Shawarma', price: '8,000 IQD', category: 'Shawarma Meals', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop' },
  { name: '4 Pieces Shawarma', price: '11,000 IQD', category: 'Shawarma Meals', image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=800&auto=format&fit=crop' },
  { name: '15 Pieces Shawarma (Family)', price: '15,000 IQD', category: 'Shawarma Meals', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop' },

  // Western Sandwiches
  { name: 'Crispy', price: '4,500 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Zinger', price: '4,500 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Scallop', price: '4,500 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop' },
  { name: 'Fajita', price: '4,500 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Franchise', price: '4,500 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Mexican', price: '4,500 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Supreme', price: '4,500 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Steak (Meat)', price: '6,000 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop' },
  { name: 'Shish Tawook', price: '5,000 IQD', category: 'Western Sandwiches', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop' },

  // Western Meals
  { name: 'Crispy Meal', price: '8,000 IQD', category: 'Western Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Zinger Meal', price: '8,000 IQD', category: 'Western Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Scallop Meal', price: '8,000 IQD', category: 'Western Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Fajita Meal', price: '8,000 IQD', category: 'Western Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Franchise Meal', price: '8,000 IQD', category: 'Western Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Mexican Meal', price: '8,000 IQD', category: 'Western Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },

  // Rice
  { name: 'Classic Rice', price: '5,000 IQD', category: 'Rice', image: 'https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop' },
  { name: 'BBQ Rice', price: '5,000 IQD', category: 'Rice', image: 'https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop' },
  { name: 'Herb Rice', price: '5,000 IQD', category: 'Rice', image: 'https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop' },
  { name: 'Shawarma Rice', price: '5,000 IQD', category: 'Rice', image: 'https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop' },
  { name: 'Cheese Rice', price: '6,000 IQD', category: 'Rice', image: 'https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop' },
  { name: 'Double Rice', price: '7,000 IQD', category: 'Rice', image: 'https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=800&auto=format&fit=crop' },

  // Burgers
  { name: 'Chicken Burger', price: '2,500 IQD', category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop' },
  { name: 'Chicken Cheese Burger', price: '3,000 IQD', category: 'Burgers', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800&auto=format&fit=crop' },
  { name: 'Beef Burger', price: '3,500 IQD', category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop' },
  { name: 'Beef Cheese Burger', price: '4,000 IQD', category: 'Burgers', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800&auto=format&fit=crop' },

  // Sauces
  { name: 'Small Rice Sauce', price: '500 IQD', category: 'Sauces', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop' },
  { name: 'Small Crispy Sauce', price: '500 IQD', category: 'Sauces', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop' },
  { name: 'Small BBQ Sauce', price: '500 IQD', category: 'Sauces', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop' },
  { name: 'Small Hot Sauce', price: '500 IQD', category: 'Sauces', image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772dc?q=80&w=800&auto=format&fit=crop' },

  // Fries & Potatoes
  { name: 'Double Bread Fries', price: '2,000 IQD', category: 'Fries & Potatoes', image: 'https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop' },
  { name: 'Samoon Fries', price: '2,000 IQD', category: 'Fries & Potatoes', image: 'https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop' },
  { name: 'Italian Swiss Fries', price: '3,000 IQD', category: 'Fries & Potatoes', image: 'https://images.unsplash.com/photo-1576107222444-2dd0c5506041?q=80&w=800&auto=format&fit=crop' },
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
  { name: 'Grilled Chicken with Rice (Full)', price: '12,000 IQD', category: 'Chicken Meals', image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop' },
  { name: 'Half Chicken Roast with Rice', price: '6,000 IQD', category: 'Chicken Meals', image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop' },
  { name: '4 Piece Broasted Meal', price: '10,000 IQD', category: 'Chicken Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },
  { name: '8 Piece Broasted Meal', price: '19,000 IQD', category: 'Chicken Meals', image: 'https://images.unsplash.com/photo-1626082895617-2c6ad3dfdf9e?q=80&w=800&auto=format&fit=crop' },

  // Drinks
  { name: 'Pepsi Can', price: '500 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop' },
  { name: 'Pepsi Medium', price: '750 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop' },
  { name: 'Pepsi Family', price: '1,250 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop' },
  { name: 'Rani Juice', price: '500 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop' },
  { name: 'Laban', price: '500 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop' },
  { name: 'Espresso', price: '2,000 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop' },
  { name: 'Tea', price: '500 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop' },
  { name: 'Water', price: '500 IQD', category: 'Drinks', image: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=800&auto=format&fit=crop' }
]`;

const regex = /const menuItems: MenuItem\[\] = \[\s*\{[\s\S]*?\}\s*\]/m;
content = content.replace(regex, newMenuItems);
fs.writeFileSync(path, content);
console.log('Replaced menuItems!');
