
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Review } from '../types';
import { PRODUCTS, REVIEWS } from '../constants';

interface StoreContextType {
    // المنتجات
    products: Product[];
    addProduct: (product: Omit<Product, 'id'>) => void;
    updateProduct: (product: Product) => void;
    deleteProduct: (productId: number) => void;
    
    // الفئات
    categories: {id: number, name: string, description: string, productCount: number}[];
    addCategory: (category: {name: string, description: string}) => void;
    updateCategory: (category: {id: number, name: string, description: string}) => void;
    deleteCategory: (categoryId: number) => void;
    
    // المراجعات
    reviews: Review[];
    addReview: (review: Omit<Review, 'id' | 'date'>) => void;
    deleteReview: (reviewId: number) => void;
    
    // سلة التسوق
    cart: CartItem[];
    addToCart: (item: Product, quantity: number, color: string, size: string) => void;
    removeFromCart: (itemId: number) => void;
    updateQuantity: (itemId: number, quantity: number) => void;
    cartCount: number;
    clearCart: () => void;
    
    // قائمة الرغبات
    wishlist: Product[];
    toggleWishlist: (item: Product) => void;
    isInWishlist: (itemId: number) => boolean;
    wishlistCount: number;
    
    // الطلبات
    orders: {id: number, customer: string, date: string, total: number, status: string, items: CartItem[]}[];
    addOrder: (order: {customer: string, items: CartItem[], total: number}) => void;
    updateOrderStatus: (orderId: number, status: string) => void;
    
    // العملاء
    customers: {id: number, name: string, email: string, orders: number, totalSpent: number}[];
    addCustomer: (customer: {name: string, email: string}) => void;
    
    // إعدادات المتجر
    storeSettings: {
        storeName: string;
        storeDescription: string;
        currency: string;
        currencySymbol: string;
        contactEmail: string;
        contactPhone: string;
        address: string;
        socialLinks: {
            facebook: string;
            instagram: string;
            twitter: string;
        };
        shippingOptions: {id: number, name: string, price: number, estimatedDays: string}[];
        paymentMethods: {id: number, name: string, enabled: boolean}[];
    };
    updateStoreSettings: (settings: Partial<StoreContextType['storeSettings']>) => void;
    updateSocialLink: (platform: string, value: string) => void;
    updateShippingOption: (id: number, field: string, value: string | number) => void;
    togglePaymentMethod: (id: number) => void;
    
    // مظهر المتجر
    storeAppearance: {
        primaryColor: string;
        accentColor: string;
        logo: string;
        bannerImage: string;
        featuredCategories: string[];
        showFeaturedProducts: boolean;
        showNewArrivals: boolean;
        showRecommendations: boolean;
    };
    updateStoreAppearance: (appearance: Partial<StoreContextType['storeAppearance']>) => void;
    toggleFeaturedCategory: (category: string) => void;
    
    // السمة
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{children: ReactNode}> = ({ children }) => {
    // المنتجات
    const [products, setProducts] = useState<Product[]>(PRODUCTS);
    
    // الفئات
    const [categories, setCategories] = useState<{id: number, name: string, description: string, productCount: number}[]>([
        { id: 1, name: 'إلكترونيات', description: 'أجهزة إلكترونية وملحقاتها', productCount: 0 },
        { id: 2, name: 'إكسسوارات', description: 'إكسسوارات متنوعة للأجهزة الإلكترونية', productCount: 0 },
        { id: 3, name: 'ملابس', description: 'ملابس عصرية للرجال والنساء', productCount: 0 }
    ]);
    
    // المراجعات
    const [reviews, setReviews] = useState<Review[]>(REVIEWS);
    
    // سلة التسوق
    const [cart, setCart] = useState<CartItem[]>([]);
    
    // قائمة الرغبات
    const [wishlist, setWishlist] = useState<Product[]>([]);
    
    // الطلبات
    const [orders, setOrders] = useState<{id: number, customer: string, date: string, total: number, status: string, items: CartItem[]}[]>([
        { id: 1001, customer: "أحمد محمد", date: "2023-11-15", total: 0, status: "مكتمل", items: [] },
        { id: 1002, customer: "سارة أحمد", date: "2023-11-16", total: 0, status: "قيد المعالجة", items: [] },
        { id: 1003, customer: "محمد علي", date: "2023-11-17", total: 0, status: "قيد الشحن", items: [] }
    ]);
    
    // العملاء
    const [customers, setCustomers] = useState<{id: number, name: string, email: string, orders: number, totalSpent: number}[]>([
        { id: 101, name: "أحمد محمد", email: "ahmed@example.com", orders: 0, totalSpent: 0 },
        { id: 102, name: "سارة أحمد", email: "sara@example.com", orders: 0, totalSpent: 0 },
        { id: 103, name: "محمد علي", email: "mohamed@example.com", orders: 0, totalSpent: 0 }
    ]);
    
    // إعدادات المتجر
    const [storeSettings, setStoreSettings] = useState({
        storeName: 'متجري',
        storeDescription: 'متجر إلكتروني احترافي لبيع المنتجات الإلكترونية',
        currency: 'USD',
        currencySymbol: '$',
        contactEmail: 'support@mystore.com',
        contactPhone: '+123 456 7890',
        address: 'شارع الرئيسي، المدينة، البلد',
        socialLinks: {
            facebook: 'https://facebook.com/mystore',
            instagram: 'https://instagram.com/mystore',
            twitter: 'https://twitter.com/mystore'
        },
        shippingOptions: [
            { id: 1, name: 'شحن قياسي', price: 10, estimatedDays: '3-5' },
            { id: 2, name: 'شحن سريع', price: 20, estimatedDays: '1-2' }
        ],
        paymentMethods: [
            { id: 1, name: 'بطاقة ائتمان', enabled: true },
            { id: 2, name: 'الدفع عند الاستلام', enabled: true },
            { id: 3, name: 'محفظة إلكترونية', enabled: false }
        ],
        workingHours: {
            weekdays: 'الأحد - الخميس: 9:00 صباحًا - 6:00 مساءً',
            weekends: 'الجمعة - السبت: 10:00 صباحًا - 4:00 مساءً'
        }
    });
    
    // مظهر المتجر
    const [storeAppearance, setStoreAppearance] = useState({
        primaryColor: '#3B82F6',
        accentColor: '#F59E0B',
        logo: 'https://via.placeholder.com/150',
        bannerImage: 'https://via.placeholder.com/1200x300',
        featuredCategories: ['إلكترونيات', 'إكسسوارات'],
        showFeaturedProducts: true,
        showNewArrivals: true,
        showRecommendations: true,
        heroTitle: 'أحدث التشكيلات لعام {year}',
        heroDescription: 'اكتشف أفضل المنتجات بأفضل الأسعار. جودة لا تضاهى وتصاميم تلبي كل الأذواق.',
        heroButtonText: 'تسوق الآن',
        offersTitle: 'العروض الخاصة',
        offersDescription: 'استفد من أفضل العروض والخصومات لدينا',
        seasonalOffersTitle: 'خصومات موسمية',
        seasonalOffersDescription: 'استمتع بخصومات تصل إلى 50% على مجموعة مختارة من المنتجات',
        offerValidUntil: 'العرض ساري حتى نهاية الشهر',
        privacyPolicyTitle: 'سياسة الخصوصية',
        privacyPolicyContent: '',
        termsOfServiceTitle: 'شروط الاستخدام',
        termsOfServiceContent: '',
        returnPolicyTitle: 'سياسة الإرجاع',
        returnPolicyContent: '',
        orderTrackingTitle: 'تتبع طلبك',
        orderTrackingContent: '',
        copyrightText: '',
        adminPassword: 'admin123'
    });
    
    // السمة
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    
    // حالة تسجيل الدخول للإدارة
    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

    // تحميل البيانات من التخزين المحلي
    useEffect(() => {
        // تحميل السمة
        const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
        if (storedTheme) {
            setTheme(storedTheme);
        }
        
        // تحميل المنتجات
        const storedProducts = localStorage.getItem('products');
        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        }
        
        // تحميل الفئات
        const storedCategories = localStorage.getItem('categories');
        if (storedCategories) {
            setCategories(JSON.parse(storedCategories));
        }
        
        // تحميل سلة التسوق
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
            setCart(JSON.parse(storedCart));
        }
        
        // تحميل قائمة الرغبات
        const storedWishlist = localStorage.getItem('wishlist');
        if (storedWishlist) {
            setWishlist(JSON.parse(storedWishlist));
        }
        
        // تحميل إعدادات المتجر
        const storedSettings = localStorage.getItem('storeSettings');
        if (storedSettings) {
            setStoreSettings(JSON.parse(storedSettings));
        }
        
        // تحميل مظهر المتجر
        const storedAppearance = localStorage.getItem('storeAppearance');
        if (storedAppearance) {
            const parsed = JSON.parse(storedAppearance);
            setStoreAppearance({
                ...storeAppearance,
                ...parsed
            });
        }
        
        // تحميل حالة تسجيل الدخول
        const adminLoggedIn = localStorage.getItem('adminLoggedIn');
        if (adminLoggedIn === 'true') {
            setIsAdminLoggedIn(true);
        }
    }, []);

    // حفظ البيانات في التخزين المحلي عند التغيير
    useEffect(() => {
        try {
            localStorage.setItem('products', JSON.stringify(products));
            console.log('Products saved:', products);
        } catch (error) {
            console.error('Error saving products:', error);
        }
    }, [products]);
    
    useEffect(() => {
        try {
            localStorage.setItem('categories', JSON.stringify(categories));
            console.log('Categories saved:', categories);
        } catch (error) {
            console.error('Error saving categories:', error);
        }
    }, [categories]);
    
    useEffect(() => {
        try {
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch (error) {
            console.error('Error saving cart:', error);
        }
    }, [cart]);
    
    useEffect(() => {
        try {
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
        } catch (error) {
            console.error('Error saving wishlist:', error);
        }
    }, [wishlist]);
    
    useEffect(() => {
        try {
            localStorage.setItem('storeSettings', JSON.stringify(storeSettings));
            console.log('Store settings saved:', storeSettings);
        } catch (error) {
            console.error('Error saving store settings:', error);
        }
    }, [storeSettings]);
    
    useEffect(() => {
        try {
            localStorage.setItem('storeAppearance', JSON.stringify(storeAppearance));
            console.log('Store appearance saved:', storeAppearance);
        } catch (error) {
            console.error('Error saving store appearance:', error);
        }
    }, [storeAppearance]);
    
    useEffect(() => {
        try {
            localStorage.setItem('orders', JSON.stringify(orders));
        } catch (error) {
            console.error('Error saving orders:', error);
        }
    }, [orders]);
    
    useEffect(() => {
        try {
            localStorage.setItem('customers', JSON.stringify(customers));
        } catch (error) {
            console.error('Error saving customers:', error);
        }
    }, [customers]);
    
    useEffect(() => {
        try {
            localStorage.setItem('reviews', JSON.stringify(reviews));
        } catch (error) {
            console.error('Error saving reviews:', error);
        }
    }, [reviews]);

    // وظائف إدارة المنتجات
    const addProduct = (product: Omit<Product, 'id'>) => {
        const newProduct = {
            ...product,
            id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1
        } as Product;
        
        setProducts(prevProducts => {
            const updatedProducts = [...prevProducts, newProduct];
            console.log('Adding product:', newProduct);
            console.log('Updated products:', updatedProducts);
            return updatedProducts;
        });
        
        // تحديث عدد المنتجات في الفئة
        setCategories(prevCategories => 
            prevCategories.map(cat => 
                cat.name === newProduct.category 
                    ? { ...cat, productCount: cat.productCount + 1 } 
                    : cat
            )
        );
    };
    
    const updateProduct = (product: Product) => {
        const oldProduct = products.find(p => p.id === product.id);
        setProducts(prevProducts => {
            const updatedProducts = prevProducts.map(p => p.id === product.id ? product : p);
            console.log('Updating product:', product);
            console.log('Updated products:', updatedProducts);
            return updatedProducts;
        });
        
        // تحديث عدد المنتجات في الفئة إذا تغيرت الفئة
        if (oldProduct && oldProduct.category !== product.category) {
            setCategories(prevCategories => 
                prevCategories.map(cat => {
                    if (cat.name === oldProduct.category) {
                        return { ...cat, productCount: Math.max(0, cat.productCount - 1) };
                    } else if (cat.name === product.category) {
                        return { ...cat, productCount: cat.productCount + 1 };
                    }
                    return cat;
                })
            );
        }
    };
    
    const deleteProduct = (productId: number) => {
        const productToDelete = products.find(p => p.id === productId);
        if (productToDelete) {
            setProducts(prevProducts => {
                const updatedProducts = prevProducts.filter(p => p.id !== productId);
                console.log('Deleting product:', productId);
                console.log('Updated products:', updatedProducts);
                return updatedProducts;
            });
            
            // تحديث عدد المنتجات في الفئة
            setCategories(prevCategories => 
                prevCategories.map(cat => 
                    cat.name === productToDelete.category 
                        ? { ...cat, productCount: Math.max(0, cat.productCount - 1) } 
                        : cat
                )
            );
        }
    };

    // وظائف إدارة الفئات
    const addCategory = (category: {name: string, description: string}) => {
        const newCategory = {
            ...category,
            id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
            productCount: 0
        };
        setCategories(prevCategories => {
            const updatedCategories = [...prevCategories, newCategory];
            console.log('Adding category:', newCategory);
            console.log('Updated categories:', updatedCategories);
            return updatedCategories;
        });
    };
    
    const updateCategory = (category: {id: number, name: string, description: string}) => {
        const oldCategory = categories.find(c => c.id === category.id);
        if (oldCategory) {
            setCategories(prevCategories => {
                const updatedCategories = prevCategories.map(c => c.id === category.id ? { ...c, ...category } : c);
                console.log('Updating category:', category);
                console.log('Updated categories:', updatedCategories);
                return updatedCategories;
            });
            
            // تحديث اسم الفئة في المنتجات إذا تغير
            if (oldCategory.name !== category.name) {
                setProducts(prevProducts => 
                    prevProducts.map(p => 
                        p.category === oldCategory.name ? { ...p, category: category.name } : p
                    )
                );
                
                // تحديث الفئات المميزة
                setStoreAppearance(prev => ({
                    ...prev,
                    featuredCategories: prev.featuredCategories.map(c => 
                        c === oldCategory.name ? category.name : c
                    )
                }));
            }
        }
    };
    
    const deleteCategory = (categoryId: number) => {
        const categoryToDelete = categories.find(c => c.id === categoryId);
        if (categoryToDelete) {
            setCategories(prevCategories => {
                const updatedCategories = prevCategories.filter(c => c.id !== categoryId);
                console.log('Deleting category:', categoryId);
                console.log('Updated categories:', updatedCategories);
                return updatedCategories;
            });
            
            // تحديث الفئات المميزة
            setStoreAppearance(prev => ({
                ...prev,
                featuredCategories: prev.featuredCategories.filter(c => c !== categoryToDelete.name)
            }));
        }
    };

    // وظائف إدارة المراجعات
    const addReview = (review: Omit<Review, 'id' | 'date'>) => {
        const newReview = {
            ...review,
            id: reviews.length > 0 ? Math.max(...reviews.map(r => r.id)) + 1 : 1,
            date: new Date().toISOString().split('T')[0]
        };
        setReviews([...reviews, newReview]);
    };
    
    const deleteReview = (reviewId: number) => {
        setReviews(prevReviews => prevReviews.filter(r => r.id !== reviewId));
    };

    // وظائف إدارة سلة التسوق
    const addToCart = (product: Product, quantity: number, color: string, size: string) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity, selectedColor: color, selectedSize: size }];
        });
    };

    const removeFromCart = (itemId: number) => {
        setCart(prevCart => prevCart.filter(item => item.id !== itemId));
    };

    const updateQuantity = (itemId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(itemId);
        } else {
            setCart(prevCart =>
                prevCart.map(item =>
                    item.id === itemId ? { ...item, quantity } : item
                )
            );
        }
    };
    
    const clearCart = () => {
        setCart([]);
    };

    // وظائف إدارة قائمة الرغبات
    const toggleWishlist = (product: Product) => {
        setWishlist(prevWishlist => {
            const isInWishlist = prevWishlist.some(item => item.id === product.id);
            if (isInWishlist) {
                return prevWishlist.filter(item => item.id !== product.id);
            } else {
                return [...prevWishlist, product];
            }
        });
    };

    const isInWishlist = (itemId: number) => {
        return wishlist.some(item => item.id === itemId);
    };

    // وظائف إدارة الطلبات
    const addOrder = (order: {customer: string, items: CartItem[], total: number}) => {
        const newOrder = {
            ...order,
            id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
            date: new Date().toISOString().split('T')[0],
            status: 'قيد المعالجة'
        };
        setOrders([...orders, newOrder]);
        
        // تحديث بيانات العميل
        const customer = customers.find(c => c.name === order.customer);
        if (customer) {
            setCustomers(prevCustomers => 
                prevCustomers.map(c => 
                    c.id === customer.id 
                        ? { ...c, orders: c.orders + 1, totalSpent: c.totalSpent + order.total } 
                        : c
                )
            );
        }
    };
    
    const updateOrderStatus = (orderId: number, status: string) => {
        setOrders(prevOrders => 
            prevOrders.map(o => o.id === orderId ? { ...o, status } : o)
        );
    };

    // وظائف إدارة العملاء
    const addCustomer = (customer: {name: string, email: string}) => {
        const newCustomer = {
            ...customer,
            id: customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1,
            orders: 0,
            totalSpent: 0
        };
        setCustomers([...customers, newCustomer]);
    };

    // وظائف إدارة إعدادات المتجر
    const updateStoreSettings = (settings: Partial<typeof storeSettings>) => {
        setStoreSettings(prev => ({ ...prev, ...settings }));
    };
    
    const updateSocialLink = (platform: string, value: string) => {
        setStoreSettings(prev => ({
            ...prev,
            socialLinks: {
                ...prev.socialLinks,
                [platform]: value
            }
        }));
    };
    
    const updateShippingOption = (id: number, field: string, value: string | number) => {
        setStoreSettings(prev => ({
            ...prev,
            shippingOptions: prev.shippingOptions.map(option => 
                option.id === id ? { ...option, [field]: value } : option
            )
        }));
    };
    
    const togglePaymentMethod = (id: number) => {
        setStoreSettings(prev => ({
            ...prev,
            paymentMethods: prev.paymentMethods.map(method => 
                method.id === id ? { ...method, enabled: !method.enabled } : method
            )
        }));
    };

    // وظائف إدارة مظهر المتجر
    const updateStoreAppearance = (appearance: Partial<typeof storeAppearance>) => {
        console.log('Updating appearance:', appearance);
        setStoreAppearance(prev => {
            const updated = { ...prev, ...appearance };
            console.log('New appearance:', updated);
            return updated;
        });
    };
    
    const toggleFeaturedCategory = (category: string) => {
        setStoreAppearance(prev => {
            const featured = [...prev.featuredCategories];
            if (featured.includes(category)) {
                return {
                    ...prev,
                    featuredCategories: featured.filter(c => c !== category)
                };
            } else {
                return {
                    ...prev,
                    featuredCategories: [...featured, category]
                };
            }
        });
    };

    // وظائف إدارة السمة
    const toggleTheme = () => {
        setTheme(prevTheme => {
            const newTheme = prevTheme === 'light' ? 'dark' : 'light';
            localStorage.setItem('theme', newTheme);
            return newTheme;
        });
    };
    
    // وظائف تسجيل الدخول للإدارة
    const adminLogin = (password: string) => {
        if (password === storeAppearance.adminPassword) {
            setIsAdminLoggedIn(true);
            localStorage.setItem('adminLoggedIn', 'true');
            return true;
        }
        return false;
    };
    
    const adminLogout = () => {
        setIsAdminLoggedIn(false);
        localStorage.removeItem('adminLoggedIn');
    };

    // حسابات
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const wishlistCount = wishlist.length;

    return (
        <StoreContext.Provider value={{
            // المنتجات
            products,
            addProduct,
            updateProduct,
            deleteProduct,
            
            // الفئات
            categories,
            addCategory,
            updateCategory,
            deleteCategory,
            
            // المراجعات
            reviews,
            addReview,
            deleteReview,
            
            // سلة التسوق
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            cartCount,
            clearCart,
            
            // قائمة الرغبات
            wishlist,
            toggleWishlist,
            isInWishlist,
            wishlistCount,
            
            // الطلبات
            orders,
            addOrder,
            updateOrderStatus,
            
            // العملاء
            customers,
            addCustomer,
            
            // إعدادات المتجر
            storeSettings,
            updateStoreSettings,
            updateSocialLink,
            updateShippingOption,
            togglePaymentMethod,
            
            // مظهر المتجر
            storeAppearance,
            updateStoreAppearance,
            toggleFeaturedCategory,
            
            // السمة
            theme,
            toggleTheme,
            
            // تسجيل الدخول للإدارة
            isAdminLoggedIn,
            adminLogin,
            adminLogout
        }}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = (): StoreContextType => {
    const context = useContext(StoreContext);
    if (context === undefined) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return context;
};
