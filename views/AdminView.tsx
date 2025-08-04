import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { showNotification } from '../utils/notifications';
import AppearanceView from './AppearanceView';

interface AdminViewProps {
  navigateTo: (view: 'home' | 'products' | 'productDetail' | 'cart' | 'wishlist' | 'offers' | 'contact' | 'admin') => void;
}

const AdminView: React.FC<AdminViewProps> = () => {
  // استخدام سياق المتجر
  const { 
    theme, toggleTheme, 
    products, addProduct, updateProduct, deleteProduct,
    categories, addCategory, updateCategory, deleteCategory,
    storeSettings, updateStoreSettings,
    storeAppearance, updateStoreAppearance,
    adminLogout
  } = useStore();
  // حالة التحميل
  const [isLoading, setIsLoading] = useState(true);
  const [editingCategory, setEditingCategory] = useState<{id: number, name: string, description: string} | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  

  
  // حالة النموذج
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'customers' | 'categories' | 'settings' | 'appearance'>('products');
  

  
  // نموذج إضافة/تعديل المنتج
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    category: '',
    imageUrl: '',
    rating: 0,
    reviewCount: 0,
    specs: {},
    colors: [],
    sizes: []
  });

  // تحديث حالة التحميل
  useEffect(() => {
    // محاكاة تأخير الشبكة
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);
  
  // مراقبة تغييرات المنتجات والفئات لإعادة تحديث الواجهة
  useEffect(() => {
    // إعادة تحديث الواجهة عند تغيير المنتجات
    console.log('Products updated:', products.length);
  }, [products]);
  
  useEffect(() => {
    // إعادة تحديث الواجهة عند تغيير الفئات
    console.log('Categories updated:', categories.length);
  }, [categories]);

  // التعامل مع تغييرات النموذج
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'rating' || name === 'reviewCount' ? 
        (value === '' ? 0 : parseFloat(value) || 0) : value
    }));
  };

  // التعامل مع تغييرات المواصفات
  const handleSpecChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      specs: {
        ...prev.specs,
        [key]: value
      }
    }));
  };

  // إضافة حقل مواصفات جديد
  const addSpecField = () => {
    setFormData(prev => ({
      ...prev,
      specs: {
        ...prev.specs,
        ['حقل جديد']: ''
      }
    }));
  };

  // حذف حقل مواصفات
  const removeSpecField = (key: string) => {
    const newSpecs = { ...formData.specs };
    delete newSpecs[key];
    
    setFormData(prev => ({
      ...prev,
      specs: newSpecs
    }));
  };

  // التعامل مع الألوان والأحجام
  const handleArrayChange = (field: 'colors' | 'sizes', value: string) => {
    const values = value.split(',').map(item => item.trim()).filter(item => item);
    setFormData(prev => ({
      ...prev,
      [field]: values
    }));
  };

  // حفظ المنتج (إضافة أو تحديث)
  const handleSaveProduct = async () => {
    // التحقق من صحة البيانات
    if (!formData.name || !formData.name.trim()) {
      showNotification('يرجى إدخال اسم المنتج', 'error');
      return;
    }
    
    if (!formData.price || formData.price <= 0) {
      showNotification('يرجى إدخال سعر صحيح للمنتج', 'error');
      return;
    }
    
    if (!formData.category || !formData.category.trim()) {
      showNotification('يرجى إدخال فئة المنتج', 'error');
      return;
    }
    
    try {
      if (isAdding) {
        // إضافة منتج جديد
        const newProduct: Product = {
          id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
          name: formData.name?.trim() || '',
          description: formData.description?.trim() || '',
          price: formData.price || 0,
          category: formData.category?.trim() || '',
          imageUrl: formData.imageUrl?.trim() || 'https://via.placeholder.com/300',
          rating: formData.rating || 0,
          reviewCount: formData.reviewCount || 0,
          specs: formData.specs || {},
          colors: formData.colors || [],
          sizes: formData.sizes || []
        };
        
        // استدعاء وظيفة إضافة المنتج من سياق المتجر
        addProduct(newProduct);
        
        // عرض رسالة نجاح
        showNotification('تمت إضافة المنتج بنجاح', 'success');
      } else if (editingProduct) {
        // تحديث منتج موجود
        const updatedProduct: Product = {
          id: editingProduct.id,
          name: formData.name?.trim() || '',
          description: formData.description?.trim() || '',
          price: formData.price || 0,
          category: formData.category?.trim() || '',
          imageUrl: formData.imageUrl?.trim() || 'https://via.placeholder.com/300',
          rating: formData.rating || 0,
          reviewCount: formData.reviewCount || 0,
          specs: formData.specs || {},
          colors: formData.colors || [],
          sizes: formData.sizes || []
        };
        
        // استدعاء وظيفة تحديث المنتج من سياق المتجر
        updateProduct(updatedProduct);
        
        // عرض رسالة نجاح
        showNotification('تم تحديث المنتج بنجاح', 'success');
      }
      
      // إعادة تعيين النموذج
      resetForm();
      
      // إجبار إعادة التحديث
      setRefreshKey(prev => prev + 1);
      
    } catch (error) {
      console.error('Error saving product:', error);
      
      // عرض رسالة خطأ
      showNotification('حدث خطأ أثناء حفظ المنتج', 'error');
    }
  };

  // حذف منتج
  const handleDeleteProduct = (id: number) => {
    if (window.confirm('هل أنت متأكد من رغبتك في حذف هذا المنتج؟')) {
      try {
        // استدعاء وظيفة حذف المنتج من سياق المتجر
        deleteProduct(id);
        
        // عرض رسالة نجاح
        showNotification('تم حذف المنتج بنجاح', 'success');
        
        // إجبار إعادة التحديث
        setRefreshKey(prev => prev + 1);
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };
  
  // إدارة الفئات
  const [categoryForm, setCategoryForm] = useState({ name: '', description: '' });
  
  const handleCategoryFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCategoryForm(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleAddCategory = () => {
    if (!categoryForm.name || categoryForm.name.trim() === '') {
      showNotification('يرجى إدخال اسم الفئة', 'error');
      return;
    }
    
    try {
      // استدعاء وظيفة إضافة الفئة من سياق المتجر
      addCategory({
        name: categoryForm.name.trim(),
        description: categoryForm.description.trim()
      });
      
      // عرض رسالة نجاح
      showNotification('تمت إضافة الفئة بنجاح', 'success');
      
      // إعادة تعيين النموذج
      setCategoryForm({ name: '', description: '' });
      setIsAddingCategory(false);
      
      // إجبار إعادة التحديث
      setRefreshKey(prev => prev + 1);
    } catch (error) {
      console.error('Error adding category:', error);
      showNotification('حدث خطأ أثناء إضافة الفئة', 'error');
    }
  };
  
  const handleEditCategory = (category: {id: number, name: string, description: string, productCount: number}) => {
    setEditingCategory({
      id: category.id,
      name: category.name,
      description: category.description
    });
    setCategoryForm({
      name: category.name,
      description: category.description
    });
  };
  
  const handleUpdateCategory = () => {
    if (!editingCategory) return;
    
    if (!categoryForm.name || categoryForm.name.trim() === '') {
      showNotification('يرجى إدخال اسم الفئة', 'error');
      return;
    }
    
    try {
      // استدعاء وظيفة تحديث الفئة من سياق المتجر
      updateCategory({
        id: editingCategory.id,
        name: categoryForm.name.trim(),
        description: categoryForm.description.trim()
      });
      
      // عرض رسالة نجاح
      showNotification('تم تحديث الفئة بنجاح', 'success');
      
      // إعادة تعيين النموذج
      setCategoryForm({ name: '', description: '' });
      setEditingCategory(null);
      
      // إجبار إعادة التحديث
      setRefreshKey(prev => prev + 1);
    } catch (error) {
      console.error('Error updating category:', error);
      showNotification('حدث خطأ أثناء تحديث الفئة', 'error');
    }
  };
  
  const handleDeleteCategory = (id: number) => {
    if (window.confirm('هل أنت متأكد من رغبتك في حذف هذه الفئة؟')) {
      try {
        // استدعاء وظيفة حذف الفئة من سياق المتجر
        deleteCategory(id);
        
        // عرض رسالة نجاح
        showNotification('تم حذف الفئة بنجاح', 'success');
        
        // إجبار إعادة التحديث
        setRefreshKey(prev => prev + 1);
      } catch (error) {
        console.error('Error deleting category:', error);
      }
    }
  };
  
  const resetCategoryForm = () => {
    setCategoryForm({ name: '', description: '' });
    setEditingCategory(null);
    setIsAddingCategory(false);
  };
  
  // إدارة إعدادات المتجر
  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    updateStoreSettings({ [name]: value });
  };
  
  const handleSocialLinkChange = (platform: string, value: string) => {
    updateStoreSettings({
      socialLinks: {
        ...storeSettings.socialLinks,
        [platform]: value
      }
    });
  };
  
  const handleShippingOptionChange = (id: number, field: string, value: string | number) => {
    updateStoreSettings({
      shippingOptions: storeSettings.shippingOptions.map(option => 
        option.id === id ? { ...option, [field]: value } : option
      )
    });
  };
  
  const handlePaymentMethodToggle = (id: number) => {
    updateStoreSettings({
      paymentMethods: storeSettings.paymentMethods.map(method => 
        method.id === id ? { ...method, enabled: !method.enabled } : method
      )
    });
  };
  
  // إدارة مظهر المتجر
  const handleAppearanceChange = (field: string, value: string | boolean) => {
    updateStoreAppearance({ [field]: value });
  };
  
  const handleFeaturedCategoryToggle = (category: string) => {
    const featured = [...storeAppearance.featuredCategories];
    if (featured.includes(category)) {
      updateStoreAppearance({
        featuredCategories: featured.filter(c => c !== category)
      });
    } else {
      updateStoreAppearance({
        featuredCategories: [...featured, category]
      });
    }
  };

  // تحرير منتج
  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setIsAdding(false);
  };

  // إعادة تعيين النموذج
  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      category: '',
      imageUrl: '',
      rating: 0,
      reviewCount: 0,
      specs: {},
      colors: [],
      sizes: []
    });
    setEditingProduct(null);
    setIsAdding(false);
  };

  // بيانات وهمية للطلبات والعملاء
  const demoOrders = [
    { id: 1001, customer: "أحمد محمد", date: "2023-11-15", total: 259.97, status: "مكتمل" },
    { id: 1002, customer: "سارة أحمد", date: "2023-11-16", total: 129.99, status: "قيد المعالجة" },
    { id: 1003, customer: "محمد علي", date: "2023-11-17", total: 89.98, status: "قيد الشحن" }
  ];

  const demoCustomers = [
    { id: 101, name: "أحمد محمد", email: "ahmed@example.com", orders: 5, totalSpent: 549.95 },
    { id: 102, name: "سارة أحمد", email: "sara@example.com", orders: 2, totalSpent: 189.98 },
    { id: 103, name: "محمد علي", email: "mohamed@example.com", orders: 1, totalSpent: 89.98 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
        <button 
          onClick={adminLogout}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm"
        >
          تسجيل خروج
        </button>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => setActiveTab('products')}
            className={`px-3 py-2 rounded-md text-sm btn ${activeTab === 'products' ? 'tab-active' : 'tab-inactive'}`}
          >
            المنتجات
          </button>
          <button 
            onClick={() => setActiveTab('categories')}
            className={`px-3 py-2 rounded-md text-sm btn ${activeTab === 'categories' ? 'tab-active' : 'tab-inactive'}`}
          >
            الفئات
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-2 rounded-md text-sm btn ${activeTab === 'orders' ? 'tab-active' : 'tab-inactive'}`}
          >
            الطلبات
          </button>
          <button 
            onClick={() => setActiveTab('customers')}
            className={`px-3 py-2 rounded-md text-sm btn ${activeTab === 'customers' ? 'tab-active' : 'tab-inactive'}`}
          >
            العملاء
          </button>
          <button 
            onClick={() => {
              console.log('Switching to appearance tab');
              setActiveTab('appearance');
            }}
            className={`px-3 py-2 rounded-md text-sm btn ${activeTab === 'appearance' ? 'tab-active' : 'tab-inactive'}`}
          >
            المظهر
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-3 py-2 rounded-md text-sm btn ${activeTab === 'settings' ? 'tab-active' : 'tab-inactive'}`}
          >
            الإعدادات
          </button>
        </div>
      </div>

      {/* علامة تبويب المنتجات */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          {/* زر إضافة منتج جديد */}
          {!isAdding && !editingProduct && (
            <button 
              onClick={() => setIsAdding(true)}
              className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md"
            >
              إضافة منتج جديد
            </button>
          )}

          {/* نموذج إضافة/تعديل المنتج */}
          {(isAdding || editingProduct) && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">
                {isAdding ? 'إضافة منتج جديد' : 'تعديل المنتج'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">اسم المنتج</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">السعر</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">الفئة</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">رابط الصورة</label>
                  <input
                    type="text"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">التقييم</label>
                  <input
                    type="number"
                    name="rating"
                    min="0"
                    max="5"
                    step="0.1"
                    value={formData.rating}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">عدد التقييمات</label>
                  <input
                    type="number"
                    name="reviewCount"
                    value={formData.reviewCount}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">الوصف</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">الألوان (مفصولة بفواصل)</label>
                  <input
                    type="text"
                    value={formData.colors?.join(', ')}
                    onChange={(e) => handleArrayChange('colors', e.target.value)}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">الأحجام (مفصولة بفواصل)</label>
                  <input
                    type="text"
                    value={formData.sizes?.join(', ')}
                    onChange={(e) => handleArrayChange('sizes', e.target.value)}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
              </div>
              
              {/* المواصفات */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium">المواصفات</label>
                  <button 
                    type="button" 
                    onClick={addSpecField}
                    className="text-primary hover:text-primary-dark text-sm"
                  >
                    + إضافة حقل
                  </button>
                </div>
                
                {formData.specs && Object.entries(formData.specs).map(([key, value]) => (
                  <div key={key} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={key}
                      onChange={(e) => {
                        const newSpecs = { ...formData.specs };
                        delete newSpecs[key];
                        newSpecs[e.target.value] = value;
                        setFormData(prev => ({ ...prev, specs: newSpecs }));
                      }}
                      className="w-1/3 p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                      placeholder="الخاصية"
                    />
                    <input
                      type="text"
                      value={value}
                      onChange={(e) => handleSpecChange(key, e.target.value)}
                      className="flex-1 p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                      placeholder="القيمة"
                    />
                    <button 
                      type="button" 
                      onClick={() => removeSpecField(key)}
                      className="p-2 text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={resetForm}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md"
                >
                  إلغاء
                </button>
                <button 
                  type="button" 
                  onClick={handleSaveProduct}
                  className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-md"
                >
                  حفظ
                </button>
              </div>
            </div>
          )}

          {/* قائمة المنتجات */}
          {!isAdding && !editingProduct && (
            <div key={`products-${refreshKey}`} className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      المنتج
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      السعر
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      الفئة
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      التقييم
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {isLoading ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-4 text-center">جاري التحميل...</td>
                    </tr>
                  ) : products.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-4 text-center">لا توجد منتجات</td>
                    </tr>
                  ) : (
                    products.map(product => (
                      <tr key={product.id}>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="h-10 w-10 flex-shrink-0">
                              <img className="h-10 w-10 rounded-md object-cover" src={product.imageUrl} alt={product.name} />
                            </div>
                            <div className="mr-4">
                              <div className="text-sm font-medium">{product.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">{product.price.toFixed(2)} $</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">{product.category}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">{product.rating} ({product.reviewCount})</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button 
                            onClick={() => handleEditProduct(product)}
                            className="text-indigo-600 hover:text-indigo-900 ml-3"
                          >
                            تعديل
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(product.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            حذف
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* علامة تبويب الطلبات */}
      {activeTab === 'orders' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  رقم الطلب
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  العميل
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  التاريخ
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  المجموع
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  الحالة
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {demoOrders.map(order => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">#{order.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{order.customer}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{order.date}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{order.total.toFixed(2)} $</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${order.status === 'مكتمل' ? 'bg-green-100 text-green-800' : 
                        order.status === 'قيد المعالجة' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-blue-100 text-blue-800'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-indigo-600 hover:text-indigo-900">
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* علامة تبويب الفئات */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          {/* زر إضافة فئة جديدة */}
          {!isAddingCategory && !editingCategory && (
            <button 
              onClick={() => setIsAddingCategory(true)}
              className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md"
            >
              إضافة فئة جديدة
            </button>
          )}

          {/* نموذج إضافة/تعديل الفئة */}
          {(isAddingCategory || editingCategory) && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">
                {isAddingCategory ? 'إضافة فئة جديدة' : 'تعديل الفئة'}
              </h2>
              
              <div className="space-y-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">اسم الفئة</label>
                  <input
                    type="text"
                    name="name"
                    value={categoryForm.name}
                    onChange={handleCategoryFormChange}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">الوصف</label>
                  <textarea
                    name="description"
                    value={categoryForm.description}
                    onChange={handleCategoryFormChange}
                    rows={3}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  ></textarea>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={resetCategoryForm}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md"
                >
                  إلغاء
                </button>
                <button 
                  type="button" 
                  onClick={isAddingCategory ? handleAddCategory : handleUpdateCategory}
                  className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-md"
                >
                  {isAddingCategory ? 'إضافة' : 'تحديث'}
                </button>
              </div>
            </div>
          )}

          {/* قائمة الفئات */}
          {!isAddingCategory && !editingCategory && (
            <div key={`categories-${refreshKey}`} className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      الفئة
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      الوصف
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      عدد المنتجات
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {categories.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-4 text-center">لا توجد فئات</td>
                    </tr>
                  ) : (
                    categories.map(category => (
                      <tr key={category.id}>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium">{category.name}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm">{category.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">{category.productCount}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button 
                            onClick={() => handleEditCategory(category)}
                            className="text-indigo-600 hover:text-indigo-900 ml-3"
                          >
                            تعديل
                          </button>
                          <button 
                            onClick={() => handleDeleteCategory(category.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            حذف
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* علامة تبويب العملاء */}
      {activeTab === 'customers' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  العميل
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  البريد الإلكتروني
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  عدد الطلبات
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  إجمالي الإنفاق
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {demoCustomers.map(customer => (
                <tr key={customer.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{customer.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{customer.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{customer.orders}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{customer.totalSpent.toFixed(2)} $</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-indigo-600 hover:text-indigo-900">
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* علامة تبويب الإعدادات */}
      {activeTab === 'settings' && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-8">
          <h2 className="text-xl font-semibold">إعدادات المتجر</h2>
          
          {/* معلومات المتجر الأساسية */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">معلومات المتجر</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">اسم المتجر</label>
                <input
                  type="text"
                  name="storeName"
                  value={storeSettings.storeName}
                  onChange={handleSettingsChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">العملة</label>
                <select
                  name="currency"
                  value={storeSettings.currency}
                  onChange={handleSettingsChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                >
                  <option value="USD">USD - دولار أمريكي</option>
                  <option value="EUR">EUR - يورو</option>
                  <option value="SAR">SAR - ريال سعودي</option>
                  <option value="AED">AED - درهم إماراتي</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">رمز العملة</label>
                <input
                  type="text"
                  name="currencySymbol"
                  value={storeSettings.currencySymbol}
                  onChange={handleSettingsChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">وصف المتجر</label>
                <textarea
                  name="storeDescription"
                  value={storeSettings.storeDescription}
                  onChange={handleSettingsChange}
                  rows={3}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                ></textarea>
              </div>
            </div>
          </div>
          
          {/* معلومات الاتصال */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">معلومات الاتصال</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  name="contactEmail"
                  value={storeSettings.contactEmail}
                  onChange={handleSettingsChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">رقم الهاتف</label>
                <input
                  type="text"
                  name="contactPhone"
                  value={storeSettings.contactPhone}
                  onChange={handleSettingsChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">العنوان</label>
                <input
                  type="text"
                  name="address"
                  value={storeSettings.address}
                  onChange={handleSettingsChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
            </div>
          </div>
          
          {/* وسائل التواصل الاجتماعي */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">وسائل التواصل الاجتماعي</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Facebook</label>
                <input
                  type="url"
                  value={storeSettings.socialLinks.facebook}
                  onChange={(e) => handleSocialLinkChange('facebook', e.target.value)}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Instagram</label>
                <input
                  type="url"
                  value={storeSettings.socialLinks.instagram}
                  onChange={(e) => handleSocialLinkChange('instagram', e.target.value)}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Twitter</label>
                <input
                  type="url"
                  value={storeSettings.socialLinks.twitter}
                  onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
            </div>
          </div>
          
          {/* خيارات الشحن */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">خيارات الشحن</h3>
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
              {storeSettings.shippingOptions.map((option, index) => (
                <div key={option.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-gray-200 dark:border-gray-600 last:border-0 last:mb-0 last:pb-0">
                  <div>
                    <label className="block text-sm font-medium mb-1">اسم الخيار</label>
                    <input
                      type="text"
                      value={option.name}
                      onChange={(e) => handleShippingOptionChange(option.id, 'name', e.target.value)}
                      className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">السعر</label>
                    <input
                      type="number"
                      value={option.price}
                      onChange={(e) => handleShippingOptionChange(option.id, 'price', parseFloat(e.target.value))}
                      className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">مدة التوصيل (بالأيام)</label>
                    <input
                      type="text"
                      value={option.estimatedDays}
                      onChange={(e) => handleShippingOptionChange(option.id, 'estimatedDays', e.target.value)}
                      className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* ساعات العمل */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">ساعات العمل</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">أيام الأسبوع</label>
                <input
                  type="text"
                  value={storeSettings.workingHours?.weekdays || ''}
                  onChange={(e) => updateStoreSettings({
                    workingHours: {
                      ...storeSettings.workingHours,
                      weekdays: e.target.value
                    }
                  })}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">عطلة نهاية الأسبوع</label>
                <input
                  type="text"
                  value={storeSettings.workingHours?.weekends || ''}
                  onChange={(e) => updateStoreSettings({
                    workingHours: {
                      ...storeSettings.workingHours,
                      weekends: e.target.value
                    }
                  })}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
            </div>
          </div>
          
          {/* طرق الدفع */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">طرق الدفع</h3>
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
              {storeSettings.paymentMethods.map(method => (
                <div key={method.id} className="flex items-center justify-between py-2">
                  <span>{method.name}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={method.enabled} 
                      onChange={() => handlePaymentMethodToggle(method.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-500 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <button 
              type="button" 
              onClick={() => {
                showNotification('تم حفظ الإعدادات بنجاح', 'success');
              }}
              className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-md btn"
            >
              حفظ الإعدادات
            </button>
          </div>
        </div>
      )}

      {activeTab === 'appearance' && <AppearanceView />}
    </div>
  );
};

export default AdminView;