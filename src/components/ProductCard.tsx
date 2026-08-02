import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../lib/translations';

interface ProductCardProps {
  key?: string;
  product: Product;
  onSelect: (product: Product) => void;
  currency: 'USD' | 'KSh' | 'EUR';
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  viewMode?: 'grid' | 'list';
}

export default function ProductCard({ 
  product, 
  onSelect,
  currency,
  isFavorite,
  onToggleFavorite,
  viewMode = 'grid'
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const currentImage = isHovered && product.images[1] ? product.images[1] : product.images[0];

  if (viewMode === 'list') {
    return (
      <motion.div
        id={`product-card-${product.id}`}
        className="group relative cursor-pointer border border-zinc-200 dark:border-neutral-900 bg-white dark:bg-[#090909]/60 p-4 flex flex-col sm:flex-row gap-6 hover:border-neutral-700 dark:hover:border-neutral-800 transition-colors"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onSelect(product)}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
      >
        {/* Visual Badge Indicators inside list row */}
        <div className="absolute left-6 top-6 z-10 flex flex-col gap-1.5 pointer-events-none">
          {product.isNew && (
            <span className="bg-white px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-widest text-black uppercase shadow-sm">
              NEW DROP
            </span>
          )}
          {product.isTrending && (
            <span className="bg-neutral-950 border border-neutral-800 px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-widest text-white uppercase shadow-sm flex items-center gap-1">
              <Sparkles className="h-2 w-2 text-amber-500" /> TRENDING
            </span>
          )}
        </div>

        {/* Left Image Area */}
        <div className="relative w-full sm:w-48 aspect-3/4 overflow-hidden bg-zinc-100 dark:bg-neutral-950 border border-zinc-200 dark:border-neutral-900 shrink-0">
          <img
            id={`product-image-${product.id}`}
            src={currentImage}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale-[15%] group-hover:grayscale-0"
          />
        </div>

        {/* Right Info Area */}
        <div className="flex-grow flex flex-col justify-between py-1 space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white tracking-wide">
                  {product.name}
                </h3>
              </div>
              <p className="font-mono text-base font-bold text-neutral-900 dark:text-white tracking-wide shrink-0">
                {formatCurrency(product.price, currency)}
              </p>
            </div>
            
            <p className="font-sans text-xs text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="bg-neutral-100 dark:bg-neutral-900 px-2 py-0.5 rounded-full font-mono text-[8px] text-neutral-500 uppercase">
                Inventory: {product.inventoryCount} left
              </span>
              <span className="bg-neutral-100 dark:bg-neutral-900 px-2 py-0.5 rounded-full font-mono text-[8px] text-neutral-500 uppercase">
                Gender: {product.gender}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-neutral-100 dark:border-neutral-900 pt-3">
            <span className="font-display text-[9px] tracking-[0.2em] uppercase font-bold text-neutral-400 group-hover:text-amber-500 transition-colors">
              Configure Specifications &rarr;
            </span>
            <button
              id={`fav-btn-list-${product.id}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation(); // Avoid opening modal
                onToggleFavorite(product.id);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:text-rose-500 dark:hover:text-rose-500 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-all border border-zinc-200 dark:border-neutral-800"
              title={isFavorite ? "Remove from saved items" : "Save to favorites"}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // Grid view (original styling)
  return (
    <motion.div
      id={`product-card-${product.id}`}
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(product)}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
    >
      {/* Visual Badge Indicators */}
      <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
        {product.isNew && (
          <span className="bg-white px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-widest text-black uppercase shadow-sm">
            NEW DROP
          </span>
        )}
        {product.isTrending && (
          <span className="bg-neutral-950 border border-neutral-800 px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-widest text-white uppercase shadow-sm flex items-center gap-1">
            <Sparkles className="h-2 w-2 text-amber-500" /> TRENDING
          </span>
        )}
        {product.inventoryCount <= 5 && (
          <span className="bg-red-950/95 border border-red-900/60 text-red-400 px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-widest uppercase">
            ONLY {product.inventoryCount} LEFT
          </span>
        )}
      </div>

      {/* Heart Toggle Button (Top Right) */}
      <button
        id={`fav-btn-${product.id}`}
        type="button"
        onClick={(e) => {
          e.stopPropagation(); // Avoid triggering details modal
          onToggleFavorite(product.id);
        }}
        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 border border-neutral-800/40 text-neutral-400 backdrop-blur-xs hover:bg-black/90 hover:text-rose-500 transition-colors shadow-lg"
        title={isFavorite ? "Remove from Favorites" : "Save to Favorites"}
      >
        <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
      </button>

      {/* Product Image Frame */}
      <div className="relative aspect-3/4 w-full overflow-hidden bg-zinc-100 dark:bg-neutral-950 border border-zinc-200 dark:border-neutral-900">
        <img
          id={`product-image-${product.id}`}
          src={currentImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale-[15%] group-hover:grayscale-0"
        />
        
        {/* Hover overlay with CTA */}
        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
          <div className="w-full flex items-center justify-between border-t border-white/20 pt-3 text-white">
            <span className="font-display text-[10px] tracking-[0.2em] uppercase font-medium">
              View Specifications
            </span>
            <ArrowRight className="h-3.5 w-3.5 transform transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 flex justify-between gap-2">
        <div className="space-y-1">
          <h3 id={`product-name-${product.id}`} className="font-display text-sm font-semibold text-neutral-900 dark:text-white tracking-wide group-hover:opacity-80 transition-colors">
            {product.name}
          </h3>
        </div>
        <p id={`product-price-${product.id}`} className="font-mono text-sm font-semibold text-neutral-900 dark:text-white tracking-wide shrink-0">
          {formatCurrency(product.price, currency)}
        </p>
      </div>
    </motion.div>
  );
}
