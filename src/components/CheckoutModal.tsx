import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, OrderDetails } from '../types';
import { X, CreditCard, ShieldCheck, ShoppingBag, Truck, Gift, Send, ClipboardCheck } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  appliedCoupon: { code: string; percent: number } | null;
  shippingCost: number;
  subtotal: number;
  discountValue: number;
  total: number;
  onOrderSuccess: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  appliedCoupon,
  shippingCost,
  subtotal,
  discountValue,
  total,
  onOrderSuccess
}: CheckoutModalProps) {
  const [form, setForm] = useState<OrderDetails>({
    fullName: '',
    email: '',
    phone: '',
    city: 'الرياض',
    address: '',
    paymentMethod: 'cash',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const [step, setStep] = useState<number>(1); // Step 1: Info & Shipping, Step 2: Payment, Step 3: Receipt Success
  const [orderId, setOrderId] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || form.fullName.trim().split(' ').length < 2) {
      setValidationError('الرجاء إدخال الاسم الثنائي على الأقل لتأكيد الشحن.');
      return;
    }
    if (!form.phone.trim() || form.phone.length < 9) {
      setValidationError('الرجاء إدخال رقم جوال صحيح (مثال: 05XXXXXXXX).');
      return;
    }
    if (!form.address.trim() || form.address.length < 5) {
      setValidationError('الرجاء تحديد عنوان ورقم شارع واضح للتوصيل المباشر.');
      return;
    }

    setValidationError('');
    setStep(2);
  };

  const handleCompletePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.paymentMethod === 'card') {
      if (!form.cardNumber || form.cardNumber.replace(/\s/g, '').length < 16) {
        setValidationError('رقم البطاقة الائتمانية غير صالح. يجب إدخال 16 رقماً.');
        return;
      }
      if (!form.cardExpiry || !form.cardExpiry.includes('/')) {
        setValidationError('الرجاء إدخال تاريخ انتهاء صلاحية صحيح بتنسيق MM/YY.');
        return;
      }
      if (!form.cardCvv || form.cardCvv.length < 3) {
        setValidationError('الرمز السري (CVV) المكون من 3 أرقام مطلوب.');
        return;
      }
    }

    // Generate random mock order ID
    const generatedId = `ANQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setValidationError('');
    setStep(3);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 md:p-6 z-50 overflow-y-auto" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.98 }}
          className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden text-right max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-slate-900 text-white p-5 flex items-center justify-between shrink-0">
            {step < 3 ? (
              <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            ) : <div />}
            <span className="font-bold text-lg">
              {step === 1 && 'معلومات الشحن والتوصيل'}
              {step === 2 && 'بوابة الدفع الآمنة'}
              {step === 3 && 'شكراً لك! تم تأكيد طلبك'}
            </span>
          </div>

          <div className="overflow-y-auto p-6 md:p-8 flex-1">
            {validationError && (
              <div className="mb-4 p-3 bg-red-50 text-red-650 rounded-xl border border-red-100 text-xs font-semibold">
                {validationError}
              </div>
            )}

            {/* Stepper Progress bar */}
            {step < 3 && (
              <div className="flex justify-between items-center mb-6 px-10">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white'}`}>
                    ١
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1">معلومات الشحن</span>
                </div>
                <div className={`flex-1 h-0.5 mx-2 ${step >= 2 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step === 2 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    ٢
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1">الدفع والأمان</span>
                </div>
              </div>
            )}

            {/* Step 1 Form */}
            {step === 1 && (
              <form onSubmit={handleStep1Submit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">الاسم الثنائي للمستلم *</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="ناشد أحمد"
                      value={form.fullName}
                      onChange={handleChange}
                      className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:bg-white focus:outline-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">البريد الإلكتروني</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="name@domain.com"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:bg-white focus:outline-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">رقم الجوال النشط *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="05XXXXXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm text-left font-mono focus:bg-white focus:outline-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">المدينة للتوصيل *</label>
                    <select
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:bg-white focus:outline-slate-800"
                    >
                      <option value="الرياض">الرياض</option>
                      <option value="جدة">جدة</option>
                      <option value="الدمام">الدمام</option>
                      <option value="مكة المكرمة">مكة المكرمة</option>
                      <option value="المدينة المنورة">المدينة المنورة</option>
                      <option value="الخبر">الخبر</option>
                      <option value="أبها">أبها</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">العنوان بالتفصيل وصندوق البريد للحي *</label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="اسم الشارع، رقم المبنى، اسم الحي"
                    value={form.address}
                    onChange={handleChange}
                    className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:bg-white focus:outline-slate-800"
                  />
                </div>

                {/* Shipping info indicator */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex gap-3 text-xs leading-relaxed text-slate-650">
                  <Truck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-800 mb-0.5">شحن وتعبئة فورية آمنة</p>
                    <p>سيتم توصيل طلبك إلى الموقع المحدد في غضون ٤٨ ساعة فقط لمدينة الرياض، و٢-٣ أيام لتوصيل المدن الأخرى، مع تغليف متميز وعالي النظافة.</p>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-1 px-4 border border-slate-200 text-slate-700 font-semibold rounded-xl text-sm hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    إلغاء الطلب
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md hover:shadow-lg transition-transform hover:scale-[1.01] cursor-pointer"
                  >
                    الاستمرار لاختيار طريقة الدفع
                  </button>
                </div>
              </form>
            )}

            {/* Step 2 Form */}
            {step === 2 && (
              <form onSubmit={handleCompletePayment} className="space-y-5">
                {/* Mode Selector */}
                <div className="grid grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ ...form, paymentMethod: 'cash' });
                    }}
                    className={`p-4 rounded-2xl border text-right transition-all cursor-pointer ${
                      form.paymentMethod === 'cash'
                        ? 'border-slate-900 bg-slate-50/50 shadow-xs'
                        : 'border-slate-200 opacity-75'
                    }`}
                  >
                    <ClipboardCheck className={`w-5 h-5 mb-2 ${form.paymentMethod === 'cash' ? 'text-slate-900' : 'text-slate-400'}`} />
                    <span className="block text-xs font-bold text-slate-800">الدفع عند الاستلام</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">ادفع كاش/بطاقة عند باب بيتك</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setForm({ ...form, paymentMethod: 'card' });
                    }}
                    className={`p-4 rounded-2xl border text-right transition-all cursor-pointer ${
                      form.paymentMethod === 'card'
                        ? 'border-slate-900 bg-slate-50/50 shadow-xs'
                        : 'border-slate-200 opacity-75'
                    }`}
                  >
                    <CreditCard className={`w-5 h-5 mb-2 ${form.paymentMethod === 'card' ? 'text-slate-900' : 'text-slate-400'}`} />
                    <span className="block text-xs font-bold text-slate-800">الدفع الإلكتروني الآمن</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">فيزا، مدى، ماستركارد</span>
                  </button>
                </div>

                {/* Card input mockup fields */}
                {form.paymentMethod === 'card' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-150"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex gap-1.5 opacity-60">
                        <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-5 object-contain" />
                        <img src="https://img.icons8.com/color/48/mastercard.png" alt="MasterCard" className="h-5 object-contain" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-500">أدخل تفاصيل بطاقة الصراف</span>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-slate-400 mb-1">رقم بطاقة الائتمان (16 رقماً) *</label>
                      <input
                        type="text"
                        name="cardNumber"
                        required={form.paymentMethod === 'card'}
                        maxLength={19}
                        placeholder="٤٢٤٢  ٤٢٤٢  ٤٢٤٢  ٤٢٤٢"
                        value={form.cardNumber}
                        onChange={(e) => {
                          // formatted with spaces
                          const v = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                          setForm({ ...form, cardNumber: v });
                        }}
                        className="w-full p-2.5 bg-white rounded-xl border border-slate-200 text-xs font-mono text-left focus:outline-slate-800 placeholder-slate-350"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">تاريخ الصلاحية (MM/YY) *</label>
                        <input
                          type="text"
                          name="cardExpiry"
                          required={form.paymentMethod === 'card'}
                          maxLength={5}
                          placeholder="١٢/٢٧"
                          value={form.cardExpiry}
                          onChange={(e) => {
                            let val = e.target.value;
                            if (val.length === 2 && !val.includes('/')) {
                              val += '/';
                            }
                            setForm({ ...form, cardExpiry: val });
                          }}
                          className="w-full p-2.5 bg-white rounded-xl border border-slate-200 text-xs font-mono text-left focus:outline-slate-800"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">رمز الأمان (CVV) *</label>
                        <input
                          type="password"
                          name="cardCvv"
                          required={form.paymentMethod === 'card'}
                          maxLength={3}
                          placeholder="***"
                          value={form.cardCvv}
                          onChange={handleChange}
                          className="w-full p-2.5 bg-white rounded-xl border border-slate-200 text-xs font-mono text-left focus:outline-slate-800"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {form.paymentMethod === 'cash' && (
                  <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100 text-xs text-amber-850 leading-relaxed">
                    ملاحظة: تضاف رسوم توصيل ودفع نقدي مستقلة بقيمة <strong>١٥ ريال سعودي</strong> مستحقة عند الاستلام للشركات الشاحنة إذا لم تدفع إلكترونياً.
                  </div>
                )}

                {/* Checkout pricing sum */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2.5 text-xs font-medium">
                  <div className="flex justify-between">
                    <span className="text-slate-400">مجموع المشتريات:</span>
                    <span className="text-slate-800 font-outfit">ر.س {subtotal}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-rose-600">
                      <span>كوبون الخصم ({appliedCoupon.code}):</span>
                      <span className="font-outfit">- ر.س {discountValue}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-400">تكلفة التعبئة والخدمة:</span>
                    <span className="text-slate-800 font-outfit">
                      {shippingCost === 0 ? 'مجاني' : `ر.س ${shippingCost}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2.5 text-sm font-bold">
                    <span className="text-slate-900">المجموع النهائي المستحق:</span>
                    <span className="text-slate-950 font-outfit text-base">ر.س {total + (form.paymentMethod === 'cash' ? 15 : 0)}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="py-2.5 px-4 border border-slate-200 text-slate-700 font-semibold rounded-xl text-xs hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    الرجوع للتسليم
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    تأكيد وإتمام الطلب بصورة آمنة
                  </button>
                </div>
              </form>
            )}

            {/* Step 3 Success Receipt */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-650 rounded-full flex items-center justify-center mb-4">
                    <ClipboardCheck className="w-8 h-8 animate-bounce" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-900">أهلاً {form.fullName}، تمت عملية الشراء بنجاح!</h3>
                  <p className="text-xs text-slate-500 mt-1">رقم تتبع الطلب الخاص بك هو: <strong className="font-mono text-slate-900 font-extrabold">{orderId}</strong></p>
                </div>

                {/* Elegant Receipt details */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-right space-y-4 max-w-md mx-auto text-xs">
                  <h4 className="border-b border-slate-200 pb-2 text-slate-800 font-bold flex items-center justify-between">
                    <span>تفاصيل الفاتورة الإلكترونية</span>
                    <span className="text-slate-400 font-normal">رقم {orderId}</span>
                  </h4>

                  <div className="space-y-2">
                    <p className="flex justify-between text-slate-500">
                      <span>المرسل إليه:</span>
                      <strong className="text-slate-800">{form.fullName}</strong>
                    </p>
                    <p className="flex justify-between text-slate-500">
                      <span>عنوان التوصيل السريع:</span>
                      <strong className="text-slate-800">{form.city}، {form.address}</strong>
                    </p>
                    <p className="flex justify-between text-slate-500">
                      <span>جوال المستفيد:</span>
                      <strong className="text-slate-800 font-mono">{form.phone}</strong>
                    </p>
                    <p className="flex justify-between text-slate-500">
                      <span>طريقة الدفع المعمدة:</span>
                      <strong className="text-slate-800">
                        {form.paymentMethod === 'cash' ? 'الدفع نقداً عند باب المنزل' : 'بطاقة ائتمان آمنة'}
                      </strong>
                    </p>
                  </div>

                  <div className="border-t border-dashed border-slate-200 pt-3 space-y-1.5">
                    {cart.map((item, idx) => (
                      <p key={idx} className="flex justify-between text-slate-600">
                        <span className="line-clamp-1">{item.product.title} (مقاس {item.selectedSize}) × {item.quantity}</span>
                        <span className="font-outfit text-[11px]">ر.س {item.product.price * item.quantity}</span>
                      </p>
                    ))}
                  </div>

                  <div className="border-t border-slate-350 pt-2.5 flex justify-between font-extrabold text-sm text-slate-900">
                    <span>إجمالي المبلّغ النهائي المدفوع:</span>
                    <span className="font-outfit text-amber-700">ر.س {total + (form.paymentMethod === 'cash' ? 15 : 0)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-[10px] text-center leading-relaxed">
                    تم إرسال فاتورة وتتبع لخط سير الشاحنة على بريدك {form.email || 'المدخل'}. سيتواصل مع مندوبنا عبر رقم الجوال {form.phone} قريباً.
                  </div>

                  <button
                    onClick={() => {
                      onOrderSuccess();
                      setStep(1);
                      onClose();
                    }}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-transform cursor-pointer"
                  >
                    مواصلة الاستكشاف والتسوق
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
