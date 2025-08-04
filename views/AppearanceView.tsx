import React from 'react';
import { useStore } from '../context/StoreContext';
import { showNotification } from '../utils/notifications';

const AppearanceView: React.FC = () => {
  const { storeAppearance, updateStoreAppearance } = useStore();

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">تخصيص مظهر المتجر</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block mb-2 font-medium">عنوان الصفحة الرئيسية:</label>
          <input 
            type="text" 
            value={storeAppearance.heroTitle || ''}
            onChange={(e) => updateStoreAppearance({heroTitle: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="أحدث التشكيلات لعام {year}"
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">وصف الصفحة الرئيسية:</label>
          <textarea 
            value={storeAppearance.heroDescription || ''}
            onChange={(e) => updateStoreAppearance({heroDescription: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            rows={3}
            placeholder="اكتشف أفضل المنتجات..."
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">نص زر التسوق:</label>
          <input 
            type="text" 
            value={storeAppearance.heroButtonText || ''}
            onChange={(e) => updateStoreAppearance({heroButtonText: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="تسوق الآن"
          />
        </div>
        
        <h3 className="text-lg font-semibold mt-6 mb-4">نصوص صفحة العروض</h3>
        
        <div>
          <label className="block mb-2 font-medium">عنوان العروض الخاصة:</label>
          <input 
            type="text" 
            value={storeAppearance.offersTitle || ''}
            onChange={(e) => updateStoreAppearance({offersTitle: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="العروض الخاصة"
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">وصف العروض الخاصة:</label>
          <input 
            type="text" 
            value={storeAppearance.offersDescription || ''}
            onChange={(e) => updateStoreAppearance({offersDescription: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="استفد من أفضل العروض..."
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">عنوان الخصومات الموسمية:</label>
          <input 
            type="text" 
            value={storeAppearance.seasonalOffersTitle || ''}
            onChange={(e) => updateStoreAppearance({seasonalOffersTitle: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="خصومات موسمية"
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">وصف الخصومات الموسمية:</label>
          <textarea 
            value={storeAppearance.seasonalOffersDescription || ''}
            onChange={(e) => updateStoreAppearance({seasonalOffersDescription: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            rows={2}
            placeholder="استمتع بخصومات تصل إلى 50%..."
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">نص صلاحية العرض:</label>
          <input 
            type="text" 
            value={storeAppearance.offerValidUntil || ''}
            onChange={(e) => updateStoreAppearance({offerValidUntil: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="العرض ساري حتى نهاية الشهر"
          />
        </div>
        
        <h3 className="text-lg font-semibold mt-6 mb-4">الروابط السريعة</h3>
        
        <div>
          <label className="block mb-2 font-medium">عنوان سياسة الخصوصية:</label>
          <input 
            type="text" 
            value={storeAppearance.privacyPolicyTitle || ''}
            onChange={(e) => updateStoreAppearance({privacyPolicyTitle: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="سياسة الخصوصية"
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">محتوى سياسة الخصوصية:</label>
          <textarea 
            value={storeAppearance.privacyPolicyContent || ''}
            onChange={(e) => updateStoreAppearance({privacyPolicyContent: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            rows={8}
            placeholder="اكتب محتوى سياسة الخصوصية هنا..."
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">عنوان شروط الاستخدام:</label>
          <input 
            type="text" 
            value={storeAppearance.termsOfServiceTitle || ''}
            onChange={(e) => updateStoreAppearance({termsOfServiceTitle: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="شروط الاستخدام"
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">محتوى شروط الاستخدام:</label>
          <textarea 
            value={storeAppearance.termsOfServiceContent || ''}
            onChange={(e) => updateStoreAppearance({termsOfServiceContent: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            rows={8}
            placeholder="اكتب محتوى شروط الاستخدام هنا..."
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">عنوان سياسة الإرجاع:</label>
          <input 
            type="text" 
            value={storeAppearance.returnPolicyTitle || ''}
            onChange={(e) => updateStoreAppearance({returnPolicyTitle: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="سياسة الإرجاع"
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">محتوى سياسة الإرجاع:</label>
          <textarea 
            value={storeAppearance.returnPolicyContent || ''}
            onChange={(e) => updateStoreAppearance({returnPolicyContent: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            rows={8}
            placeholder="اكتب محتوى سياسة الإرجاع هنا..."
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">عنوان تتبع الطلب:</label>
          <input 
            type="text" 
            value={storeAppearance.orderTrackingTitle || ''}
            onChange={(e) => updateStoreAppearance({orderTrackingTitle: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="تتبع طلبك"
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">محتوى تتبع الطلب:</label>
          <textarea 
            value={storeAppearance.orderTrackingContent || ''}
            onChange={(e) => updateStoreAppearance({orderTrackingContent: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            rows={6}
            placeholder="اكتب محتوى صفحة تتبع الطلب هنا..."
          />
        </div>
        
        <div>
          <label className="block mb-2 font-medium">نص حقوق الطبع والنشر:</label>
          <input 
            type="text" 
            value={storeAppearance.copyrightText || ''}
            onChange={(e) => updateStoreAppearance({copyrightText: e.target.value})}
            className="w-full p-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            placeholder="© 2025 متجري. جميع الحقوق محفوظة"
          />
        </div>
        
        <button 
          onClick={() => showNotification('تم حفظ التغييرات بنجاح!', 'success')}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md mt-6"
        >
          حفظ التغييرات
        </button>
      </div>
    </div>
  );
};

export default AppearanceView;