
export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
    rating: number;
    reviewCount: number;
    specs: { [key: string]: string };
    colors: string[];
    sizes: string[];
}

export interface CartItem extends Product {
    quantity: number;
    selectedColor: string;
    selectedSize: string;
}

export interface Review {
    id: number;
    author: string;
    rating: number;
    comment: string;
    date: string;
}

export interface AIRecommendation {
    name: string;
    description: string;
    price: number;
}
