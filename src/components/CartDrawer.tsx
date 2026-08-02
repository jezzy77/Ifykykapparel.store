import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Tag, ArrowRight, ShoppingBag, Plus, Minus } from 'lucide-react';
import { CartItem } from '../types';
import { formatCurrency, TRANSLATIONS } from '../lib/translations';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (productId: string, size: string, change: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onCheckout: (discountAmount: number, promoApplied: string) => void;
  currency: 'USD' | 'KSh' | 'EUR';
  language: 'en' | 'sw' | 'pt';
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  currency,
  language,
}: CartDrawerProps) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [discountPct, setDiscountPct] = useState(0);
  const [flatDiscount, setFlatDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  // Flat rate shipping of KSh 500 (approx. 500/130 USD) for all of Kenya
  const shippingCost = subtotal === 0 ? 0 : (500 / 130);

  // Compute promo discounts
  let discountAmount = 0;
  if (discountPct > 0) {
    discountAmount = subtotal * (discountPct / 100);
  } else if (flatDiscount > 0) {
    discountAmount = Math.min(flatDiscount, subtotal);
  }

  const finalTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyPromo = () => {
    setPromoError('');
    const code = promoCode.trim().toUpperCase();

    if (code === 'IYKYK20') {
      setDiscountPct(20);
      setFlatDiscount(0);
      setAppliedPromo('IYKYK20 (20% Off)');
      setPromoCode('');
    } else if (code === 'STREETWEAR') {
      setFlatDiscount(15);
      setDiscountPct(0);
      setAppliedPromo('STREETWEAR ($15 Off)');
      setPromoCode('');
    } else if (code === '') {
      setPromoError('Please enter a code');
    } else {
      setPromoError('Code invalid or expired');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo('');
    setDiscountPct(0);
    setFlatDiscount(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            id="cart-backdrop"
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer container */}
          <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <motion.div
              id="cart-drawer-panel"
              className="w-screen max-w-md bg-[#080808] border-l border-neutral-900 text-white shadow-2xl flex flex-col h-full"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-neutral-900 px-4 py-5 sm:px-6">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4 text-neutral-400" />
                  <h2 className="font-display text-xs tracking-widest uppercase font-bold text-white">
                    Shopping Bag
                  </h2>
                  <span className="font-mono text-[10px] text-neutral-500">
                    ({cart.reduce((sum, item) => sum + item.quantity, 0)})
                  </span>
                </div>
                <button
                  id="close-cart-btn"
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center border border-neutral-900 bg-neutral-950 text-neutral-400 transition-colors hover:bg-neutral-900 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>


              {/* Content items */}
              <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <div className="h-16 w-16 rounded-full border border-neutral-900 bg-neutral-950/40 flex items-center justify-center text-neutral-600">
                      <ShoppingBag className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-sm uppercase tracking-widest text-white font-medium">Your bag is empty</p>
                      <p className="font-sans text-xs text-neutral-500">Secure some pieces to express the unspoken.</p>
                    </div>
                    <button
                      id="cart-continue-shopping"
                      onClick={onClose}
                      className="border border-neutral-800 bg-neutral-950 px-5 py-2.5 font-display text-[10px] tracking-widest uppercase text-white hover:bg-neutral-900"
                    >
                      Browse Collection
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-neutral-900">
                    {cart.map((item, idx) => (
                      <div key={`${item.product.id}-${item.selectedSize}`} className="flex py-4 first:pt-0 last:pb-0 gap-4">
                        <div className="h-20 w-16 flex-shrink-0 overflow-hidden border border-neutral-900 bg-neutral-950">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex justify-between text-xs font-semibold text-white">
                              <h3 className="font-display font-medium leading-snug pr-2">{item.product.name}</h3>
                              <p className="font-mono">{formatCurrency(item.product.price * item.quantity, currency)}</p>
                            </div>
                            <p className="mt-1 font-mono text-[9px] text-neutral-500 uppercase tracking-widest">
                              Size: {item.selectedSize}
                            </p>
                          </div>

                          <div className="flex items-center justify-between text-[11px] mt-2">
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-neutral-900 bg-neutral-950">
                              <button
                                id={`qty-minus-${idx}`}
                                onClick={() => onUpdateQty(item.product.id, item.selectedSize, -1)}
                                className="p-1 px-2.5 text-neutral-500 hover:text-white transition-colors"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2 font-mono text-xs font-medium text-neutral-300">{item.quantity}</span>
                              <button
                                id={`qty-plus-${idx}`}
                                onClick={() => onUpdateQty(item.product.id, item.selectedSize, 1)}
                                className="p-1 px-2.5 text-neutral-500 hover:text-white transition-colors"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            {/* Delete button */}
                            <button
                              id={`cart-delete-${idx}`}
                              onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                              className="text-neutral-500 hover:text-red-400 transition-colors flex items-center gap-1 font-mono text-[10px]"
                            >
                              <Trash2 className="h-3 w-3" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Calculations */}
              {cart.length > 0 && (
                <div className="border-t border-neutral-900 bg-neutral-950/80 px-4 py-6 sm:px-6 space-y-4">
                  {/* Promo Input */}
                  <div className="space-y-2">
                    {appliedPromo ? (
                      <div className="flex items-center justify-between bg-[#0f1710] border border-emerald-950/50 px-3 py-2 text-xs font-mono text-emerald-400">
                        <div className="flex items-center gap-1.5">
                          <Tag className="h-3 w-3 text-emerald-500" />
                          <span>Promo Applied: {appliedPromo}</span>
                        </div>
                        <button
                          id="remove-promo-btn"
                          onClick={handleRemovePromo}
                          className="text-[10px] text-emerald-500 underline uppercase tracking-wider hover:text-emerald-300"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <input
                            id="promo-input"
                            type="text"
                            placeholder="PROMO CODE (e.g. IYKYK20)"
                            value={promoCode}
                            onChange={(e) => {
                              setPromoCode(e.target.value);
                              setPromoError('');
                            }}
                            className="w-full bg-neutral-950 border border-neutral-900 rounded-none px-3.5 py-1.5 pl-8 text-xs font-mono text-white placeholder-neutral-600 focus:outline-none"
                          />
                          <Tag className="absolute left-3 top-2.5 h-3.5 w-3.5 text-neutral-600" />
                        </div>
                        <button
                          id="apply-promo-btn"
                          onClick={handleApplyPromo}
                          className="bg-white px-4 text-black font-display font-bold text-[10px] tracking-widest uppercase hover:bg-neutral-200 transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                    )}
                    {promoError && (
                      <p id="promo-error-msg" className="font-mono text-[9px] text-red-500 tracking-wide font-medium">
                        {promoError}
                      </p>
                    )}
                    {!appliedPromo && !promoError && (
                      <p className="font-mono text-[8px] text-neutral-600 uppercase">
                        Tip: Try code <span className="text-neutral-400 font-bold font-mono">IYKYK20</span> for 20% off
                      </p>
                    )}
                  </div>

                  {/* Calculations breakdown */}
                  <div className="space-y-2 font-mono text-xs text-neutral-400">
                    <div className="flex justify-between">
                      <span>{t.subtotal}</span>
                      <span className="text-white">{formatCurrency(subtotal, currency)}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>{t.discount}</span>
                        <span>-{formatCurrency(discountAmount, currency)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>{t.shipping}</span>
                      <span className="text-white">
                        {formatCurrency(shippingCost, currency)}
                      </span>
                    </div>

                    <div className="flex justify-between border-t border-neutral-900 pt-3 text-sm font-semibold text-white">
                      <span className="font-display uppercase tracking-widest">{t.total_valuation}</span>
                      <span className="text-white font-mono">{formatCurrency(finalTotal, currency)}</span>
                    </div>
                  </div>

                  {/* Submit checkout buttons */}
                  <button
                    id="begin-checkout-btn"
                    onClick={() => onCheckout(discountAmount, appliedPromo)}
                    className="w-full h-12 bg-white text-black font-display text-[11px] tracking-[0.2em] uppercase font-bold flex items-center justify-center gap-2 hover:bg-neutral-200 transition-all"
                  >
                    {t.checkout_secure}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
