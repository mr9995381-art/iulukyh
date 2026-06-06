import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { Ruler, Star, X, Check, ShoppingBag, Plus, Minus, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SmartSizeAdvisor from './SmartSizeAdvisor';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
}

export default function ProductQuickView({ product, onClose, onAddToCart }: ProductQuickViewProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<{ name: string; class: string } | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [isSizeWizardOpen, setIsSizeWizardOpen] = useState<boolean>(false);
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0] || null);
      setActiveImage(product.image);
      setQuantity(1);
      setIsAdded(false);
      setErrorMsg('');
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setErrorMsg('الرجاء اختيار المقاس المطلوب أولاً');
      return;
    }
    if (!selectedColor) {
      setErrorMsg('الرجاء اختيار اللون المطلوب أولاً');
      return;
    }

    onAddToCart(product, selectedSize, selectedColor.name, quantity);
    setIsAdded(true);
    setErrorMsg('');
    
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1500);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 md:p-6 z-50 overflow-y-auto" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden text-right"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Left: Product Images Gallery */}
            <div className="p-4 md:p-6 bg-slate-50 flex flex-col justify-between">
              <div className="relative aspect-[4/5] bg-white rounded-2xl overflow-hidden shadow-xs">
                <img
                  src={activeImage}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {discount && (
                  <span className="absolute top-4 right-4 px-3 py-1 bg-red-500 text-white text-xs font-black rounded-full shadow-md">
                    خصم حصري {discount}%
                  </span>
                )}
              </div>

              {/* Multi-images Carousel Indicators */}
              {product.images.length > 1 && (
                <div className="flex gap-2.5 mt-3 justify-center">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(img)}
                      className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImage === img ? 'border-slate-800 scale-102 shadow-xs' : 'border-transparent opacity-70'
                      }`}
                    >
                      <img src={img} alt="عرض إضافي" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Details Panel */}
            <div className="p-6 md:p-8 flex flex-col justify-between relative">
              {/* Close Button top-left for RTL layout */}
              <button
                onClick={onClose}
                className="absolute top-4 left-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-all text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-5">
                {/* Product Meta */}
                <div>
                  <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 font-semibold rounded-full">
                    {product.categoryLabel}
                  </span>
                  
                  <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2.5 leading-snug">
                    {product.title}
                  </h2>
                  
                  {/* Rating block */}
                  <div className="flex items-center gap-1.5 mt-2 justify-start">
                    <span className="text-xs text-slate-400 font-medium font-outfit">({product.reviewsCount} مراجعة من المشترين)</span>
                    <span className="text-sm font-black text-slate-800 font-outfit mr-1">{product.rating}</span>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Price tag */}
                <div className="flex items-baseline gap-3 py-1">
                  <span className="text-2xl font-black text-slate-900 font-outfit">ر.س {product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-sm text-slate-400 line-through font-outfit">ر.س {product.originalPrice}</span>
                      <span className="text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-md font-bold">
                        وفر {product.originalPrice - product.price} ر.س
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 font-light leading-relaxed">
                  {product.description}
                </p>

                {/* Detailed Fabric & Origin Specs */}
                <div className="grid grid-cols-2 gap-3.5 pt-1 text-xs">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100/50">
                    <span className="text-slate-400 block mb-0.5">ألياف النسيج</span>
                    <strong className="text-slate-700 font-medium">{product.fabric}</strong>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100/50">
                    <span className="text-slate-400 block mb-0.5">حالة التوافر</span>
                    <strong className="text-emerald-600 font-medium">موجود بالمخزن وساهل الشحن</strong>
                  </div>
                </div>

                {/* Color Selector */}
                <div>
                  <span className="text-xs font-semibold text-slate-500 block mb-2">اختر اللون: {selectedColor?.name}</span>
                  <div className="flex gap-2.5 justify-start">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-8 h-8 rounded-full cursor-pointer flex items-center justify-center transition-all ${
                          selectedColor?.name === color.name 
                            ? 'ring-2 ring-slate-800 ring-offset-2 scale-102 shadow-xs' 
                            : 'opacity-75 hover:opacity-100'
                        } ${color.class}`}
                      >
                        {selectedColor?.name === color.name && (
                          <Check className={`w-4 h-4 ${color.name === 'أبيض' ? 'text-slate-900' : 'text-white'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selector + Advisor link */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <button
                      onClick={() => setIsSizeWizardOpen(true)}
                      className="text-xs text-amber-700 hover:text-amber-850 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      مساعد المقاسات الذكي؟
                    </button>
                    <span className="text-xs font-semibold text-slate-500">اختر المقاس الملائم:</span>
                  </div>
                  <div className="flex gap-2 justify-start">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-10 h-10 px-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-slate-900 border-slate-900 text-white font-bold'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-450'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Error feedback if any */}
                {errorMsg && (
                  <p className="text-xs font-medium text-red-600 bg-red-50 p-2 rounded-lg border border-red-100">
                    {errorMsg}
                  </p>
                )}
              </div>

              {/* Purchase/Cart footer */}
              <div className="pt-6 border-t border-slate-100 mt-6 flex flex-col sm:flex-row gap-4 items-center">
                {/* Quantity Controls */}
                <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50/50 p-1 select-none w-full sm:w-auto justify-between">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="p-2 hover:bg-white text-slate-600 hover:text-slate-900 font-black rounded-lg disabled:opacity-30 transition-all cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-mono font-bold text-slate-800 text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="p-2 hover:bg-white text-slate-600 hover:text-slate-900 font-bold rounded-lg transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add standard button */}
                <button
                  onClick={handleAddToCart}
                  disabled={isAdded}
                  className={`flex-1 w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2.5 cursor-pointer ${
                    isAdded 
                      ? 'bg-emerald-650 text-white shadow-emerald-100' 
                      : 'bg-slate-900 hover:bg-slate-800 text-white hover:scale-[1.01]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4.5 h-4.5 animate-bounce" />
                      تمت الإضافة بنجاح!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4.5 h-4.5" />
                      إضافة لسلة المشتريات
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Size Advisor Dialog */}
      <SmartSizeAdvisor
        isOpen={isSizeWizardOpen}
        onClose={() => setIsSizeWizardOpen(false)}
        productCategory={product.category}
      />
    </AnimatePresence>
  );
}
