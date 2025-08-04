import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

const OrderTrackingView: React.FC = () => {
  const { orders, storeAppearance } = useStore();
  const [orderNumber, setOrderNumber] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<any>(null);
  const [notFound, setNotFound] = useState(false);

  const trackOrder = () => {
    const order = orders.find(o => o.id.toString() === orderNumber);
    if (order) {
      setTrackedOrder(order);
      setNotFound(false);
    } else {
      setTrackedOrder(null);
      setNotFound(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            {storeAppearance.orderTrackingTitle || 'تتبع طلبك'}
          </h1>
          
          <div className="max-w-md mx-auto mb-8">
            <div className="flex gap-2">
              <input
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="أدخل رقم الطلب"
                className="flex-1 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={trackOrder}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
              >
                تتبع
              </button>
            </div>
          </div>

          {notFound && (
            <div className="text-center text-red-600 mb-4">
              لم يتم العثور على طلب بهذا الرقم
            </div>
          )}

          {trackedOrder && (
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">تفاصيل الطلب #{trackedOrder.id}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <p><strong>العميل:</strong> {trackedOrder.customer}</p>
                  <p><strong>التاريخ:</strong> {trackedOrder.date}</p>
                </div>
                <div>
                  <p><strong>المجموع:</strong> ${trackedOrder.total}</p>
                  <p><strong>الحالة:</strong> 
                    <span className={`ml-2 px-2 py-1 rounded text-sm ${
                      trackedOrder.status === 'مكتمل' ? 'bg-green-100 text-green-800' :
                      trackedOrder.status === 'قيد الشحن' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {trackedOrder.status}
                    </span>
                  </p>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className={`w-4 h-4 rounded-full ${trackedOrder.status ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`flex-1 h-1 ${trackedOrder.status === 'قيد المعالجة' || trackedOrder.status === 'قيد الشحن' || trackedOrder.status === 'مكتمل' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`w-4 h-4 rounded-full ${trackedOrder.status === 'قيد الشحن' || trackedOrder.status === 'مكتمل' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`flex-1 h-1 ${trackedOrder.status === 'مكتمل' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`w-4 h-4 rounded-full ${trackedOrder.status === 'مكتمل' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              </div>
              
              <div className="flex justify-between text-sm mt-2">
                <span>تم الطلب</span>
                <span>قيد الشحن</span>
                <span>تم التسليم</span>
              </div>
            </div>
          )}

          <div className="mt-8 text-gray-600">
            <div dangerouslySetInnerHTML={{ 
              __html: storeAppearance.orderTrackingContent || `
                <h3 class="text-lg font-semibold mb-4">كيفية تتبع طلبك:</h3>
                <ul class="list-disc list-inside space-y-2">
                  <li>أدخل رقم الطلب في الحقل أعلاه</li>
                  <li>اضغط على زر "تتبع" لعرض حالة طلبك</li>
                  <li>ستظهر لك تفاصيل الطلب والحالة الحالية</li>
                  <li>في حالة وجود مشكلة، تواصل معنا</li>
                </ul>
              `
            }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingView;