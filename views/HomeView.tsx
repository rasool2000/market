
import React, { useMemo } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

interface HomeViewProps {
    navigateTo: (view: 'products' | 'productDetail', product?: Product) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ navigateTo }) => {
    const { products, storeAppearance } = useStore();
    const featuredProducts = useMemo(() => products.slice(0, 4), [products]);

    return (
        <div>
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-primary-light to-secondary-light dark:from-primary-dark dark:to-secondary-dark rounded-lg p-12 mb-12 text-center text-white">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
                    {(storeAppearance.heroTitle || 'أحدث التشكيلات لعام {year}').replace('{year}', new Date().getFullYear().toString())}
                </h2>
                <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                    {storeAppearance.heroDescription || 'اكتشف أفضل المنتجات بأفضل الأسعار. جودة لا تضاهى وتصاميم تلبي كل الأذواق.'}
                </p>
                <button 
                    onClick={() => navigateTo('products')}
                    className="bg-accent hover:bg-accent-dark text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105"
                >
                    {storeAppearance.heroButtonText || 'تسوق الآن'}
                </button>
            </div>

            {/* Featured Products */}
            {storeAppearance.showFeaturedProducts && products.length > 0 && (
                <section>
                    <h3 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">المنتجات المميزة</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} navigateTo={(view, prod) => navigateTo(view, prod)} />
                        ))}
                    </div>
                </section>
            )}
            
            {/* رسالة عندما لا توجد منتجات */}
            {products.length === 0 && (
                <div className="text-center py-12">
                    <h3 className="text-2xl font-bold mb-4">لا توجد منتجات بعد</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">قم بإضافة منتجات من لوحة التحكم لعرضها هنا</p>
                    <button 
                        onClick={() => navigateTo('products')}
                        className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105"
                    >
                        استعراض المنتجات
                    </button>
                </div>
            )}
        </div>
    );
};

export default HomeView;
