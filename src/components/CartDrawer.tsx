import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { X, ShoppingBag, Plus, Minus, Trash2, Tag, Gift, Percent, CreditCard } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onApplyCoupon: (code: string) => void;
  appliedCoupon: { code: string; percent: number } | null;
  onOpenCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onApplyCoupon,
  appliedCoupon,
  onOpenCheckout
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState<string>('');
  const [couponError, setCouponError] = useState<string>('');

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  // Free delivery criteria: 250 SAR
  const freeShippingThreshold = 250;
  const remainingForFreeShipping = freeShippingThreshold - subtotal;
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 25;

  const discountValue = appliedCoupon ? Math.round(subtotal * (appliedCoupon.percent / 100)) : 0;
  const total = subtotal - discountValue + shippingCost;

  const handleApplyCouponClick = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    if (code === 'ELEGANT15' || code === 'ANEEQ15') {
      onApplyCoupon(code);
      setCouponError('');
      setCouponCode('');
    } else {
      setCouponError('رمز الكوبون هذا غير صحيح، جرب الكود ANEEQ15');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs z-45 flex justify-start text-right" onClick={onClose}>
        
        {/* Left Side Slide Sheet */}
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'tween', duration: 0.35 }}
          className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
            <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer">
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="font-bold">سلة المشتريات الخاص بك</span>
              <ShoppingBag className="w-5 h-5 text-amber-500" />
            </div>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            
            {/* Free Shipping Dynamic tracker */}
            {subtotal > 0 && (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-2">
                {remainingForFreeShipping > 0 ? (
                  <p className="text-xs text-slate-650 leading-relaxed">
                    أضف <strong className="font-mono text-slate-900 font-extrabold">ر.س {remainingForFreeShipping}</strong> إضافية للحصول على خدمة <strong>توصيل مجاني بالكامل!</strong>
                  </p>
                ) : (
                  <p className="text-xs text-emerald-700 font-semibold flex items-center justify-start gap-1.5">
                    <Gift className="w-4 h-4 text-emerald-600 shrink-0" />
                    تهانينا! لقد حصلت على خدمة التوصيل المجاني لعتبة بيتك.
                  </p>
                )}
                {/* Visual Progress bar */}
                <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2.5 overflow-hidden">
                  <div 
                    className="bg-amber-600 h-full transition-all duration-500 rounded-full"
                    style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center space-y-3.5">
                <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">سلتك الحالية فارغة</h3>
                  <p className="text-xs text-slate-400 pt-1">تصفح الفئات المتاحة لملء السلة بأفضل العروض</p>
                </div>
                <button 
                  onClick={onClose}
                  className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold cursor-pointer transition-all"
                >
                  الرجوع للتسوق
                </button>
              </div>
            ) : (
              <div className="space-y-4 divide-y divide-slate-100">
                {cart.map((item, index) => (
                  <div key={`${item.product.id}-${item.selectedSize}`} className="flex gap-4 pt-4 first:pt-0">
                    {/* Item Image */}
                    <div className="w-20 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                      <img src={item.product.image} alt={item.product.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </div>

                    {/* Item Description Panel */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 leading-tight line-clamp-1">{item.product.title}</h4>
                        
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-md text-slate-600">
                            مقاس: <strong className="font-semibold">{item.selectedSize}</strong>
                          </span>
                          <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-md text-slate-600">
                            اللون: <strong className="font-semibold">{item.selectedColor}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xs font-bold text-slate-800 font-outfit">ر.س {item.product.price}</span>
                          {item.quantity > 1 && (
                            <span className="text-[10px] text-slate-400 font-mono">({item.product.price * item.quantity} ر.س)</span>
                          )}
                        </div>

                        {/* Quantity Buttons */}
                        <div className="flex items-center border border-slate-200 rounded-lg p-0.5 bg-slate-50">
                          <button
                            onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                            className="p-1 hover:bg-white text-slate-500 rounded-sm disabled:opacity-20 transition-all cursor-pointer"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold font-mono">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                            className="p-1 hover:bg-white text-slate-500 rounded-sm transition-all cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Delete Trigger */}
                    <button
                      onClick={() => onRemoveItem(index)}
                      className="text-slate-350 hover:text-red-500 p-1 rounded-lg align-top transition-colors cursor-pointer self-start"
                      title="حذف السلعة"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer calculation panel */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-100 bg-slate-50 space-y-4">
              
              {/* Promo Coupon Form */}
              <form onSubmit={handleApplyCouponClick} className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  تطبيق الكوبون
                </button>
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="كود الخصم (مثال: ANEEQ15)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white rounded-xl border border-slate-200 text-right uppercase"
                  />
                  <Tag className="w-3.5 h-3.5 text-slate-450 absolute left-3 top-2.5" />
                </div>
              </form>

              {couponError && (
                <p className="text-[10px] text-red-650 font-medium px-1">
                  {couponError}
                </p>
              )}

              {appliedCoupon && (
                <div className="p-2 py-1.5 bg-emerald-50 text-emerald-800 rounded-lg flex items-center justify-between text-[11px] font-semibold border border-emerald-100 animate-pulse">
                  <div className="flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5 text-emerald-600" />
                    <span>تم تفعيل كود: {appliedCoupon.code} (خصم {appliedCoupon.percent}%)</span>
                  </div>
                </div>
              )}

              {/* Price list details */}
              <div className="space-y-2 text-xs text-slate-650">
                <div className="flex justify-between">
                  <span>سعر المشتريات:</span>
                  <span className="font-outfit text-slate-800 font-bold">ر.س {subtotal}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-rose-600">
                    <span>قيمة الخصم المحتسبة:</span>
                    <span className="font-outfit">- ر.س {discountValue}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>قيمة رسوم التوصيل الشاحن:</span>
                  <span className="font-outfit text-slate-800">
                    {shippingCost === 0 ? <strong className="text-emerald-600 font-semibold">توصيل مجاني</strong> : `ر.س ${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-200 pt-3">
                  <span>المبلغ الكلي المستحق:</span>
                  <span className="font-outfit text-base text-slate-950">ر.س {total}</span>
                </div>
              </div>

              {/* Direct Checkout button */}
              <button
                onClick={onOpenCheckout}
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-transform hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <CreditCard className="w-4 h-4 text-emerald-300" />
                متابعة عملية الشراء الآمن والدفع
              </button>
            </div>
          )}
        </motion.div>
        
        {/* Transparent Clickable Area to Close */}
        <div className="flex-1 h-full" onClick={onClose} />
      </div>
    </AnimatePresence>
  );
}
