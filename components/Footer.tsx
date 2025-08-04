
import React from 'react';
import { FacebookIcon, TwitterIcon, InstagramIcon, StoreIcon } from './icons/Icons';
import { useStore } from '../context/StoreContext';

interface FooterProps {
    navigateTo?: (view: string) => void;
}

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
    const { storeSettings, storeAppearance } = useStore();
    return (
        <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-right">
                    <div>
                        <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                            <StoreIcon className="w-8 h-8 text-primary" />
                            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{storeSettings.storeName}</h2>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400">{storeSettings.storeDescription}</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">روابط سريعة</h3>
                        <ul className="space-y-2">
                            <li><button onClick={() => navigateTo && navigateTo('privacy')} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light">سياسة الخصوصية</button></li>
                            <li><button onClick={() => navigateTo && navigateTo('terms')} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light">شروط الاستخدام</button></li>
                            <li><button onClick={() => navigateTo && navigateTo('return')} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light">سياسة الإرجاع</button></li>
                            <li><button onClick={() => navigateTo && navigateTo('tracking')} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light">تتبع طلبك</button></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">تواصل معنا</h3>
                        <div className="flex justify-center md:justify-start space-x-4 space-x-reverse">
                            <a href={storeSettings.socialLinks.facebook} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light"><FacebookIcon className="w-6 h-6" /></a>
                            <a href={storeSettings.socialLinks.twitter} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light"><TwitterIcon className="w-6 h-6" /></a>
                            <a href={storeSettings.socialLinks.instagram} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light"><InstagramIcon className="w-6 h-6" /></a>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">اشترك في نشرتنا البريدية</h3>
                        <form className="flex">
                            <input type="email" placeholder="بريدك الإلكتروني" className="w-full p-2 rounded-r-md border border-gray-300 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary" />
                            <button className="bg-primary hover:bg-primary-dark text-white p-2 rounded-l-md transition-colors">إشتراك</button>
                        </form>
                    </div>
                </div>
                <div className="text-center text-gray-500 dark:text-gray-400 mt-8 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p>{storeAppearance.copyrightText || `© ${new Date().getFullYear()} ${storeSettings.storeName}. جميع الحقوق محفوظة`}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
