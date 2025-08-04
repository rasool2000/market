import React from 'react';
import { useStore } from '../context/StoreContext';
import { sanitizeHTML } from '../utils/sanitizer';

const PrivacyPolicyView: React.FC = () => {
  const { storeAppearance } = useStore();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            {storeAppearance.privacyPolicyTitle || 'سياسة الخصوصية'}
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            <div dangerouslySetInnerHTML={{ 
              __html: sanitizeHTML(storeAppearance.privacyPolicyContent || `
                <h2 class="text-xl font-semibold mb-4">جمع المعلومات</h2>
                <p class="mb-4">نحن نجمع المعلومات التي تقدمها لنا مباشرة عند إنشاء حساب أو إجراء عملية شراء.</p>
                
                <h2 class="text-xl font-semibold mb-4">استخدام المعلومات</h2>
                <p class="mb-4">نستخدم المعلومات التي نجمعها لتقديم وتحسين خدماتنا ومعالجة المعاملات.</p>
                
                <h2 class="text-xl font-semibold mb-4">حماية المعلومات</h2>
                <p class="mb-4">نحن ملتزمون بحماية معلوماتك الشخصية ونتخذ تدابير أمنية مناسبة.</p>
                
                <h2 class="text-xl font-semibold mb-4">الاتصال بنا</h2>
                <p class="mb-4">إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى الاتصال بنا.</p>
              `
            }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyView;