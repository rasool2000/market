
import React from 'react';
import { useStore } from '../context/StoreContext';
import { TrashIcon } from '../components/icons/Icons';

interface CartViewProps {
    navigateTo: (view: 'products' | 'home' | 'checkout') => void;
}

const CartView: React.FC<CartViewProps> = ({ navigateTo }) => {
    const { cart, removeFromCart, updateQuantity } = useStore();

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = cart.length > 0 ? 50 : 0;
    const total = subtotal + shipping;

    if (cart.length === 0) {
        return (
            <div className="text-center py-16">
                <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">سلة المشتريات فارغة</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-8">لم تقم بإضافة أي منتجات إلى السلة بعد.</p>
                <button
                    onClick={() => navigateTo('products')}
                    className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105"
                >
                    ابدأ التسوق
                </button>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">سلة المشتريات</h2>
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="w-full lg:w-2/3 space-y-4">
                    {cart.map(item => (
                        <div key={item.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex items-center gap-4">
                            <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
                            <div className="flex-grow">
                                <h3 className="font-bold text-lg text-gray-800 dark:text-white">{item.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">اللون: {item.selectedColor}, المقاس: {item.selectedSize}</p>
                                <p className="font-bold text-primary dark:text-primary-light mt-1">{item.price.toFixed(2)} ر.س</p>
                            </div>
                            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-lg">-</button>
                                <span className="px-4 py-1 border-x border-gray-300 dark:border-gray-600">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-lg">+</button>
                            </div>
                             <p className="font-bold w-24 text-center text-gray-800 dark:text-white">{(item.price * item.quantity).toFixed(2)} ر.س</p>
                            <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-500 p-2">
                                <TrashIcon className="w-6 h-6" />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="w-full lg:w-1/3">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md sticky top-24">
                        <h3 className="text-xl font-bold mb-4 border-b pb-2 border-gray-200 dark:border-gray-700">ملخص الطلب</h3>
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-300">المجموع الفرعي</span>
                                <span className="font-bold text-gray-800 dark:text-white">{subtotal.toFixed(2)} ر.س</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-300">رسوم الشحن</span>
                                <span className="font-bold text-gray-800 dark:text-white">{shipping.toFixed(2)} ر.س</span>
                            </div>
                        </div>
                        <div className="flex justify-between font-bold text-xl pt-2 border-t border-gray-200 dark:border-gray-700">
                            <span>الإجمالي</span>
                            <span className="text-primary dark:text-primary-light">{total.toFixed(2)} ر.س</span>
                        </div>
                        <button 
                            onClick={() => navigateTo('checkout')}
                            className="w-full mt-6 bg-accent hover:bg-accent-dark text-white font-bold py-3 rounded-lg transition-colors"
                        >
                            المتابعة للدفع
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartView;
