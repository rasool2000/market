/**
 * عرض إشعار للمستخدم
 * @param message نص الرسالة
 * @param type نوع الإشعار (نجاح أو خطأ)
 * @param duration مدة ظهور الإشعار بالمللي ثانية
 */
export const showNotification = (
  message: string, 
  type: 'success' | 'error' = 'success', 
  duration: number = 3000
) => {
  // إنشاء عنصر الإشعار
  const notification = document.createElement('div');
  
  // تعيين الفئات والأنماط
  notification.className = `fixed top-4 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-md shadow-lg z-50 ${
    type === 'success' ? 'bg-green-500' : 'bg-red-500'
  } text-white`;
  
  // تعيين نص الرسالة
  notification.textContent = message;
  
  // إضافة الإشعار إلى الصفحة
  document.body.appendChild(notification);
  
  // إزالة الإشعار بعد المدة المحددة
  setTimeout(() => {
    if (document.body.contains(notification)) {
      document.body.removeChild(notification);
    }
  }, duration);
};