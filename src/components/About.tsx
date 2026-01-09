import React from 'react';
import { useTranslation } from 'react-i18next';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About: React.FC = () => {
  const { t } = useTranslation();

  const stats = [
    { icon: Users, number: '10K+', label: 'Happy Customers' },
    { icon: Award, number: '5', label: 'Years Experience' },
    { icon: Clock, number: '30', label: 'Min Delivery' },
    { icon: Heart, number: '99%', label: 'Satisfaction Rate' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-red-600 font-semibold text-lg">About Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                We Serve Quality Food Since 2020
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {t('footer.aboutText')} Our commitment to excellence has made us a favorite destination for food lovers across the city.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white p-3 rounded-lg">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Premium Quality</h4>
                  <p className="text-gray-600">We source only the finest ingredients to ensure every bite is delicious.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-yellow-500 text-white p-3 rounded-lg">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Fast Delivery</h4>
                  <p className="text-gray-600">Your food arrives hot and fresh within 30 minutes or less.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-600 text-white p-3 rounded-lg">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Customer Satisfaction</h4>
                  <p className="text-gray-600">We're committed to making every meal experience memorable.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/2282532/pexels-photo-2282532.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Kitchen"
                className="rounded-2xl shadow-lg"
              />
              <img
                src="https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Chef"
                className="rounded-2xl shadow-lg mt-8"
              />
            </div>
            
            {/* Stats Card */}
            <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-6 border">
              <div className="grid grid-cols-2 gap-4">
                {stats.map(({ icon: Icon, number, label }, index) => (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-2">
                      <Icon className="w-6 h-6 text-red-600" />
                    </div>
                    <div className="font-bold text-gray-800 text-lg">{number}</div>
                    <div className="text-gray-600 text-sm">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;