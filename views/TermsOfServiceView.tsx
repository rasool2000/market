import React from 'react';
import { useStore } from '../context/StoreContext';
import { sanitizeHTML } from '../utils/sanitizer';

const TermsOfServiceView: React.FC = () => {
  const { storeAppearance } = useStore();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            {storeAppearance.termsOfServiceTitle || 'شروط الاستخدام'}
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            <div dangerouslySetInnerHTML={{ 
              __html: sanitizeHTML(storeAppearance.termsOfServiceContent || `
                <h2 class="text-xl font-semibold mb-4">قبول الشروط</h2>
                <p class="mb-4">باستخدام هذا الموقع، فإنك توافق على الالتزام بهذه الشروط والأحكام.</p>
                
                <h2 class="text-xl font-semibold mb-4">استخدام الموقع</h2>
                <p class="mb-4">يجب استخدام الموقع للأغراض القانونية فقط وبطريقة لا تنتهك حقوق الآخرين.</p>
                
                <h2 class="text-xl font-semibold mb-4">المنتجات والأسعار</h2>
                <p class="mb-4">نحتفظ بالحق في تعديل الأسعار والمنتجات دون إشعار مسبق.</p>
                
                <h2 class="text-xl font-semibold mb-4">المسؤولية</h2>
                <p class="mb-4">لا نتحمل المسؤولية عن أي أضرار قد تنتج عن استخدام الموقع.</p>
              `
            }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServiceView;