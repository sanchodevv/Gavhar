import React from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, ShoppingCart, Globe, User } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Language } from '../types';

const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const {
    language,
    setLanguage,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    isCartOpen,
    setIsCartOpen,
    getCartItemsCount,
    user,
    isAuthenticated
  } = useStore();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const cartItemsCount = getCartItemsCount();

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-red-600 to-yellow-500 text-white p-2 rounded-lg font-bold text-xl">
              G
            </div>
            <span className="text-2xl font-bold text-gray-800">Gavhar</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-gray-700 hover:text-red-600 font-medium transition-colors"
            >
              {t('nav.home')}
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="text-gray-700 hover:text-red-600 font-medium transition-colors"
            >
              {t('nav.menu')}
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-red-600 font-medium transition-colors"
            >
              {t('nav.about')}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-red-600 font-medium transition-colors"
            >
              {t('nav.contact')}
            </button>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-red-600 transition-colors">
                <Globe className="w-5 h-5" />
                <span className="text-sm font-medium uppercase">{language}</span>
              </button>
              <div className="absolute right-0 top-full mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[80px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 ${language === 'en' ? 'text-red-600 font-medium' : 'text-gray-700'}`}
                >
                  EN
                </button>
                <button
                  onClick={() => handleLanguageChange('ru')}
                  className={`block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 ${language === 'ru' ? 'text-red-600 font-medium' : 'text-gray-700'}`}
                >
                  RU
                </button>
                <button
                  onClick={() => handleLanguageChange('uz')}
                  className={`block w-full px-4 py-2 text-left text-sm hover:bg-gray-100 ${language === 'uz' ? 'text-red-600 font-medium' : 'text-gray-700'}`}
                >
                  UZ
                </button>
              </div>
            </div>

            {/* User Profile */}
            <button className="hidden md:flex items-center space-x-1 text-gray-700 hover:text-red-600 transition-colors">
              <User className="w-5 h-5" />
              {isAuthenticated() && <span className="text-sm">{user?.name}</span>}
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative flex items-center space-x-1 text-gray-700 hover:text-red-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-red-600 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              <button
                onClick={() => scrollToSection('hero')}
                className="text-left text-gray-700 hover:text-red-600 font-medium transition-colors"
              >
                {t('nav.home')}
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="text-left text-gray-700 hover:text-red-600 font-medium transition-colors"
              >
                {t('nav.menu')}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-700 hover:text-red-600 font-medium transition-colors"
              >
                {t('nav.about')}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-700 hover:text-red-600 font-medium transition-colors"
              >
                {t('nav.contact')}
              </button>
              <button className="text-left text-gray-700 hover:text-red-600 font-medium transition-colors flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{t('nav.profile')}</span>
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;