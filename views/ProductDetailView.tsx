
import React, { useState } from 'react';
import { Product, Review } from '../types';
import { useStore } from '../context/StoreContext';
import Rating from '../components/Rating';
import { HeartIcon, FilledHeartIcon, CartIcon } from '../components/icons/Icons';
import AIRecommendations from '../components/AIRecommendations';

interface ProductDetailViewProps {
    product: Product;
    navigateTo: (view: 'products' | 'cart' | 'checkout') => void;
}

const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product, navigateTo }) => {
    const { addToCart, toggleWishlist, isInWishlist, reviews, addReview } = useStore();
    const isWishlisted = isInWishlist(product.id);

    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
    const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');

    const handleAddToCart = () => {
        addToCart(product, quantity, selectedColor, selectedSize);
        // Optional: navigate to cart after adding
        // navigateTo('cart');
    };

    return (
        <div className="animate-fade-in">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Product Image */}
                    <div className="p-4">
                        <img src={product.imageUrl} alt={product.name} className="w-full h-auto max-h-[500px] object-contain rounded-lg" />
                    </div>

                    {/* Product Info */}
                    <div className="p-6 flex flex-col justify-between">
                        <div>
                            <span className="text-sm text-gray-500 dark:text-gray-400">{product.category}</span>
                            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white my-2">{product.name}</h2>
                            <div className="flex items-center gap-4 mb-4">
                                <Rating rating={product.rating} />
                                <span className="text-gray-600 dark:text-gray-300">({product.reviewCount} مراجعة)</span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">{product.description}</p>
                            
                            {/* Options */}
                            <div className="space-y-4 mb-6">
                                {product.colors.length > 0 && (
                                    <div>
                                        <label className="font-bold text-gray-700 dark:text-gray-200">اللون:</label>
                                        <div className="flex gap-2 mt-2">
                                            {product.colors.map(color => (
                                                <button key={color} onClick={() => setSelectedColor(color)} className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-primary' : 'border-transparent'}`} style={{ backgroundColor: color.toLowerCase() === 'أسود' ? '#000' : color.toLowerCase() === 'فضي' ? '#c0c0c0' : color.toLowerCase() === 'أزرق داكن' ? '#00008b' : color }}></button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {product.sizes.length > 0 && product.sizes[0] !== 'مقاس واحد' && (
                                     <div>
                                        <label className="font-bold text-gray-700 dark:text-gray-200">المقاس:</label>
                                        <div className="flex gap-2 mt-2">
                                            {product.sizes.map(size => (
                                                <button key={size} onClick={() => setSelectedSize(size)} className={`px-4 py-1 border rounded-md ${selectedSize === size ? 'bg-primary text-white border-primary' : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600'}`}>{size}</button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        {/* Actions */}
                        <div className="mt-auto">
                            <p className="text-4xl font-bold text-primary dark:text-primary-light mb-4">{product.price.toFixed(2)} ر.س</p>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 text-lg">-</button>
                                    <span className="px-4 py-2 border-x border-gray-300 dark:border-gray-600">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 text-lg">+</button>
                                </div>
                                <button onClick={handleAddToCart} className="flex-grow bg-secondary hover:bg-secondary-dark text-white font-bold py-3 px-6 rounded-md flex items-center justify-center gap-2 transition-colors">
                                    <CartIcon className="w-5 h-5" />
                                    <span>إضافة للسلة</span>
                                </button>
                                <button onClick={() => navigateTo('checkout')} className="flex-grow bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-md transition-colors">
                                    شراء الآن
                                </button>
                                <button onClick={() => toggleWishlist(product)} className="p-3 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                     {isWishlisted ? <FilledHeartIcon className="w-6 h-6 text-red-500" /> : <HeartIcon className="w-6 h-6 text-gray-500" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Recommendations */}
            <AIRecommendations product={product} />

            {/* Specs and Reviews */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mt-8">
                <h3 className="text-2xl font-bold mb-4">المواصفات والمراجعات</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-xl font-semibold mb-2">المواصفات التقنية</h4>
                        <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                           {Object.entries(product.specs).map(([key, value]) => (
                               <li key={key}><strong>{key}:</strong> {value}</li>
                           ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xl font-semibold mb-2">مراجعات العملاء</h4>
                        <div className="space-y-4">
                            {reviews.length > 0 ? reviews.map((review: Review) => (
                                <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-2">
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold">{review.author}</span>
                                        <Rating rating={review.rating} />
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 mt-1">{review.comment}</p>
                                </div>
                            )) : (
                                <p className="text-gray-500 dark:text-gray-400 text-center py-4">لا توجد مراجعات بعد. كن أول من يقيم هذا المنتج.</p>
                            )}
                            
                            {/* نموذج إضافة مراجعة */}
                            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                                <h5 className="text-lg font-semibold mb-2">أضف مراجعتك</h5>
                                <form onSubmit={(e) => {
                                    e.preventDefault();
                                    const form = e.target as HTMLFormElement;
                                    const author = (form.elements.namedItem('author') as HTMLInputElement).value;
                                    const rating = parseInt((form.elements.namedItem('rating') as HTMLSelectElement).value);
                                    const comment = (form.elements.namedItem('comment') as HTMLTextAreaElement).value;
                                    
                                    if (author && rating && comment) {
                                        addReview({ author, rating, comment });
                                        form.reset();
                                    }
                                }} className="space-y-3">
                                    <div>
                                        <label htmlFor="author" className="block text-sm font-medium mb-1">الاسم</label>
                                        <input 
                                            type="text" 
                                            id="author" 
                                            name="author" 
                                            required 
                                            className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                                        />
                                    </div>
                                    
                                    <div>
                                        <label htmlFor="rating" className="block text-sm font-medium mb-1">التقييم</label>
                                        <select 
                                            id="rating" 
                                            name="rating" 
                                            required 
                                            className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                                        >
                                            <option value="">-- اختر تقييم --</option>
                                            <option value="5">5 - ممتاز</option>
                                            <option value="4">4 - جيد جداً</option>
                                            <option value="3">3 - جيد</option>
                                            <option value="2">2 - مقبول</option>
                                            <option value="1">1 - سيء</option>
                                        </select>
                                    </div>
                                    
                                    <div>
                                        <label htmlFor="comment" className="block text-sm font-medium mb-1">التعليق</label>
                                        <textarea 
                                            id="comment" 
                                            name="comment" 
                                            required 
                                            rows={3} 
                                            className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                                        ></textarea>
                                    </div>
                                    
                                    <button 
                                        type="submit" 
                                        className="bg-primary hover:bg-primary-dark text-white py-2 px-4 rounded-md transition-colors"
                                    >
                                        إرسال المراجعة
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailView;
