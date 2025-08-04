import React from 'react';
import { useStore } from '../context/StoreContext';
import { sanitizeHTML } from '../utils/sanitizer';

const ReturnPolicyView: React.FC = () => {
  const { storeAppearance } = useStore();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            {storeAppearance.returnPolicyTitle || 'سياسة الإرجاع'}
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            <div dangerouslySetInnerHTML={{ 
              __html: sanitizeHTML(storeAppearance.returnPolicyContent || `
                <h2 class="text-xl font-semibold mb-4">مدة الإرجاع</h2>
                <p class="mb-4">يمكن إرجاع المنتجات خلال 30 يوماً من تاريخ الشراء.</p>
                
                <h2 class="text-xl font-semibold mb-4">شروط الإرجاع</h2>
                <p class="mb-4">يجب أن تكون المنتجات في حالتها الأصلية وغير مستخدمة مع العبوة الأصلية.</p>
                
                <h2 class="text-xl font-semibold mb-4">طريقة الإرجاع</h2>
                <p class="mb-4">تواصل معنا لبدء عملية الإرجاع وسنرشدك خلال الخطوات.</p>
                
                <h2 class="text-xl font-semibold mb-4">استرداد الأموال</h2>
                <p class="mb-4">سيتم استرداد المبلغ خلال 5-7 أيام عمل بعد استلام المنتج المرتجع.</p>
              `
            }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnPolicyView;