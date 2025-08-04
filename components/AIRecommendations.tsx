
import React, { useState, useCallback } from 'react';
import { Product, AIRecommendation } from '../types';
import { getAIRecommendations } from '../services/geminiService';
import { SparklesIcon, AlertIcon } from './icons/Icons';

interface AIRecommendationsProps {
    product: Product;
}

const AIRecommendations: React.FC<AIRecommendationsProps> = ({ product }) => {
    const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isFetched, setIsFetched] = useState(false);

    const fetchRecommendations = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setIsFetched(true);
        try {
            const result = await getAIRecommendations(product.name, product.category);
            setRecommendations(result);
        } catch (err: any) {
            setError(err.message || "حدث خطأ غير متوقع.");
        } finally {
            setIsLoading(false);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [product.name, product.category]);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mt-8">
            <h3 className="text-2xl font-bold flex items-center gap-2 mb-4 text-gray-800 dark:text-white">
                <SparklesIcon className="w-6 h-6 text-accent" />
                توصيات ذكية بالذكاء الاصطناعي
            </h3>
            
            {!isFetched && (
                 <div className="text-center">
                    <p className="mb-4 text-gray-600 dark:text-gray-300">هل تريد رؤية منتجات مشابهة قد تعجبك؟</p>
                    <button
                        onClick={fetchRecommendations}
                        disabled={isLoading}
                        className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-6 rounded-lg transition-all transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center mx-auto"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                جارِ التفكير...
                            </>
                        ) : "احصل على توصيات"}
                    </button>
                 </div>
            )}
            
            {isLoading && isFetched && <p className="text-center text-gray-600 dark:text-gray-300">يقوم الذكاء الاصطناعي بالبحث عن أفضل الخيارات لك...</p>}

            {error && (
                <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/30 p-4 rounded-lg flex items-center justify-center gap-2">
                    <AlertIcon className="w-5 h-5"/>
                    <span>{error}</span>
                </div>
            )}

            {!isLoading && recommendations.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {recommendations.map((rec, index) => (
                        <div key={index} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg border border-gray-200 dark:border-gray-600 transform transition-transform hover:shadow-xl hover:scale-105">
                            <h4 className="font-bold text-md text-primary dark:text-primary-light">{rec.name}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300 my-2">{rec.description}</p>
                            <p className="font-bold text-lg text-gray-800 dark:text-white">{rec.price.toFixed(2)} ر.س</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AIRecommendations;
