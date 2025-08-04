import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { sanitizeText, validateEmail, validatePhone } from '../utils/sanitizer';

interface CheckoutViewProps {
  navigateTo: (view: 'home' | 'products' | 'productDetail' | 'cart' | 'wishlist') => void;
  directProduct?: any;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ navigateTo, directProduct }) => {
  const { cart, clearCart, storeSettings, addOrder, addToCart } = useStore();
  
  // إذا كان هناك منتج مباشر، أضفه للسلة مرة واحدة فقط
  const [directProductAdded, setDirectProductAdded] = useState(false);
  
  React.useEffect(() => {
    if (directProduct && !directProductAdded) {
      addToCart(directProduct, 1, directProduct.colors[0] || 'N/A', directProduct.sizes[0] || 'N/A');
      setDirectProductAdded(true);
    }
  }, [directProduct, addToCart, directProductAdded]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    phone: '',
    paymentMethod: 'creditCard'
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  // حساب المجموع مع تحسين الأداء
  const { subtotal, shipping, total } = useMemo(() => {
    const sub = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const ship = cart.length > 0 ? storeSettings.shippingOptions[0]?.price || 0 : 0;
    return {
      subtotal: sub,
      shipping: ship,
      total: sub + ship
    };
  }, [cart, storeSettings.shippingOptions]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const sanitizedValue = sanitizeText(value);
    setFormData(prev => ({
      ...prev,
      [name]: sanitizedValue
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // التحقق من صحة البيانات
    if (!formData.name?.trim()) {
      alert('يرجى إدخال الاسم');
      return;
    }
    
    if (!validateEmail(formData.email || '')) {
      alert('يرجى إدخال بريد إلكتروني صحيح');
      return;
    }
    
    if (!validatePhone(formData.phone || '')) {
      alert('يرجى إدخال رقم هاتف صحيح');
      return;
    }
    
    // إنشاء طلب جديد
    addOrder({
      customer: formData.name,
      items: cart,
      total: total
    });
    
    // تفريغ السلة
    clearCart();
    
    // عرض رسالة التأكيد
    setOrderPlaced(true);
    
    // العودة إلى الصفحة الرئيسية بعد 3 ثوانٍ
    setTimeout(() => {
      navigateTo('home');
    }, 3000);
  };
  
  if (orderPlaced) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-500 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">تم تقديم طلبك بنجاح!</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">سيتم توجيهك إلى الصفحة الرئيسية خلال لحظات...</p>
      </div>
    );
  }
  
  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">سلة التسوق فارغة</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">يرجى إضافة منتجات إلى سلة التسوق قبل المتابعة إلى الدفع.</p>
        <button 
          onClick={() => navigateTo('products')}
          className="bg-primary hover:bg-primary-dark text-white py-2 px-4 rounded-md transition-colors"
        >
          تصفح المنتجات
        </button>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* نموذج الدفع */}
      <div className="lg:col-span-2">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">معلومات الدفع</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">الاسم الكامل</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1">رقم الهاتف</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div>
                <label htmlFor="city" className="block text-sm font-medium mb-1">المدينة</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="address" className="block text-sm font-medium mb-1">العنوان</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                ></textarea>
              </div>
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <h3 className="text-lg font-semibold mb-2">طريقة الدفع</h3>
              
              <div className="space-y-2">
                {storeSettings.paymentMethods.filter(method => method.enabled).map(method => (
                  <div key={method.id} className="flex items-center">
                    <input
                      type="radio"
                      id={`payment-${method.id}`}
                      name="paymentMethod"
                      value={method.name}
                      checked={formData.paymentMethod === method.name}
                      onChange={handleChange}
                      className="w-4 h-4 text-primary focus:ring-primary"
                    />
                    <label htmlFor={`payment-${method.id}`} className="mr-2">{method.name}</label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white py-3 px-4 rounded-md transition-colors"
              >
                إتمام الطلب
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* ملخص الطلب */}
      <div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sticky top-24">
          <h3 className="text-lg font-semibold mb-4">ملخص الطلب</h3>
          
          <div className="space-y-3 mb-4">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex items-center">
                  <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded-md" />
                  <div className="mr-3">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">الكمية: {item.quantity}</p>
                  </div>
                </div>
                <span>{(item.price * item.quantity).toFixed(2)} {storeSettings.currencySymbol}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2">
            <div className="flex justify-between">
              <span>المجموع الفرعي:</span>
              <span>{subtotal.toFixed(2)} {storeSettings.currencySymbol}</span>
            </div>
            <div className="flex justify-between">
              <span>الشحن:</span>
              <span>{shipping.toFixed(2)} {storeSettings.currencySymbol}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200 dark:border-gray-700">
              <span>الإجمالي:</span>
              <span>{total.toFixed(2)} {storeSettings.currencySymbol}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutView;