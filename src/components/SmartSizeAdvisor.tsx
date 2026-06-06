import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ruler, Activity, HelpCircle, Sparkles, X, ChevronRight } from 'lucide-react';

interface SmartSizeAdvisorProps {
  isOpen: boolean;
  onClose: () => void;
  productCategory?: string; // We can adjust advice per category
}

export default function SmartSizeAdvisor({ isOpen, onClose, productCategory }: SmartSizeAdvisorProps) {
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);
  const [advice, setAdvice] = useState<{ size: string; msg: string } | null>(null);

  const calculateSize = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple robust size recommendation algorithm
    let size = 'M';
    let bmi = weight / ((height / 100) * (height / 100));
    
    if (bmi < 18.5) {
      size = height < 165 ? 'XS' : 'S';
    } else if (bmi >= 18.5 && bmi < 24.9) {
      if (height < 170) size = 'S';
      else if (height > 185) size = 'L';
      else size = 'M';
    } else if (bmi >= 24.9 && bmi < 29.9) {
      if (height < 170) size = 'M';
      else if (height > 185) size = 'XL';
      else size = 'L';
    } else {
      size = height > 180 ? 'XXL' : 'XL';
    }

    let msg = '';
    if (productCategory === 'kids') {
      msg = 'للأطفال، المقاسات تعتمد على العمر بالسنوات. ننصح باختيار مقاس واحد أكبر لتجنب النمو السريع!';
    } else {
      if (size === 'S' || size === 'XS') {
        msg = 'يناسب مظهرك الرياضي النحيف. القماش مريح وقابل للتمدّد البسيط.';
      } else if (size === 'M') {
        msg = 'هذا هو المقاس الأكثر مبيعاً وملائمة لنسبة جسمك المتوازنة بشكل كلاسيكي.';
      } else if (size === 'L' || size === 'XL') {
        msg = 'القصّة توفر أريحية ممتازة حول الأكتاف والصدر لسهولة التحرك طوال اليوم.';
      } else {
        msg = 'قصة مريحة جداً وفضفاضة لمنحك أقصى درجات الشعور بالحرية والراحة.';
      }
    }

    setAdvice({ size, msg });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden text-right"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-slate-900 p-5 text-white flex items-center justify-between">
            <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/15 transition-all text-gray-300 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-amber-500 rounded-lg">
                <Ruler className="w-5 h-5 text-slate-900" />
              </div>
              <div>
                <h3 className="font-bold text-lg">مستشار القياس الذكي</h3>
                <p className="text-xs text-slate-300 font-light text-right">أوجد مقاسك الأنسب في ثوانٍ معدودة</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            {!advice ? (
              <form onSubmit={calculateSize} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">الطول (بالسنتيمتر): <span className="font-mono text-slate-900 font-bold">{height} سم</span></label>
                  <input
                    type="range"
                    min="100"
                    max="220"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer h-2 bg-slate-100 rounded-lg"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>100 سم</span>
                    <span>160 سم</span>
                    <span>220 سم</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">الوزن (بالكيلو جرام): <span className="font-mono text-slate-900 font-bold">{weight} كجم</span></label>
                  <input
                    type="range"
                    min="30"
                    max="150"
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer h-2 bg-slate-100 rounded-lg"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>30 كجم</span>
                    <span>90 كجم</span>
                    <span>150 كجم</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs text-slate-500 leading-relaxed flex gap-2">
                  <Activity className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p>تعتمد حساباتنا على مؤشر الكتل الجسدية القياسي الموصى به لقصات الملابس العصرية المحددة للعلامة التجارية لضمان الملاءمة المثلى.</p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                  حساب المقاس الأنسب لك
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-5"
              >
                <div className="text-center bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <p className="text-sm text-slate-500 font-medium">المقاس المقترح والمثالي لبنيتك هو:</p>
                  <div className="my-3 font-mono text-5xl font-black text-amber-650 bg-white inline-block px-7 py-3 rounded-2xl shadow-xs border border-slate-200">
                    {advice.size}
                  </div>
                  <p className="text-xs text-slate-600 px-3 leading-relaxed mt-2.5">
                    {advice.msg}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs text-center">
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="block text-slate-400 mb-0.5">الطول المدخل</span>
                    <strong className="text-slate-800 text-sm font-semibold">{height} سم</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="block text-slate-400 mb-0.5">الوزن المدخل</span>
                    <strong className="text-slate-800 text-sm font-semibold">{weight} كجم</strong>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setAdvice(null)}
                    className="flex-1 py-2.5 bg-slate-150 hover:bg-slate-200 text-slate-700 font-medium rounded-xl text-xs transition-all cursor-pointer"
                  >
                    تعديل البيانات
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-2.5 bg-slate-950 hover:bg-slate-900 text-white font-medium rounded-xl text-xs transition-all cursor-pointer"
                  >
                    فهمت، شكراً لك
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
