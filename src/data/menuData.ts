import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // Burgers
  {
    id: '1',
    name: 'Classic Burger',
    description: 'Beef patty with lettuce, tomato, onion, and special sauce',
    price: 12.99,
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'burgers'
  },
  {
    id: '2',
    name: 'Cheese Burger',
    description: 'Classic burger with melted cheddar cheese',
    price: 14.99,
    image: 'https://images.pexels.com/photos/580612/pexels-photo-580612.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'burgers'
  },
  {
    id: '3',
    name: 'Spicy Chicken Burger',
    description: 'Grilled chicken breast with spicy mayo and jalapeños',
    price: 13.99,
    image: 'https://images.pexels.com/photos/2282532/pexels-photo-2282532.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'burgers',
    isSpicy: true
  },
  {
    id: '4',
    name: 'Veggie Burger',
    description: 'Plant-based patty with fresh vegetables',
    price: 11.99,
    image: 'https://images.pexels.com/photos/1565982/pexels-photo-1565982.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'burgers',
    isVegetarian: true
  },
  
  // Pizza
  {
    id: '5',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, tomato sauce, and basil',
    price: 16.99,
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'pizza',
    isVegetarian: true
  },
  {
    id: '6',
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni with mozzarella cheese',
    price: 18.99,
    image: 'https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'pizza'
  },
  {
    id: '7',
    name: 'Supreme Pizza',
    description: 'Pepperoni, sausage, peppers, mushrooms, and olives',
    price: 21.99,
    image: 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'pizza'
  },
  
  // Drinks
  {
    id: '8',
    name: 'Coca Cola',
    description: 'Classic refreshing cola drink',
    price: 2.99,
    image: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'drinks'
  },
  {
    id: '9',
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 4.99,
    image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'drinks'
  },
  {
    id: '10',
    name: 'Milkshake Vanilla',
    description: 'Creamy vanilla milkshake with whipped cream',
    price: 5.99,
    image: 'https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'drinks'
  },
  
  // Desserts
  {
    id: '11',
    name: 'Chocolate Brownie',
    description: 'Rich chocolate brownie with vanilla ice cream',
    price: 6.99,
    image: 'https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'desserts'
  },
  {
    id: '12',
    name: 'Apple Pie',
    description: 'Classic apple pie with cinnamon and caramel sauce',
    price: 5.99,
    image: 'https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'desserts'
  }
];

export const categories = [
  { id: 'all', name: 'All' },
  { id: 'burgers', name: 'Burgers' },
  { id: 'pizza', name: 'Pizza' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'desserts', name: 'Desserts' }
];