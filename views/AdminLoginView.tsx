import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { sanitizeText, validateEmail } from '../utils/sanitizer';

const AdminLoginView: React.FC = () => {
  const { adminLogin } = useStore();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitizedPassword = sanitizeText(password);
    if (!sanitizedPassword) {
      setError('يرجى إدخال كلمة المرور');
      return;
    }
    if (adminLogin(sanitizedPassword)) {
      setError('');
    } else {
      setError('كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            تسجيل دخول الإدارة
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            أدخل كلمة المرور للوصول إلى لوحة التحكم
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="password" className="sr-only">
              كلمة المرور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="كلمة المرور"
            />
          </div>
          
          {error && (
            <div className="text-red-600 text-sm text-center">{error}</div>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              دخول
            </button>
          </div>
          
          <div className="text-xs text-gray-500 text-center">
            كلمة المرور الافتراضية: admin123
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginView;