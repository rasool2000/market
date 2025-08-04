import React from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

interface OffersViewProps {
  navigateTo: (view: 'home' | 'products' | 'productDetail' | 'cart' | 'wishlist', product?: Product | null) => void;
}

const OffersView: React.FC<OffersViewProps> = ({ navigateTo }) => {
  // استخدام المنتجات وإعدادات المظهر من سياق المتجر
  const { products, storeAppearance } = useStore();
  
  // اختيار المنتجات التي سيتم عرضها كعروض (يمكن تعديل المنطق حسب الحاجة)
  const offers = products.slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">{storeAppearance.offersTitle || 'العروض الخاصة'}</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">{storeAppearance.offersDescription || 'استفد من أفضل العروض والخصومات لدينا'}</p>
      </div>

      <div className="bg-gradient-to-r from-primary-light to-primary p-6 rounded-lg text-white mb-8">
        <h2 className="text-2xl font-bold mb-2">{storeAppearance.seasonalOffersTitle || 'خصومات موسمية'}</h2>
        <p className="mb-4">{storeAppearance.seasonalOffersDescription || 'استمتع بخصومات تصل إلى 50% على مجموعة مختارة من المنتجات'}</p>
        <div className="text-sm">{storeAppearance.offerValidUntil || 'العرض ساري حتى نهاية الشهر'}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.length > 0 ? (
          offers.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => navigateTo('productDetail', product)} 
            />
          ))
        ) : (
          <div className="col-span-3 text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">لا توجد عروض حالية. قم بإضافة منتجات من لوحة التحكم.</p>
          </div>
        )}
      </div>

      <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mt-8">
        <h2 className="text-xl font-bold mb-2">اشترك في نشرتنا الإخبارية</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">كن أول من يعلم بالعروض الجديدة والخصومات الحصرية</p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input 
            type="email" 
            placeholder="أدخل بريدك الإلكتروني" 
            className="flex-grow p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
          />
          <button className="bg-primary hover:bg-primary-dark text-white py-2 px-4 rounded-md transition-colors">
            اشترك
          </button>
        </div>
      </div>
    </div>
  );
};

export default OffersView;