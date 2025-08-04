
import React from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { TrashIcon, CartIcon } from '../components/icons/Icons';

interface WishlistViewProps {
    navigateTo: (view: 'products' | 'productDetail', product?: Product) => void;
}

const WishlistView: React.FC<WishlistViewProps> = ({ navigateTo }) => {
    const { wishlist, toggleWishlist, addToCart } = useStore();

    const handleMoveToCart = (product: Product) => {
        addToCart(product, 1, product.colors[0] || 'N/A', product.sizes[0] || 'N/A');
        toggleWishlist(product);
    };

    if (wishlist.length === 0) {
        return (
            <div className="text-center py-16">
                <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">قائمة الأمنيات فارغة</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-8">أضف المنتجات التي تعجبك هنا للعودة إليها لاحقًا.</p>
                <button
                    onClick={() => navigateTo('products')}
                    className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105"
                >
                    تصفح المنتجات
                </button>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">قائمة الأمنيات</h2>
            <div className="space-y-4">
                {wishlist.map(item => (
                    <div key={item.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex items-center gap-4">
                        <img 
                            src={item.imageUrl} 
                            alt={item.name} 
                            className="w-24 h-24 object-cover rounded-md cursor-pointer"
                            onClick={() => navigateTo('productDetail', item)}
                        />
                        <div className="flex-grow">
                             <h3 
                                className="font-bold text-lg text-gray-800 dark:text-white cursor-pointer hover:text-primary dark:hover:text-primary-light"
                                onClick={() => navigateTo('productDetail', item)}
                            >
                                {item.name}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
                            <p className="font-bold text-primary dark:text-primary-light mt-1">{item.price.toFixed(2)} ر.س</p>
                        </div>
                        <div className="flex items-center gap-4">
                             <button 
                                onClick={() => handleMoveToCart(item)} 
                                className="bg-secondary hover:bg-secondary-dark text-white font-bold py-2 px-4 rounded-md flex items-center gap-2 transition-colors"
                            >
                                <CartIcon className="w-5 h-5" />
                                <span>أضف للسلة</span>
                            </button>
                            <button onClick={() => toggleWishlist(item)} className="text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-500 p-2">
                                <TrashIcon className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WishlistView;
