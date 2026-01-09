import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Star, Clock, Truck } from 'lucide-react';

const Hero: React.FC = () => {
  const { t } = useTranslation();

  const scrollToMenu = () => {
    const menuElement = document.getElementById('menu');
    if (menuElement) {
      menuElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-gradient-to-br from-red-600 via-red-700 to-yellow-600 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ffffff&quot; fill-opacity=&quot;0.1&quot;%3E%3Ccircle cx=&quot;30&quot; cy=&quot;30&quot; r=&quot;4&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-yellow-300">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <span className="text-sm font-medium">Rated #1 Fast Food</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                {t('hero.title')}
                <span className="block text-yellow-300">Gavhar</span>
              </h1>
              
              <p className="text-xl md:text-2xl font-medium text-red-100">
                {t('hero.subtitle')}
              </p>
              
              <p className="text-lg text-red-100 max-w-md leading-relaxed">
                {t('hero.description')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToMenu}
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 hover:shadow-lg flex items-center justify-center space-x-2"
              >
                <span>{t('hero.orderNow')}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button
                onClick={scrollToMenu}
                className="border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-all"
              >
                {t('hero.viewMenu')}
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3 text-red-100">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold">Fast Delivery</div>
                  <div className="text-sm">30 min or less</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 text-red-100">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold">Free Delivery</div>
                  <div className="text-sm">Orders over $25</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 text-red-100">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold">Top Quality</div>
                  <div className="text-sm">Fresh ingredients</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Delicious Burger"
                className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300"
              />
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -left-6 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold shadow-lg animate-bounce">
                Fresh!
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-white text-red-600 px-4 py-2 rounded-full font-bold shadow-lg">
                $12.99
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl transform rotate-6 scale-105 opacity-20"></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
          <span className="text-sm font-medium">Scroll Down</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;