
import React, { useState, useMemo, useCallback } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { sanitizeText } from '../utils/sanitizer';

interface ProductsViewProps {
    navigateTo: (view: 'productDetail' | 'checkout', product: Product) => void;
}

const ProductsView: React.FC<ProductsViewProps> = ({ navigateTo }) => {
    const { products, categories } = useStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [priceRange, setPriceRange] = useState(6000);
    const [sortBy, setSortBy] = useState('rating');

    const categoryOptions = ['all', ...categories.map(c => c.name)];

    const filteredAndSortedProducts = useMemo(() => {
        const sanitizedSearchTerm = sanitizeText(searchTerm.toLowerCase());
        let filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(sanitizedSearchTerm) &&
            (selectedCategory === 'all' || product.category === selectedCategory) &&
            product.price <= priceRange
        );

        filteredProducts.sort((a, b) => {
            if (sortBy === 'rating') return b.rating - a.rating;
            if (sortBy === 'price-asc') return a.price - b.price;
            if (sortBy === 'price-desc') return b.price - a.price;
            return 0;
        });

        return filteredProducts;
    }, [products, searchTerm, selectedCategory, priceRange, sortBy]);

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="w-full lg:w-1/4">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md sticky top-24">
                    <h3 className="text-xl font-bold mb-4 border-b pb-2 border-gray-200 dark:border-gray-700">تصفية</h3>
                    
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">بحث</label>
                        <input
                            type="text"
                            placeholder="اسم المنتج..."
                            className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
                            value={searchTerm}
                            onChange={useCallback((e) => setSearchTerm(sanitizeText(e.target.value)), [])}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">الفئة</label>
                        <select
                            className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
                            value={selectedCategory}
                            onChange={e => setSelectedCategory(e.target.value)}
                        >
                            {categoryOptions.map(cat => <option key={cat} value={cat}>{cat === 'all' ? 'الكل' : cat}</option>)}
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">نطاق السعر: حتى {priceRange} ر.س</label>
                        <input
                            type="range"
                            min="50"
                            max="6000"
                            step="50"
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                            value={priceRange}
                            onChange={e => setPriceRange(Number(e.target.value))}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">ترتيب حسب</label>
                        <select
                            className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}
                        >
                            <option value="rating">الأعلى تقييماً</option>
                            <option value="price-asc">السعر: من الأقل للأعلى</option>
                            <option value="price-desc">السعر: من الأعلى للأقل</option>
                        </select>
                    </div>
                </div>
            </aside>

            {/* Products Grid */}
            <div className="w-full lg:w-3/4">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredAndSortedProducts.length > 0 ? (
                        filteredAndSortedProducts.map(product => (
                            <ProductCard key={product.id} product={product} navigateTo={navigateTo} />
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-500 dark:text-gray-400 text-lg">لا توجد منتجات تطابق بحثك.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductsView;
