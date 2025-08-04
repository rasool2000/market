
import React, { useState, useMemo } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Product } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import ProductsView from './views/ProductsView';
import ProductDetailView from './views/ProductDetailView';
import CartView from './views/CartView';
import WishlistView from './views/WishlistView';
import OffersView from './views/OffersView';
import ContactView from './views/ContactView';
import AdminView from './views/AdminView';
import CheckoutView from './views/CheckoutView';
import PrivacyPolicyView from './views/PrivacyPolicyView';
import TermsOfServiceView from './views/TermsOfServiceView';
import ReturnPolicyView from './views/ReturnPolicyView';
import OrderTrackingView from './views/OrderTrackingView';
import AdminLoginView from './views/AdminLoginView';

type View = 'home' | 'products' | 'productDetail' | 'cart' | 'wishlist' | 'offers' | 'contact' | 'admin' | 'checkout' | 'privacy' | 'terms' | 'return' | 'tracking';

const AppContent: React.FC = () => {
    const [currentView, setCurrentView] = useState<View>('home');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const { theme, isAdminLoggedIn } = useStore();

    React.useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);
    
    const navigateTo = (view: View, product: Product | null = null) => {
        setCurrentView(view);
        setSelectedProduct(product);
        window.scrollTo(0, 0);
    };

    const renderView = () => {
        switch (currentView) {
            case 'home':
                return <HomeView navigateTo={navigateTo} />;
            case 'products':
                return <ProductsView navigateTo={navigateTo} />;
            case 'productDetail':
                return selectedProduct ? <ProductDetailView product={selectedProduct} navigateTo={navigateTo} /> : <HomeView navigateTo={navigateTo} />;
            case 'cart':
                return <CartView navigateTo={navigateTo} />;
            case 'wishlist':
                return <WishlistView navigateTo={navigateTo} />;
            case 'offers':
                return <OffersView navigateTo={navigateTo} />;
            case 'contact':
                return <ContactView navigateTo={navigateTo} />;
            case 'admin':
                return isAdminLoggedIn ? <AdminView navigateTo={navigateTo} /> : <AdminLoginView />;
            case 'checkout':
                return <CheckoutView navigateTo={navigateTo} directProduct={selectedProduct} />;
            case 'privacy':
                return <PrivacyPolicyView />;
            case 'terms':
                return <TermsOfServiceView />;
            case 'return':
                return <ReturnPolicyView />;
            case 'tracking':
                return <OrderTrackingView />;
            default:
                return <HomeView navigateTo={navigateTo} />;
        }
    };

    return (
        <div className="flex flex-col min-h-screen font-sans text-gray-900 dark:text-gray-100 w-full overflow-x-hidden">
            <Header navigateTo={navigateTo} />
            <main className="flex-grow w-full px-2 sm:px-4 py-4 sm:py-8">
                <div className="max-w-7xl mx-auto">
                    {renderView()}
                </div>
            </main>
            <Footer navigateTo={navigateTo} />
        </div>
    );
};


const App: React.FC = () => {
    return (
        <StoreProvider>
            <AppContent />
        </StoreProvider>
    );
};

export default App;
