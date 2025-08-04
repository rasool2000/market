import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { showNotification } from '../utils/notifications';

interface AdminViewProps {
  navigateTo: (view: 'home' | 'products' | 'productDetail' | 'cart' | 'wishlist' | 'offers' | 'contact' | 'admin') => void;
}

const AdminView: React.FC<AdminViewProps> = () => {
  const { 
    storeAppearance, updateStoreAppearance
  } = useStore();
  
  const [activeTab, setActiveTab] = useState<'appearance'>('appearance');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">لوحة التحكم</h1>

      {activeTab === 'appearance' && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">تخصيص مظهر المتجر</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block mb-2">عنوان الصفحة الرئيسية:</label>
              <input 
                type="text" 
                value={storeAppearance.heroTitle || ''}
                onChange={(e) => updateStoreAppearance({heroTitle: e.target.value})}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <div>
              <label className="block mb-2">وصف الصفحة الرئيسية:</label>
              <textarea 
                value={storeAppearance.heroDescription || ''}
                onChange={(e) => updateStoreAppearance({heroDescription: e.target.value})}
                className="w-full p-2 border rounded"
                rows={3}
              />
            </div>
            
            <div>
              <label className="block mb-2">نص زر التسوق:</label>
              <input 
                type="text" 
                value={storeAppearance.heroButtonText || ''}
                onChange={(e) => updateStoreAppearance({heroButtonText: e.target.value})}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminView;