import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Heart, Shield, Award, Sparkles } from 'lucide-react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  walletAddress: string | null;
  walletBalance: string | null;
}

export default function DonationModal({
  isOpen,
  onClose,
  walletAddress,
  walletBalance,
}: DonationModalProps) {
  const [copied, setCopied] = useState(false);
  const [currency, setCurrency] = useState<'ETH' | 'BTC' | 'SOL'>('ETH');
  const [amount, setAmount] = useState('0.05');
  const [txHash, setTxHash] = useState('');
  const [donating, setDonating] = useState(false);
  const [success, setSuccess] = useState(false);

  const walletAddresses = {
    ETH: '0x71C241434313Bafb9ffEAC7ef78E5685aF8712a3',
    BTC: 'bc1qxy2kg3f4gmj5qvef688s78v4f5u93g2p64g68c',
    SOL: '9xQyy95x89gPpyfV23UvL8gKpyV68gKpyV68gKpyV68',
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddresses[currency]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDonate = async () => {
    setDonating(true);
    // Simulated blockchain authorization delay
    setTimeout(() => {
      setDonating(false);
      setSuccess(true);
      // Log donation in localStorage
      const donations = JSON.parse(localStorage.getItem('ifykyk_donations') || '[]');
      donations.unshift({
        currency,
        amount,
        txHash: txHash || `0x${Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('')}`,
        date: new Date().toISOString()
      });
      localStorage.setItem('ifykyk_donations', JSON.stringify(donations));
    }, 1800);
  };

  // Previous mock donation entries for realism
  const staticDonations = [
    { currency: 'ETH', amount: '0.25', txHash: '0x8a2c...b12f', date: 'Just now' },
    { currency: 'BTC', amount: '0.015', txHash: 'bc1q...9v8c', date: '2 hours ago' },
    { currency: 'SOL', amount: '2.5', txHash: '5f9x...a8d1', date: '1 day ago' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/95 p-4 sm:p-6 backdrop-blur-md">
          {/* Backdrop */}
          <motion.div
            id="donation-backdrop"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Dialog Container */}
          <motion.div
            id="donation-panel"
            className="relative w-full max-w-md bg-[#090909] border border-neutral-900 text-white shadow-2xl p-6 sm:p-8"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3 }}
          >
            {/* Close */}
            <button
              id="close-donation-btn"
              onClick={onClose}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center border border-neutral-900 bg-neutral-950 text-neutral-400 transition-colors hover:bg-neutral-900 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {!success ? (
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-pink-500">
                    <Heart className="h-4 w-4 fill-pink-500" />
                    <span className="font-mono text-[9px] uppercase tracking-widest font-bold">Patronage Portal</span>
                  </div>
                  <h2 className="font-display text-base font-bold tracking-widest uppercase">
                    Crypto Donation Gateway
                  </h2>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                    IFYKYK operates on high-end custom apparel runs without commercial advertising. Support the textile research via direct cryptocurrency grants.
                  </p>
                </div>

                {/* Currency Switcher */}
                <div className="grid grid-cols-3 gap-1">
                  {(['ETH', 'BTC', 'SOL'] as const).map((curr) => (
                    <button
                      key={curr}
                      id={`don-curr-${curr}`}
                      type="button"
                      onClick={() => {
                        setCurrency(curr);
                        if (curr === 'ETH') setAmount('0.05');
                        else if (curr === 'BTC') setAmount('0.002');
                        else setAmount('0.5');
                      }}
                      className={`h-9 font-mono text-[10px] tracking-widest border transition-colors ${
                        currency === curr
                          ? 'bg-white text-black border-white font-bold'
                          : 'bg-neutral-950 text-neutral-400 border-neutral-900 hover:border-neutral-800 hover:text-white'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>

                {/* Address Box */}
                <div className="bg-neutral-950 border border-neutral-900 p-4 space-y-3 font-mono">
                  <div className="flex justify-between items-center text-[9px] text-neutral-500 uppercase">
                    <span>Donation Address</span>
                    <span className="text-emerald-500 font-bold">Secure Gateway</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={walletAddresses[currency]}
                      className="w-full bg-neutral-900 border border-neutral-850 rounded-none px-3 py-1.5 text-[10px] text-neutral-300 focus:outline-none select-all truncate"
                    />
                    <button
                      id="copy-donation-addr-btn"
                      type="button"
                      onClick={handleCopy}
                      className="h-8 w-8 flex items-center justify-center border border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  {/* Mono QR code block */}
                  <div className="pt-2 flex justify-center">
                    <div className="border border-neutral-900 bg-black p-3 rounded">
                      <div className="grid grid-cols-12 gap-0.5 h-24 w-24 opacity-80">
                        {Array.from({ length: 144 }).map((_, i) => {
                          const isFilled = (i % 3 === 0 && i % 4 !== 0) || (i % 7 === 1) || (i < 24 && i % 2 === 0) || (i > 120 && i % 3 === 0);
                          return (
                            <div
                              key={i}
                              className={`h-full w-full ${isFilled ? 'bg-white' : 'bg-transparent'}`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Optional payment setup */}
                <div className="space-y-3 font-mono text-[10px]">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] text-neutral-500 uppercase">Donation Amount ({currency})</label>
                      <input
                        type="number"
                        step="0.001"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 px-3 py-1.5 text-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-neutral-500 uppercase">Transaction ID (TXID)</label>
                      <input
                        type="text"
                        placeholder="0x... or enter hash"
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 px-3 py-1.5 text-white placeholder-neutral-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  {walletAddress ? (
                    <div className="border border-neutral-900 bg-neutral-950 p-2.5 flex justify-between items-center text-[9px] text-neutral-400">
                      <span className="flex items-center gap-1"><Sparkles className="h-3.5 w-3.5 text-violet-400" /> Linked Wallet Connected</span>
                      <span className="text-white font-bold">{walletBalance} ETH</span>
                    </div>
                  ) : null}

                  <button
                    id="submit-donation-btn"
                    onClick={handleDonate}
                    disabled={donating || !amount}
                    className="w-full h-11 bg-white text-black font-display text-[10px] tracking-[0.2em] uppercase font-bold flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors disabled:opacity-50"
                  >
                    {donating ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                        Verifying Transaction...
                      </>
                    ) : (
                      <>
                        <Shield className="h-4 w-4" />
                        Authorize {amount} {currency} Donation
                      </>
                    )}
                  </button>
                </div>

                {/* Patronage Ledger */}
                <div className="border-t border-neutral-900 pt-4 space-y-2">
                  <h4 className="font-display text-[9px] tracking-widest uppercase text-neutral-500 font-semibold flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5" /> Recent Patron Contributions
                  </h4>
                  <div className="space-y-1.5 font-mono text-[9px] text-neutral-500">
                    {staticDonations.map((don, idx) => (
                      <div key={idx} className="flex justify-between items-center border-b border-neutral-950 pb-1">
                        <span className="text-neutral-400">{don.amount} {don.currency}</span>
                        <span className="text-neutral-600 font-mono text-[8px]">{don.txHash}</span>
                        <span>{don.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 space-y-6 animate-scale-in">
                <div className="flex justify-center">
                  <Heart className="h-16 w-16 text-pink-500 animate-pulse fill-pink-500/10" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-lg font-bold tracking-widest uppercase">
                    Contribution Logged
                  </h2>
                  <p className="font-mono text-xs text-neutral-400">
                    Thank you, Patron. Your transfer of <span className="text-white font-bold">{amount} {currency}</span> has synced with the ledger.
                  </p>
                  <p className="font-sans text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed">
                    Your patronage directly powers premium garment experiments and independent raw material sequencing without branding markup.
                  </p>
                </div>

                <div className="max-w-xs mx-auto border border-neutral-900 bg-neutral-950 p-4 font-mono text-[10px] space-y-1 text-left">
                  <p className="text-neutral-500 uppercase tracking-widest text-[8px] font-bold border-b border-neutral-900 pb-1 mb-2">Receipt Metadata</p>
                  <div className="flex justify-between">
                    <span>Pool:</span>
                    <span className="text-white">IFYKYK Research Pool</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quantity:</span>
                    <span className="text-white">{amount} {currency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time Logged:</span>
                    <span className="text-white">{new Date().toLocaleTimeString()}</span>
                  </div>
                </div>

                <button
                  id="donation-success-close-btn"
                  onClick={() => {
                    setSuccess(false);
                    onClose();
                  }}
                  className="border border-neutral-800 bg-neutral-950 px-6 py-2.5 font-display text-[10px] tracking-widest uppercase text-white hover:bg-neutral-900"
                >
                  Return to Collection
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
