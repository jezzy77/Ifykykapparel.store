import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, ShieldCheck, Mail, MapPin, Coins, Landmark, Copy, Check } from 'lucide-react';
import { CartItem, Order } from '../types';
import { formatCurrency, TRANSLATIONS } from '../lib/translations';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  discountAmount: number;
  promoApplied: string;
  onOrderSuccess: (order: Order) => void;
  currency: 'USD' | 'KSh' | 'EUR';
  language: 'en' | 'sw' | 'pt';
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  discountAmount,
  promoApplied,
  onOrderSuccess,
  currency,
  language,
}: CheckoutModalProps) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('United States');
  const [postalCode, setPostalCode] = useState('');
  
  // Payment methods: cash or crypto
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'crypto'>('cash');
  const [cryptoCurrency, setCryptoCurrency] = useState<'ETH' | 'BTC' | 'SOL'>('ETH');
  const [txHash, setTxHash] = useState('');
  const [copied, setCopied] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order & { paymentMethod?: string; txHash?: string }>({} as any);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCost = cart.length === 0 ? 0 : (500 / 130);
  const total = Math.max(0, subtotal - discountAmount + shippingCost);

  const walletAddresses = {
    ETH: '0x71C241434313Bafb9ffEAC7ef78E5685aF8712a3',
    BTC: 'bc1qxy2kg3f4gmj5qvef688s78v4f5u93g2p64g68c',
    SOL: '9xQyy95x89gPpyfV23UvL8gKpyV68gKpyV68gKpyV68',
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddresses[cryptoCurrency]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !address || !city || !postalCode) return;
    if (paymentMethod === 'crypto' && !txHash) return;

    setIsSubmitting(true);

    // Simulate escrow / transaction log
    setTimeout(() => {
      const orderId = `IY-${Math.floor(100000 + Math.random() * 900000)}`;
      const newOrder: Order & { paymentMethod?: string; txHash?: string } = {
        id: orderId,
        items: cart.map((item) => ({
          productId: item.product.id,
          productName: item.product.name,
          size: item.selectedSize,
          quantity: item.quantity,
          price: item.product.price,
        })),
        total,
        customerName: name,
        email,
        address,
        city,
        country,
        postalCode,
        status: 'pending',
        createdAt: new Date().toISOString(),
        paymentMethod,
        txHash: paymentMethod === 'crypto' ? txHash : undefined,
      };

      // Save order to history
      const savedOrders = JSON.parse(localStorage.getItem('ifykyk_orders') || '[]');
      savedOrders.unshift(newOrder);
      localStorage.setItem('ifykyk_orders', JSON.stringify(savedOrders));

      setCreatedOrder(newOrder);
      setIsSubmitting(false);
      setIsCompleted(true);
      onOrderSuccess(newOrder);
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/90 p-4 sm:p-6 backdrop-blur-md">
        <motion.div
          id="checkout-backdrop"
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={isSubmitting ? undefined : onClose}
        />

        <motion.div
          id="checkout-panel"
          className="relative w-full max-w-2xl bg-[#090909] border border-neutral-900 text-white shadow-2xl p-6 sm:p-8"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
        >
          {/* Close button */}
          {!isSubmitting && (
            <button
              id="close-checkout-btn"
              onClick={onClose}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center border border-neutral-900 bg-neutral-950 text-neutral-400 transition-colors hover:bg-neutral-900 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {!isCompleted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-base font-bold tracking-widest uppercase">
                  Secure Checkout
                </h2>
                <p className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest">
                  Secure Socket Layer (SSL) 256-Bit Encrypted Gateway
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Shipping Form */}
                <div className="space-y-4">
                  <h3 className="font-display text-[10px] tracking-widest uppercase text-neutral-400 font-semibold border-b border-neutral-900 pb-2 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" /> Shipping Destination
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] text-neutral-500 uppercase">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alexis Thorne"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 rounded-none px-3.5 py-1.5 text-xs font-mono text-white placeholder-neutral-700 focus:outline-none focus:border-neutral-700"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-mono text-[9px] text-neutral-500 uppercase">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. alexis@studio.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 rounded-none px-3.5 py-1.5 text-xs font-mono text-white placeholder-neutral-700 focus:outline-none focus:border-neutral-700"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-mono text-[9px] text-neutral-500 uppercase">Address Line 1</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 142 Mercer Street, Apt 4B"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 rounded-none px-3.5 py-1.5 text-xs font-mono text-white placeholder-neutral-700 focus:outline-none focus:border-neutral-700"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="font-mono text-[9px] text-neutral-500 uppercase">City / County</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Nairobi or New York"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-900 rounded-none px-3.5 py-1.5 text-xs font-mono text-white placeholder-neutral-700 focus:outline-none focus:border-neutral-700"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-mono text-[9px] text-neutral-500 uppercase">Postal Code</label>
                        <input
                          type="text"
                          required
                          placeholder="10012"
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-900 rounded-none px-3.5 py-1.5 text-xs font-mono text-white placeholder-neutral-700 focus:outline-none focus:border-neutral-700"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Billing / Cash and Crypto System */}
                <div className="space-y-4">
                  <h3 className="font-display text-[10px] tracking-widest uppercase text-neutral-400 font-semibold border-b border-neutral-900 pb-2 flex items-center gap-1.5">
                    <Coins className="h-3.5 w-3.5" /> Secure Payment System
                  </h3>

                  {/* Payment Method Switcher */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      id="pay-cash-btn"
                      type="button"
                      onClick={() => setPaymentMethod('cash')}
                      className={`h-10 font-mono text-[10px] tracking-widest border flex items-center justify-center gap-1.5 transition-colors ${
                        paymentMethod === 'cash'
                          ? 'bg-white text-black border-white font-bold'
                          : 'bg-neutral-950 text-neutral-400 border-neutral-900 hover:border-neutral-800 hover:text-white'
                      }`}
                    >
                      <Landmark className="h-3.5 w-3.5" />
                      CASH (COD)
                    </button>
                    <button
                      id="pay-crypto-btn"
                      type="button"
                      onClick={() => {
                        setPaymentMethod('crypto');
                        setCryptoCurrency('SOL');
                      }}
                      className={`h-10 font-mono text-[10px] tracking-widest border flex items-center justify-center gap-1.5 transition-colors ${
                        paymentMethod === 'crypto'
                          ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white border-transparent font-bold'
                          : 'bg-neutral-950 text-neutral-400 border-neutral-900 hover:border-neutral-800 hover:text-white'
                      }`}
                    >
                      <Coins className="h-3.5 w-3.5 text-cyan-400" />
                      SOLANA PAY
                    </button>
                  </div>

                  {paymentMethod === 'cash' ? (
                    <div className="bg-neutral-950 border border-neutral-900 p-4 space-y-2.5 font-mono text-[11px] text-neutral-400 leading-relaxed">
                      <p className="text-white font-semibold flex items-center gap-1.5 text-[10px] uppercase tracking-widest">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Cash on Delivery Approved
                      </p>
                      <p>
                        No cards or up-front payments required. Pay physically in Cash at your doorstep upon courier arrival. 
                      </p>
                      <p className="text-[9px] text-neutral-500 uppercase">
                        Requires valid courier physical address registration.
                      </p>
                    </div>
                  ) : (
                    <div className="bg-neutral-950 border border-neutral-900 p-4 space-y-3 font-mono text-[10px] relative">
                      
                      {/* SOLANA PAY BACK BUTTON */}
                      <div className="flex justify-between items-center border-b border-neutral-900 pb-2">
                        <span className="text-[9px] font-bold tracking-widest text-neutral-500 uppercase flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-pulse" />
                          SOLANA NETWORK GATEWAY
                        </span>
                        <button
                          id="solana-pay-back-btn"
                          type="button"
                          onClick={() => setPaymentMethod('cash')}
                          className="px-2 py-0.5 border border-neutral-800 hover:border-neutral-700 bg-neutral-950 text-[8px] font-bold text-neutral-400 hover:text-white transition-all uppercase tracking-widest"
                        >
                          &larr; Back
                        </button>
                      </div>

                      {/* Select coin - Hidden or Lock to SOL */}
                      <div className="flex justify-between items-center pb-1">
                        <span className="text-neutral-500 uppercase text-[9px]">Protocol Standard</span>
                        <span className="text-cyan-400 uppercase text-[9px] font-bold tracking-widest">SOLANA PAY V2</span>
                      </div>

                      {/* Price in SOL */}
                      <div className="flex justify-between items-center bg-neutral-900/40 p-2.5 border border-neutral-900">
                        <span className="text-[9px] text-neutral-400 uppercase">Solana Settlement Price</span>
                        <span className="text-xs font-bold text-white tracking-widest">
                          {((total) / 140).toFixed(4)} SOL
                        </span>
                      </div>

                      {/* Display wallet to transfer to */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] text-neutral-500 uppercase">
                          <span>Destination Vault Address</span>
                          <span>Unbranded Vault (SOL)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            readOnly
                            value={walletAddresses['SOL']}
                            className="w-full bg-neutral-900 border border-neutral-850 px-2 py-1 text-[9px] text-neutral-300 select-all truncate"
                          />
                          <button
                            id="copy-checkout-addr-btn"
                            type="button"
                            onClick={handleCopy}
                            className="p-1 border border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white transition-colors"
                          >
                            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          </button>
                        </div>
                      </div>

                      {/* Monospace QR illustration styled like Solana purple-to-teal */}
                      <div className="flex justify-center py-2">
                        <div className="relative p-1 bg-black border border-neutral-800">
                          <div className="grid grid-cols-8 gap-0.5 h-14 w-14 opacity-90">
                            {Array.from({ length: 64 }).map((_, i) => (
                              <div
                                key={i}
                                className={`h-full w-full ${((i * 7) % 5 === 0) || (i < 8 && i % 2 === 0) || (i > 56 && i % 3 === 0) ? 'bg-gradient-to-br from-purple-500 to-cyan-400' : 'bg-transparent'}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Input transaction hash */}
                      <div className="space-y-1">
                        <label className="text-neutral-500 uppercase text-[9px]">Transaction Signature Hash / TXID</label>
                        <input
                          type="text"
                          required
                          placeholder="Paste Solana signature verification receipt"
                          value={txHash}
                          onChange={(e) => setTxHash(e.target.value)}
                          className="w-full bg-neutral-900 border border-neutral-850 px-3 py-1.5 text-xs text-white placeholder-neutral-700 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Order breakdown */}
                  <div className="space-y-1.5 border-t border-neutral-900 pt-3 text-xs font-mono text-neutral-400">
                    <div className="flex justify-between">
                      <span>Items Subtotal</span>
                      <span className="text-white">{formatCurrency(subtotal, currency)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Applied Discount ({promoApplied.split(' ')[0]})</span>
                        <span>-{formatCurrency(discountAmount, currency)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Express Shipping</span>
                      <span className="text-white">
                        {formatCurrency(shippingCost, currency)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold text-white border-t border-neutral-900 pt-2">
                      <span className="font-display tracking-widest uppercase">Amount Due</span>
                      <span>{formatCurrency(total, currency)}</span>
                    </div>
                  </div>

                  <button
                    id="submit-payment-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-11 bg-white text-black font-display text-[10px] tracking-[0.2em] uppercase font-bold flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                        Locking Ledger Sequence...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4" />
                        Complete Order ({formatCurrency(total, currency)})
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="text-center py-8 space-y-6 animate-scale-in">
              <div className="flex justify-center">
                <CheckCircle className="h-16 w-16 text-emerald-500 animate-pulse" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-lg font-bold tracking-widest uppercase">
                  Receipt Authenticated
                </h2>
                <p className="font-mono text-xs text-neutral-400">
                  Order <span className="text-white font-bold">{createdOrder?.id}</span> is logged in the digital ledger.
                </p>
                <p className="font-sans text-xs text-neutral-500 max-w-sm mx-auto">
                  A verification confirmation has been forwarded to <span className="text-neutral-300 font-mono">{createdOrder?.email}</span>. Your custom drops will package soon.
                </p>
              </div>

              <div className="max-w-xs mx-auto border border-neutral-900 bg-neutral-950 p-4 font-mono text-[10px] space-y-1 text-left">
                <p className="text-neutral-500 uppercase tracking-widest text-[8px] font-bold border-b border-neutral-900 pb-1 mb-2">Transaction Detail</p>
                <div className="flex justify-between">
                  <span>Merchant:</span>
                  <span className="text-white">IFYKYK Apparel Co.</span>
                </div>
                <div className="flex justify-between">
                  <span>Escrow Total:</span>
                  <span className="text-white">{formatCurrency(createdOrder?.total || 0, currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Mode:</span>
                  <span className="text-white uppercase font-bold text-emerald-400">{createdOrder?.paymentMethod}</span>
                </div>
                {createdOrder?.txHash && (
                  <div className="flex justify-between">
                    <span>TXID:</span>
                    <span className="text-white font-mono truncate max-w-[120px]" title={createdOrder?.txHash}>{createdOrder?.txHash}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Ship To:</span>
                  <span className="text-white truncate max-w-[150px]">{createdOrder?.address}</span>
                </div>
              </div>

              <button
                id="checkout-complete-close-btn"
                onClick={onClose}
                className="border border-neutral-800 bg-neutral-950 px-6 py-2.5 font-display text-[10px] tracking-widest uppercase text-white hover:bg-neutral-900"
              >
                Return to Shop
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
