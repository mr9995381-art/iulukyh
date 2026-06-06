import React from 'react';
import { Search, ShoppingBag, Ruler, Sparkles } from 'lucide-react';
import { CategoryFilter } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  selectedCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenSizeAdvisor: () => void;
}

export default function Navbar({
  cartCount,
  onOpenCart,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenSizeAdvisor
}: NavbarProps) {
  
  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'الكل' },
    { id: 'men', label: 'الرجال' },
    { id: 'women', label: 'النساء' },
    { id: 'kids', label: 'الأطفال' },
    { id: 'accessories', label: 'الإكسسوارات' }
  ];

  return (
    <header className="sticky top-0 bg-[#FAF9F6]/90 backdrop-blur-md z-40 border-b border-gray-100/30">
      
      {/* Upper Ribbon: General marketing */}
      <div className="bg-black text-[#FAF9F6] py-2 px-4 text-center text-[11px] font-bold leading-relaxed tracking-wide flex items-center justify-center gap-1.5 border-b border-white/5">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>شحن سريع ومجاني للطلبات فوق ٢٥٠ ر.س! كود: <strong className="text-amber-300 font-mono font-black text-xs">ANEEQ15</strong></span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex items-center justify-between h-20 gap-4 mb-2">
          
          {/* Logo in the specific النمط style */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col text-right cursor-pointer select-none">
              <h1 className="text-3xl md:text-4xl font-black text-[#111111] tracking-tighter font-cairo">
                أَنِـــيق
              </h1>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider -mt-1 block">نمط مستدام</p>
            </div>
          </div>

          {/* Center Section: Search Bar styled like a minimalist bento slot */}
          <div className="hidden md:flex flex-1 max-w-sm relative">
            <input
              type="text"
              placeholder="ابحث عن قطعة أثيرة..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-4 pr-11 py-3 bg-white text-gray-900 rounded-2xl border border-gray-200/60 focus:border-[#111111] focus:ring-1 focus:ring-[#111111] outline-none transition-all text-xs font-medium shadow-2xs"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-4 top-3.5" />
          </div>

          {/* Left Section: Advisor, Shopping Bag */}
          <div className="flex items-center gap-3">
            {/* Quick Size Advisor Helper */}
            <button
              onClick={onOpenSizeAdvisor}
              className="px-4 py-2.5 bg-white hover:bg-gray-50 border border-gray-200/50 text-[#111111] rounded-2xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-xs whitespace-nowrap"
              title="دليل المقاسات"
            >
              <Ruler className="w-4 h-4 text-amber-500" />
              <span className="hidden sm:inline">أحسب مقاسي!</span>
            </button>

            {/* Cart Button with specific Bento Spec styling */}
            <button
              onClick={onOpenCart}
              className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center shadow-lg transition-all hover:bg-gray-900 cursor-pointer relative font-bold text-sm"
              aria-label="سلة التسوق"
            >
              <ShoppingBag className="w-5 h-5 text-[#FAF9F6]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 w-6 h-6 bg-red-600 text-white text-xs font-black rounded-lg flex items-center justify-center border-2 border-black animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* Mobile Search block */}
        <div className="flex md:hidden pb-3">
          <div className="w-full relative">
            <input
              type="text"
              placeholder="ابحث عن قطعة أثيرة..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-4 pr-11 py-3 bg-white text-gray-900 rounded-2xl border border-gray-200/60 focus:border-[#111111] focus:ring-1 focus:ring-[#111111] outline-none transition-all text-xs font-medium [dir=rtl] text-right shadow-2xs"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-4 top-3.5" />
          </div>
        </div>

        {/* Categories Bar as a Bento Switch Row */}
        <div className="border-t border-gray-100 py-3 scrollbar-none overflow-x-auto flex justify-start gap-1.5 max-w-full">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all duration-200 whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-black text-[#FAF9F6] shadow-sm'
                  : 'bg-white text-gray-500 hover:text-black hover:bg-gray-100/50 border border-gray-200/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

      </div>
    </header>
  );
}

