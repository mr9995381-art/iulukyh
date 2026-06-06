import React, { useState, useEffect } from 'react';
import { products } from './data';
import { Product, CartItem, CategoryFilter } from './types';
import Navbar from './components/Navbar';
import PromoHero from './components/PromoHero';
import ProductCard from './components/ProductCard';
import ProductQuickView from './components/ProductQuickView';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import SmartSizeAdvisor from './components/SmartSizeAdvisor';
import { ShieldCheck, ArrowRight, Compass, Truck, RefreshCw, MessageSquare, Info, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Cart state initialization with local persistence
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('aneeq_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortOption] = useState<string>('default'); // 'default', 'price-low', 'price-high', 'max-rating'

  // Modal display states
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isSizeAdvisorOpen, setIsSizeAdvisorOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Discount code coupon state
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; percent: number } | null>(null);

  // Favorites state list just for user delight
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('aneeq_fav');
    return saved ? JSON.parse(saved) : [];
  });

  // Persists values
  useEffect(() => {
    localStorage.setItem('aneeq_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aneeq_fav', JSON.stringify(favorites));
  }, [favorites]);

  // Cart operations
  const handleAddToCart = (product: Product, size: string, color: string, quantity: number = 1) => {
    setCart((prev) => {
      // check if it already exists with identical size/color combination
      const existingIdx = prev.findIndex(item => 
        item.product.id === product.id && 
        item.selectedSize === size &&
        item.selectedColor === color
      );

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      } else {
        return [...prev, { product, selectedSize: size, selectedColor: color, quantity }];
      }
    });
  };

  const handleUpdateQuantity = (index: number, quantity: number) => {
    setCart((prev) => {
      const next = [...prev];
      next[index].quantity = quantity;
      return next;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleApplyCoupon = (code: string) => {
    setAppliedCoupon({ code, percent: 15 }); // Standard 15% discount for selected coupon codes
  };

  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  // Pricing calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const freeShippingThreshold = 250;
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 25;
  const discountValue = appliedCoupon ? Math.round(subtotal * (appliedCoupon.percent / 100)) : 0;
  const total = subtotal - discountValue + shippingCost;

  // Filter & Search & Sort logic
  const filteredProducts = products
    .filter((prod) => {
      const matchCategory = selectedCategory === 'all' || prod.category === selectedCategory;
      const matchSearch = prod.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.fabric.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    })
    .sort((a, b) => {
      if (sortOption === 'price-low') return a.price - b.price;
      if (sortOption === 'price-high') return b.price - a.price;
      if (sortOption === 'max-rating') return b.rating - a.rating;
      return 0; // default (no sorting)
    });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col font-cairo">
      
      {/* Primary Navigation System */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setSearchQuery(''); // clear search on category switches for intuitive flow
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenSizeAdvisor={() => setIsSizeAdvisorOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full text-right">
        
        {/* Dynamic Marketing Offers Carousels */}
        <PromoHero />

        {/* Dynamic Filters header & Controls as a sleek bento board */}
        <div className="bg-white p-5 rounded-[28px] border border-gray-100/60 flex flex-col sm:flex-row gap-4 justify-between items-center mb-8 shadow-xs">
          <div className="text-right w-full sm:w-auto">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">الكتالوج المعاصر</span>
            <h2 className="text-base font-black text-gray-900 mt-0.5">
              تم العثور على <span className="font-outfit font-black text-red-650 px-1 bg-red-50 rounded-md">{filteredProducts.length}</span> قطع فريدة ملائمة
            </h2>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <span className="text-xs text-gray-400 font-bold">ترتيب المظهر:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="px-4 py-2.5 bg-[#FAF9F6] border border-gray-200 text-xs font-black rounded-xl outline-none focus:bg-white focus:border-black cursor-pointer transition-all"
            >
              <option value="default">(الأحدث والأكثر مبيعاً)</option>
              <option value="price-low">السعر: من الأقل إلى الأعلى</option>
              <option value="price-high">السعر: من الأعلى إلى الأقل</option>
              <option value="max-rating">التقييم: الأعلى تقييماً</option>
            </select>
          </div>
        </div>

        {/* Product Catalog Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setSelectedProduct(p)}
                onAddToCart={(p, size, color) => handleAddToCart(p, size, color, 1)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[32px] border border-gray-100 p-12 text-center max-w-lg mx-auto space-y-4 my-10 shadow-sm">
            <div className="w-16 h-16 bg-[#FAF9F6] text-gray-400 rounded-full flex items-center justify-center mx-auto">
              <Compass className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-black text-gray-900 text-lg font-cairo">لا توجد قطع ملائمة لبحثك</h3>
              <p className="text-xs text-gray-400 mt-1 font-medium">تأكد من كتابة الكلمات الإملائية بشكل صحيح أو غير القسم المختار.</p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSortOption('default');
              }}
              className="px-6 py-3 bg-black text-white hover:bg-gray-900 rounded-2xl text-xs font-black transition-all cursor-pointer"
            >
              عرض كل المنتجات
            </button>
          </div>
        )}

        {/* Benefits & Trust Ribbon section (Asymmetrical Bento Cells) */}
        <div className="mt-16 text-right mb-4">
          <span className="text-[10px] text-gray-450 font-bold uppercase tracking-widest">قيم مستدامة</span>
          <h3 className="text-2xl font-black text-gray-905 font-cairo mt-0.5">لماذا تتسوق من أَنِـــيق؟</h3>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-[#E2EAF4] rounded-[32px] p-8 flex flex-col justify-between items-start text-right min-h-[220px] shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 left-0 text-7xl opacity-15 select-none font-black translate-x-3 -translate-y-3">✨</div>
            <div className="w-12 h-12 bg-white/60 backdrop-blur-xs rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-2xs">
              🚚
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-blue-800 tracking-wider">سرعة فائقة</span>
              <h4 className="font-black text-lg text-blue-950 mt-1 font-cairo">توصيل سريع مجاني للمملكة</h4>
              <p className="text-xs text-blue-900/70 mt-2 leading-relaxed font-semibold">
                نشحن طلبيات الأناقة بكل حرص ومحبة لتبلغ باب منزلك في غضون ٢ إلى ٤ أيام شحن مباشر متميز.
              </p>
            </div>
          </div>
          
          <div className="bg-[#FEE2E2] rounded-[32px] p-8 flex flex-col justify-between items-start text-right min-h-[220px] shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 left-0 text-7xl opacity-15 select-none font-black translate-x-3 -translate-y-3">🧥</div>
            <div className="w-12 h-12 bg-white/60 backdrop-blur-xs rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-2xs">
              🔄
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-red-800 tracking-wider">مرونة مطلقة</span>
              <h4 className="font-black text-lg text-red-950 mt-1 font-cairo">استبدال واسترجاع مرن</h4>
              <p className="text-xs text-red-900/70 mt-2 leading-relaxed font-semibold">
                لم يرق لك المقاس؟ نوفر لك خيار استبدال أو استرجاع مجاني مريح بالكامل في غضون ١٤ يوماً من استلام طلبك.
              </p>
            </div>
          </div>

          <div className="bg-amber-100/95 rounded-[32px] p-8 flex flex-col justify-between items-start text-right min-h-[220px] shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 left-0 text-7xl opacity-15 select-none font-black translate-x-3 -translate-y-3">👛</div>
            <div className="w-12 h-12 bg-white/60 backdrop-blur-xs rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-2xs">
              🛡️
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-amber-850 tracking-wider">مدار الساعة</span>
              <h4 className="font-black text-lg text-amber-950 mt-1 font-cairo">دعم فني حقيقي متفاعل</h4>
              <p className="text-xs text-amber-900/70 mt-2 leading-relaxed font-semibold">
                فريق خدمة العملاء جاهز للإجابة على استفساراتكم ومساعدتكم في اختيار القياس الأمثل طوال اليوم.
              </p>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions mapped to Bento Slots */}
        <section className="mb-14">
          <div className="mb-6 flex flex-col text-right">
            <span className="text-[10px] text-gray-450 font-bold uppercase tracking-widest">إجابات مباشرة</span>
            <h3 className="text-2xl font-black text-gray-900 font-cairo mt-0.5">الأسئلة المتداولة من المشترين</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex gap-5 items-start">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-xl shrink-0">✨</div>
              <div className="text-right">
                <h5 className="font-black text-sm text-[#111111] flex items-center gap-1.5 justify-start font-cairo leading-tight">
                  كيف أختار المقاس الأنسب لي عند الطلب؟
                </h5>
                <p className="text-xs text-gray-500 mt-3 leading-relaxed font-medium">
                  لقد وفرنا لك <strong>مساعد القياس الذكي</strong> في أعلى الشاشة وبجانب كل قطعة. بمجرد إدخال طولك ووزنك، سيقترح عليك المقاس الأفضل بناء على تقييم مصممينا وخبراء المظهر.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex gap-5 items-start">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-xl shrink-0">🔍</div>
              <div className="text-right">
                <h5 className="font-black text-sm text-[#111111] flex items-center gap-1.5 justify-start font-cairo leading-tight">
                  هل الأقمشة والملابس معالجة ضد الانكماش؟
                </h5>
                <p className="text-xs text-gray-500 mt-3 leading-relaxed font-medium">
                  نعم، جميع ملابسنا القطنية والكتانية العضوية تخضع لمعالجة مسبقة للغسيل والشد لضمان حفاظها على ألوانها ومقاسها المثالي دون تشوه بعد غسالات المنازل.
                </p>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Modern High-End Floating Bento Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12 mt-8">
        <div className="bg-[#1A1A1A] text-white rounded-[40px] p-8 md:p-14 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 z-0 opacity-10">
            <span className="text-9xl font-black">نَمَط</span>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 pb-8 border-b border-white/10 text-right">
            <div>
              <h4 className="text-2xl font-black tracking-tighter text-white">أَنِـــيق</h4>
              <p className="text-xs text-white/60 leading-relaxed max-w-sm mt-3 font-medium">
                وجهتكم الأولى عبر الويب للأزياء العصرية والملابس المنتقاة بعناية لنضمن لك حضوراً يتسم بالثقة والراحة الدائمة بأسعار مدروسة ومحلاة بخدمات الشحن السريعة.
              </p>
            </div>

            <div>
              <h5 className="font-bold text-sm text-white mb-3">وسائل دفع آمنة</h5>
              <p className="text-xs text-white/50 mb-4 leading-relaxed font-medium">
                ندعم جميع منافذ التعامل المصرفي المريح والمشفر لحماية معلوماتكم الشخصية والائتمانية.
              </p>
              <div className="flex gap-1.5 justify-start flex-wrap">
                <span className="px-3 py-1 bg-white/10 text-[10px] font-black rounded-lg font-mono tracking-wider">MADA</span>
                <span className="px-3 py-1 bg-white/10 text-[10px] font-black rounded-lg font-mono tracking-wider">VISA</span>
                <span className="px-3 py-1 bg-white/10 text-[10px] font-black rounded-lg font-mono tracking-wider">APPLE PAY</span>
                <span className="px-3 py-1 bg-white/10 text-[10px] font-black rounded-lg font-mono tracking-wider">CASH_ON_DELIVERY</span>
              </div>
            </div>

            <div>
              <h5 className="font-bold text-sm text-white mb-3">تواصل معنا</h5>
              <ul className="space-y-2 text-xs text-white/60 font-mono">
                <li>البريد: support@aneeqstyle.sa</li>
                <li>الهاتف: +966 50 123 4567</li>
                <li>الرياض، حي المروج، المملكة العربية السعودية</li>
              </ul>
            </div>
          </div>

          <div className="relative z-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 font-medium">
            <p>© {new Date().getFullYear()} أنيق للأزياء المستدامة والملابس الجاهزة. جميع الحقوق محفوظة.</p>
            <div className="flex gap-4 mt-3 sm:mt-0">
              <a href="#terms" className="hover:text-white transition-colors">شروط الاستخدام</a>
              <a href="#privacy" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sliding Navigation Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyCoupon={handleApplyCoupon}
        appliedCoupon={appliedCoupon}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Wizard Overlay */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        appliedCoupon={appliedCoupon}
        shippingCost={shippingCost}
        subtotal={subtotal}
        discountValue={discountValue}
        total={total}
        onOrderSuccess={() => {
          setCart([]); // Reset cart on successful transaction completed
          setAppliedCoupon(null);
        }}
      />

      {/* Floating Global Size Advisor Modal widget */}
      <SmartSizeAdvisor
        isOpen={isSizeAdvisorOpen}
        onClose={() => setIsSizeAdvisorOpen(false)}
      />

      {/* QuickView Product Details Modal */}
      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, sz, clr, qty) => {
          handleAddToCart(p, sz, clr, qty);
        }}
      />

    </div>
  );
}
