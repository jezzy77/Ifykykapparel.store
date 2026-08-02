import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Check, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../lib/translations';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
  currency: 'USD' | 'KSh' | 'EUR';
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  currency,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isAdding, setIsAdding] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setErrorMsg('Please select a size first');
      return;
    }
    setErrorMsg('');
    setIsAdding(true);

    setTimeout(() => {
      onAddToCart(product, selectedSize);
      setIsAdding(false);
      setAddSuccess(true);
      setTimeout(() => {
        setAddSuccess(false);
      }, 1800);
    }, 600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 sm:p-6 backdrop-blur-sm">
        {/* Backdrop overlay */}
        <motion.div
          id="detail-modal-backdrop"
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal container */}
        <motion.div
          id={`product-detail-modal-${product.id}`}
          className="relative w-full max-w-4xl bg-[#090909] border border-neutral-900 text-white shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {/* Close button */}
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-neutral-900 bg-neutral-950 text-neutral-400 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Left: Product Images */}
            <div className="p-6 md:p-8 space-y-4 bg-neutral-950/40">
              <div className="relative aspect-3/4 w-full overflow-hidden bg-neutral-950 border border-neutral-900 flex items-center justify-center">
                <img
                  id="modal-active-image"
                  src={product.images[activeImageIndex]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    id={`thumb-btn-${idx}`}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-square w-16 overflow-hidden border bg-neutral-950 transition-colors ${
                      activeImageIndex === idx ? 'border-white' : 'border-neutral-900 hover:border-neutral-700'
                    }`}
                  >
                    <img src={img} alt={`thumbnail-${idx}`} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product details */}
            <div className="p-6 md:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
              <div>
                <div className="mb-2 flex items-center justify-between border-b border-neutral-900 pb-3">
                  <span className="font-mono text-[9px] tracking-[0.25em] text-neutral-500 uppercase">
                    {product.category === 'tops' ? 'Premium Tops' : product.category === 'bottoms' ? 'Premium Bottoms' : product.category === 'outerwear' ? 'Premium Outerwear' : 'Premium Accessories'} &bull; Limited Drop
                  </span>
                  <span className="font-mono text-[10px] text-amber-500">
                    &starf; {product.rating} &bull; {product.reviewsCount} verified reviews
                  </span>
                </div>

                <h2 id="modal-product-title" className="font-display text-xl font-bold tracking-wide text-white mb-2">
                  {product.name}
                </h2>
                
                <p id="modal-product-price" className="font-mono text-base font-semibold text-neutral-200 mb-5">
                  {formatCurrency(product.price, currency)}
                </p>

                {/* Description */}
                <p className="text-xs text-neutral-400 font-sans leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Material & Specs */}
                <div className="mb-6 space-y-2 border-y border-neutral-900 py-4 font-sans text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Textile Architecture:</span>
                    <span className="font-medium text-neutral-300">{product.material}</span>
                  </div>
                  <div className="flex flex-col gap-1 pt-1.5">
                    <span className="text-neutral-500 mb-1">Details:</span>
                    <ul className="list-disc pl-4 space-y-1 text-neutral-400">
                      {product.details.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sizing selection */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-display text-[10px] tracking-widest uppercase font-semibold text-neutral-400">
                      Select Size
                    </label>
                    <span className="font-mono text-[9px] text-neutral-600">Standard Over-fit</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        id={`size-btn-${size}`}
                        onClick={() => {
                          setSelectedSize(size);
                          setErrorMsg('');
                        }}
                        className={`min-w-12 h-10 border text-xs font-mono transition-colors flex items-center justify-center ${
                          selectedSize === size
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-neutral-950 text-white border-neutral-800 hover:border-neutral-600'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {errorMsg && (
                    <p id="size-error-msg" className="mt-2 font-mono text-[10px] text-red-500 font-semibold animate-pulse">
                      {errorMsg}
                    </p>
                  )}
                </div>

                {/* IYKYK features */}
                <div className="mb-6 p-4 bg-neutral-950 border border-neutral-900 font-sans text-xs space-y-2">
                  <p className="font-mono text-[9px] tracking-wider text-neutral-500 uppercase font-semibold">
                    IYKYK Exclusive Features:
                  </p>
                  <ul className="space-y-1 text-neutral-400">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-neutral-600 font-mono mt-0.5">&raquo;</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Add to Cart CTA */}
              <div className="space-y-4">
                <button
                  id="add-to-cart-submit"
                  onClick={handleAddToCart}
                  disabled={isAdding || addSuccess || product.inventoryCount === 0}
                  className={`w-full h-12 font-display text-[11px] tracking-[0.2em] uppercase font-bold flex items-center justify-center gap-2 transition-all ${
                    product.inventoryCount === 0
                      ? 'bg-neutral-900 text-neutral-600 border border-neutral-850 cursor-not-allowed'
                      : addSuccess
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-black hover:bg-neutral-200'
                  }`}
                >
                  {product.inventoryCount === 0 ? (
                    'OUT OF STOCK'
                  ) : isAdding ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                  ) : addSuccess ? (
                    <>
                      <Check className="h-4 w-4" />
                      ADDED TO BAG
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to Bag
                    </>
                  )}
                </button>

                {/* Shipping info lines */}
                <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-neutral-900 text-[10px] font-mono text-neutral-500">
                  <div className="flex flex-col items-center gap-1">
                    <Truck className="h-3.5 w-3.5 text-neutral-600" />
                    <span>KSh 500 Shipping</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <RefreshCw className="h-3.5 w-3.5 text-neutral-600" />
                    <span>Hassle Returns</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-neutral-600" />
                    <span>Verified Authenticity</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
