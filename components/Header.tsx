
import React from 'react';
import { useStore } from '../context/StoreContext';
import { CartIcon, HeartIcon, MoonIcon, SunIcon, StoreIcon } from './icons/Icons';

interface HeaderProps {
    navigateTo: (view: 'home' | 'products' | 'productDetail' | 'cart' | 'wishlist' | 'offers' | 'contact' | 'admin' | 'checkout') => void;
}

const Header: React.FC<HeaderProps> = ({ navigateTo }) => {
    const { cartCount, wishlistCount, theme, toggleTheme, storeSettings } = useStore();

    return (
        <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    <div 
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => navigateTo('home')}
                    >
                        <StoreIcon className="w-8 h-8 text-primary" />
                        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{storeSettings.storeName}</h1>
                    </div>

                    <div className="hidden md:flex items-center space-x-6 space-x-reverse">
                        <button onClick={() => navigateTo('home')} className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors">الرئيسية</button>
                        <button onClick={() => navigateTo('products')} className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors">المنتجات</button>
                        <button onClick={() => navigateTo('offers')} className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors">عروض</button>
                        <button onClick={() => navigateTo('contact')} className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors">اتصل بنا</button>
                        <button onClick={() => navigateTo('admin')} className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors">لوحة التحكم</button>
                    </div>
                    
                    <div className="flex items-center gap-4">
                         <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            {theme === 'light' ? <MoonIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" /> : <SunIcon className="w-6 h-6 text-yellow-400" />}
                        </button>
                        <button onClick={() => navigateTo('wishlist')} className="relative p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <HeartIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                            {wishlistCount > 0 && <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-accent text-white text-xs text-center">{wishlistCount}</span>}
                        </button>
                        <button onClick={() => navigateTo('cart')} className="relative p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <CartIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                            {cartCount > 0 && <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-accent text-white text-xs text-center">{cartCount}</span>}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
