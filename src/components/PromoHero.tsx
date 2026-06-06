import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Percent, Truck, ClipboardCheck } from 'lucide-react';

interface PromoSlide {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ReactNode;
  bgGradient: string;
  textColor: string;
  subtextColor: string;
  code?: string;
  isDark?: boolean;
}

export default function PromoHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: PromoSlide[] = [
    {
      id: 1,
      title: 'أناقة\nبلا حدود.',
      subtitle: 'اكتشف تشكيلة صيف ٢٠٢٦ المستوحاة من هدوء الطبيعة والأقطان العضوية الراقية ذات الجودة الفائقة.',
      badge: 'وصل حديثاً',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      bgGradient: 'bg-[#1A1A1A] text-white',
      textColor: 'text-white',
      subtextColor: 'text-white/70',
      isDark: true
    },
    {
      id: 2,
      title: 'خصم حقيقي\nيصل إلى ٣٠٪-',
      subtitle: 'استخدم كوبون الخصم الخاص لتحصل فوراً على قيمة مضافة مع تعبئة متميزة لكافة إكسسواراتنا الأنيقة.',
      badge: 'عرض حصري',
      icon: <Percent className="w-4 h-4 text-emerald-500" />,
      bgGradient: 'bg-[#1E293B]',
      textColor: 'text-white',
      subtextColor: 'text-emerald-100/70',
      code: 'ANEEQ15',
      isDark: true
    },
    {
      id: 3,
      title: 'شحن وتوصيل\nلعتبة المنزل',
      subtitle: 'شحن سريع ومجاني بالكامل لكافة أرجاء مدن المملكة بمجرد وصول سلة مشترياتك إلى ٢٥٠ ر.س.',
      badge: 'خدمة سريعة',
      icon: <Truck className="w-4 h-4 text-blue-500" />,
      bgGradient: 'bg-amber-100',
      textColor: 'text-slate-900',
      subtextColor: 'text-slate-700/80',
      isDark: false
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative mb-8 overflow-hidden rounded-[36px] md:rounded-[40px] h-[340px] md:h-[400px] shadow-sm select-none border border-slate-100/50">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className={`absolute inset-0 flex flex-col justify-end p-8 md:p-14 ${slides[currentSlide].bgGradient}`}
        >
          {/* Aesthetic background gradients for dark slides */}
          {slides[currentSlide].isDark && (
            <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-indigo-500 via-purple-500 to-amber-500 pointer-events-none" />
          )}
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          {/* Badge position top-right */}
          <div className="absolute top-6 md:top-8 right-6 md:right-8 z-10">
            <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold shadow-xs border ${
              slides[currentSlide].isDark 
                ? 'bg-white/10 backdrop-blur-md text-white border-white/25' 
                : 'bg-white text-slate-800 border-slate-200'
            }`}>
              {slides[currentSlide].icon}
              {slides[currentSlide].badge}
            </span>
          </div>

          <div className="max-w-xl text-right relative z-10">
            <h2 className={`text-4xl md:text-6xl font-black ${slides[currentSlide].textColor} leading-[1.1] tracking-tight whitespace-pre-line mb-4`}>
              {slides[currentSlide].title}
            </h2>
            <p className={`text-xs md:text-sm ${slides[currentSlide].subtextColor} leading-relaxed font-medium max-w-md`}>
              {slides[currentSlide].subtitle}
            </p>

            {slides[currentSlide].code && (
              <div className="mt-4 flex items-center gap-2 justify-start">
                <span className="text-xs text-white/50 font-bold">رمز الكود:</span>
                <span className="inline-block px-3 py-1 font-mono text-xs bg-white/10 text-amber-300 font-extrabold border border-white/20 rounded-lg backdrop-blur-xs">
                  {slides[currentSlide].code}
                </span>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Control Dots custom styled */}
      <div className="absolute bottom-6 left-8 flex items-center gap-2 z-15">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentSlide === index 
                ? (slides[currentSlide].isDark ? 'bg-white w-7' : 'bg-slate-900 w-7') 
                : (slides[currentSlide].isDark ? 'bg-white/30 w-2 hover:bg-white/50' : 'bg-slate-300 w-2 hover:bg-slate-400')
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

