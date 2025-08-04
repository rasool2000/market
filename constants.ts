
import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'هاتف ذكي متطور',
    description: 'هاتف ذكي بمواصفات عالية وكاميرا متقدمة',
    price: 599.99,
    category: 'إلكترونيات',
    imageUrl: 'https://via.placeholder.com/300x300?text=هاتف+ذكي',
    rating: 4.5,
    reviewCount: 128,
    specs: {
      'الشاشة': '6.1 بوصة',
      'المعالج': 'A15 Bionic',
      'الذاكرة': '128GB',
      'الكاميرا': '12MP'
    },
    colors: ['أسود', 'أبيض', 'أزرق'],
    sizes: []
  },
  {
    id: 2,
    name: 'سماعات لاسلكية',
    description: 'سماعات لاسلكية عالية الجودة مع إلغاء الضوضاء',
    price: 199.99,
    category: 'إكسسوارات',
    imageUrl: 'https://via.placeholder.com/300x300?text=سماعات',
    rating: 4.3,
    reviewCount: 89,
    specs: {
      'البطارية': '30 ساعة',
      'الاتصال': 'Bluetooth 5.0',
      'إلغاء الضوضاء': 'نعم'
    },
    colors: ['أسود', 'أبيض'],
    sizes: []
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    author: 'أحمد محمد',
    rating: 5,
    comment: 'منتج ممتاز وجودة عالية',
    date: '2023-11-15'
  },
  {
    id: 2,
    author: 'سارة أحمد',
    rating: 4,
    comment: 'جيد جداً ولكن يمكن تحسين التغليف',
    date: '2023-11-16'
  }
];
