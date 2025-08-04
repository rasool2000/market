
import React, { memo, useCallback } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { CartIcon, HeartIcon, FilledHeartIcon } from './icons/Icons';
import Rating from './Rating';

interface ProductCardProps {
    product: Product;
    navigateTo: (view: 'productDetail' | 'checkout', product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = memo(({ product, navigateTo }) => {
    const { addToCart, toggleWishlist, isInWishlist } = useStore();
    const isWishlisted = isInWishlist(product.id);

    const handleAddToCart = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        addToCart(product, 1, product.colors[0] || 'N/A', product.sizes[0] || 'N/A');
    }, [addToCart, product]);

    const handleToggleWishlist = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        toggleWishlist(product);
    }, [toggleWishlist, product]);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden group transition-transform transform hover:-translate-y-2 cursor-pointer" onClick={() => navigateTo('productDetail', product)}>
            <div className="relative">
                <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-full h-64 object-cover transition-opacity duration-300" 
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://via.placeholder.com/300x256?text=صورة+غير+متوفرة';
                    }}
                />
                <div className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded">عرض خاص</div>
                <button
                    onClick={handleToggleWishlist}
                    className="absolute top-2 right-2 bg-white/70 dark:bg-gray-900/70 p-2 rounded-full text-gray-700 dark:text-gray-200 hover:text-red-500 dark:hover:text-red-500 transition-colors"
                >
                    {isWishlisted ? <FilledHeartIcon className="w-6 h-6 text-red-500" /> : <HeartIcon className="w-6 h-6" />}
                </button>
            </div>
            <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white truncate">{product.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{product.category}</p>
                <div className="flex items-center mb-2">
                    <Rating rating={product.rating} />
                    <span className="text-gray-600 dark:text-gray-300 text-sm mr-2">({product.reviewCount})</span>
                </div>
                <div className="flex flex-col gap-2">
                    <p className="text-xl font-bold text-primary dark:text-primary-light">{product.price.toFixed(2)} ر.س</p>
                    <div className="flex gap-2">
                        <button onClick={handleAddToCart} className="flex-1 bg-secondary hover:bg-secondary-dark text-white py-2 px-3 rounded-md text-sm font-medium transition-colors">
                            إضافة للسلة
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); navigateTo('checkout', product); }} className="flex-1 bg-primary hover:bg-primary-dark text-white py-2 px-3 rounded-md text-sm font-medium transition-colors">
                            شراء الآن
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
