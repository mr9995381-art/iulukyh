import React from 'react';
import { Product } from '../types';
import { Star, Eye, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  key?: React.Key;
}

export default function ProductCard({ product, onQuickView, onAddToCart }: ProductCardProps) {
  // Calculate discount percentage
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-white rounded-[28px] p-3 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
      id={`product-${product.id}`}
    >
      {/* Product Image Panel (Framed Bento style) */}
      <div 
        className="relative aspect-[4/5] bg-[#FAF9F6] rounded-[20px] overflow-hidden cursor-pointer" 
        onClick={() => onQuickView(product)}
      >
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-[20px]"
        />

        {/* Labels & Tags Overlay in Bento Style */}
        <div className="absolute top-3 right-3 flex flex-col gap-1 z-10 items-end">
          <span className="px-3 py-1 bg-black text-white text-[10px] font-black rounded-lg uppercase tracking-wider shadow-xs">
            {product.categoryLabel}
          </span>
          {discount && (
            <span className="px-3 py-1 bg-red-600 text-white text-[10px] font-black rounded-lg shadow-xs">
              خصم {discount}%-
            </span>
          )}
        </div>

        {/* Quality Highlight Tag */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="px-2.5 py-0.5 bg-[#FAF9F6]/90 backdrop-blur-xs text-slate-800 text-[9px] font-black rounded-md border border-gray-200/50">
            {product.fabric.includes('كتان') ? 'كتان فاخر' : product.fabric.includes('قطن') ? 'قطن طبيعي' : 'جودة متميزة'}
          </span>
        </div>

        {/* Quick Actions Hover Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-3.5 bg-white text-[#111111] rounded-2xl shadow-xl transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white cursor-pointer"
            title="عرض التفاصيل"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Product Information Panel */}
      <div className="pt-4 pb-2 px-1 flex flex-col flex-1 text-right">
        {/* Rating and Reviews */}
        <div className="flex items-center gap-1 mb-2 justify-start">
          <span className="text-[10px] text-gray-400 font-bold font-outfit">({product.reviewsCount} تقييم)</span>
          <span className="text-xs text-gray-800 font-black font-outfit mr-1">{product.rating}</span>
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
        </div>

        {/* Title */}
        <h3 
          onClick={() => onQuickView(product)}
          className="text-[15px] font-black text-[#111111] hover:text-amber-800 cursor-pointer line-clamp-1 transition-colors leading-tight font-cairo"
        >
          {product.title}
        </h3>

        {/* Fabric detail */}
        <p className="text-[11px] text-gray-400 mt-1 mb-3 font-semibold line-clamp-1">
          {product.fabric}
        </p>

        {/* Price & Action footer in Bento style */}
        <div className="mt-auto pt-3 border-t border-gray-100/60 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-md font-black text-[#111111] font-outfit">ر.س {product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-300 line-through font-bold font-outfit">ر.س {product.originalPrice}</span>
            )}
          </div>

          <button
            onClick={() => onQuickView(product)}
            className="py-2 px-3 bg-black hover:bg-gray-900 text-white text-xs font-black rounded-xl transition-all flex items-center gap-1 cursor-pointer shadow-xs"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            تصفح
          </button>
        </div>
      </div>
    </motion.div>
  );
}

