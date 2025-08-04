
import { GoogleGenAI, Type } from "@google/genai";
import { AIRecommendation } from '../types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let ai: GoogleGenAI | null = null;
if (API_KEY) {
    ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
    console.warn("API_KEY environment variable not set. AI features will use mock data.");
}


export const getAIRecommendations = async (productName: string, productCategory: string): Promise<AIRecommendation[]> => {
    if (!ai) {
        // Return mock data if API key is not available
        return new Promise(resolve => setTimeout(() => resolve([
            { name: "منتج مقترح 1", description: "وصف جذاب للمنتج المقترح الأول.", price: Math.floor(Math.random() * 500) + 50 },
            { name: "منتج مقترح 2", description: "هذا المنتج يكمل اختيارك بشكل مثالي.", price: Math.floor(Math.random() * 500) + 50 },
            { name: "منتج مقترح 3", description: "عرض خاص على هذا المنتج المشابه.", price: Math.floor(Math.random() * 500) + 50 },
        ]), 1000));
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `بناءً على المنتج "${productName}" في فئة "${productCategory}"، قم بإنشاء قائمة من 3 توصيات لمنتجات خيالية وجذابة لمتجر إلكتروني. يجب أن تكون المنتجات في نفس الفئة.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: {
                                type: Type.STRING,
                                description: 'اسم المنتج الموصى به.',
                            },
                            description: {
                                type: Type.STRING,
                                description: 'وصف قصير وجذاب للمنتج.',
                            },
                            price: {
                                type: Type.NUMBER,
                                description: 'سعر المنتج.'
                            },
                        },
                        required: ["name", "description", "price"],
                    },
                },
            },
        });
        
        const jsonText = response.text.trim();
        const recommendations = JSON.parse(jsonText);
        return recommendations;

    } catch (error) {
        console.error("Error fetching AI recommendations:", error);
        throw new Error("فشل في الحصول على توصيات الذكاء الاصطناعي.");
    }
};