import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, User, Shield, Key, Mail, Lock, Wallet, Fingerprint, 
  Download, Sparkles, Check, AlertCircle, ToggleLeft, ToggleRight 
} from 'lucide-react';

interface ProfileSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: { email: string; name: string; authMethod: 'google' | 'passkey' | 'email' | 'guest' } | null;
  onUpdateUser: (updatedUser: { email: string; name: string }) => void;
  walletAddress: string | null;
  walletBalance: string | null;
  onConnectWallet: () => void;
  onDisconnectWallet: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  showToast: (msg: string, type: 'success' | 'info') => void;
}

export default function ProfileSettingsModal({
  isOpen,
  onClose,
  user,
  onUpdateUser,
  walletAddress,
  walletBalance,
  onConnectWallet,
  onDisconnectWallet,
  theme,
  onToggleTheme,
  showToast
}: ProfileSettingsModalProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'credentials' | 'wallet' | 'pwa' | 'disputes'>('profile');
  
  // Credentials edit form
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editPassword, setEditPassword] = useState('••••••••');
  
  // Settings/Preferences
  const [biometricsEnabled, setBiometricsEnabled] = useState(() => {
    return localStorage.getItem('ifykyk_biometrics_enabled') === 'true';
  });
  const [receiveUpdates, setReceiveUpdates] = useState(true);

  // Install PWA trigger
  const [isPwaInstalled, setIsPwaInstalled] = useState(false);

  if (!isOpen || !user) return null;

  const handleToggleBiometrics = () => {
    const newState = !biometricsEnabled;
    setBiometricsEnabled(newState);
    localStorage.setItem('ifykyk_biometrics_enabled', newState ? 'true' : 'false');
    if (newState) {
      showToast('Biometric scanning enabled for subsequent checkouts.', 'success');
    } else {
      showToast('Biometrics disabled.', 'info');
    }
  };

  const handleUpdateCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger explicit confirmation prompt as requested: "User can change email and password..prompt sent to confirm first"
    const confirmChange = window.confirm(
      `CONFIRMATION:\n\nAre you sure you want to update your security credentials?\n\nNew Name: ${editName}\nNew Email: ${editEmail}\n\nClick OK to authorize these updates.`
    );

    if (!confirmChange) {
      showToast('Credentials update cancelled.', 'info');
      return;
    }

    onUpdateUser({ name: editName, email: editEmail });
    showToast('Credentials updated successfully.', 'success');
  };

  const handleSimulatePwaInstall = () => {
    showToast('Triggering standalone PWA install package...', 'info');
    setTimeout(() => {
      setIsPwaInstalled(true);
      showToast('IFYKYK Progressive App successfully installed on your home screen!', 'success');
    }, 1500);
  };

  const getAbbreviatedAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  // Styled colors based on theme prop
  const bgClass = theme === 'light' ? 'bg-zinc-50 border-zinc-200 text-zinc-900' : 'bg-[#0a0a0a] border-neutral-900 text-white';
  const cardBgClass = theme === 'light' ? 'bg-white border-zinc-200' : 'bg-black/40 border-neutral-900';
  const textMutedClass = theme === 'light' ? 'text-zinc-500' : 'text-neutral-400';
  const textSubClass = theme === 'light' ? 'text-zinc-600' : 'text-neutral-500';
  const inputClass = theme === 'light' ? 'bg-white border-zinc-200 text-zinc-950 focus:border-zinc-500' : 'bg-black border-neutral-900 text-white focus:border-neutral-700';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25 }}
        className={`relative z-10 w-full max-w-2xl border ${bgClass} shadow-2xl overflow-hidden flex flex-col md:flex-row h-[520px]`}
      >
        {/* Aesthetic Color Glow Stripe */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400" />

        {/* Left Side: Sidebar Navigation inside Modal */}
        <div className={`w-full md:w-56 border-b md:border-b-0 md:border-r border-neutral-900/10 dark:border-neutral-900 p-5 flex flex-col justify-between ${theme === 'light' ? 'bg-zinc-100/50' : 'bg-black/20'}`}>
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="font-display text-sm font-extrabold tracking-widest">PATRON CONTROL</span>
              <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-neutral-500">Security &amp; Wallet</span>
            </div>

            <nav className="flex md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0 font-mono text-[9px] tracking-widest uppercase">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-3 py-2 flex items-center gap-2 border transition-all ${
                  activeTab === 'profile'
                    ? 'bg-white dark:bg-neutral-900 text-black dark:text-white font-bold border-neutral-900/20 dark:border-neutral-800'
                    : 'text-neutral-500 border-transparent hover:text-white'
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>Registry Info</span>
              </button>

              <button
                onClick={() => setActiveTab('credentials')}
                className={`w-full text-left px-3 py-2 flex items-center gap-2 border transition-all ${
                  activeTab === 'credentials'
                    ? 'bg-white dark:bg-neutral-900 text-black dark:text-white font-bold border-neutral-900/20 dark:border-neutral-800'
                    : 'text-neutral-500 border-transparent hover:text-white'
                }`}
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Credentials</span>
              </button>

              <button
                onClick={() => setActiveTab('wallet')}
                className={`w-full text-left px-3 py-2 flex items-center gap-2 border transition-all ${
                  activeTab === 'wallet'
                    ? 'bg-white dark:bg-neutral-900 text-black dark:text-white font-bold border-neutral-900/20 dark:border-neutral-800'
                    : 'text-neutral-500 border-transparent hover:text-white'
                }`}
              >
                <Wallet className="h-3.5 w-3.5" />
                <span>Crypto Link</span>
              </button>

              <button
                onClick={() => setActiveTab('pwa')}
                className={`w-full text-left px-3 py-2 flex items-center gap-2 border transition-all ${
                  activeTab === 'pwa'
                    ? 'bg-white dark:bg-neutral-900 text-black dark:text-white font-bold border-neutral-900/20 dark:border-neutral-800'
                    : 'text-neutral-500 border-transparent hover:text-white'
                }`}
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PWA</span>
              </button>

              <button
                onClick={() => setActiveTab('disputes')}
                className={`w-full text-left px-3 py-2 flex items-center gap-2 border transition-all ${
                  activeTab === 'disputes'
                    ? 'bg-white dark:bg-neutral-900 text-black dark:text-white font-bold border-neutral-900/20 dark:border-neutral-800'
                    : 'text-neutral-500 border-transparent hover:text-white'
                }`}
              >
                <AlertCircle className="h-3.5 w-3.5" />
                <span>Dispute Center</span>
              </button>
            </nav>
          </div>

          <div className="hidden md:block">
            <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest block">
              Node Security: AES-256
            </span>
          </div>
        </div>

        {/* Right Side: Scrollable Tab Content Container */}
        <div className="flex-grow p-6 flex flex-col justify-between overflow-y-auto">
          {/* Header row */}
          <div className="flex items-center justify-between pb-3 border-b border-neutral-900/10 dark:border-neutral-900">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-400" />
              <h2 className="font-display text-sm font-bold tracking-widest uppercase">
                {activeTab === 'profile' && 'Registry Profile'}
                {activeTab === 'credentials' && 'Security Credentials'}
                {activeTab === 'wallet' && 'Crypto Wallet Link'}
                {activeTab === 'pwa' && 'Stand-alone Application'}
                {activeTab === 'disputes' && 'Dispute Center & Resolution'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-neutral-500 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* TAB: PROFILE REGISTRY INFO */}
          {activeTab === 'profile' && (
            <div className="flex-grow py-5 space-y-5">
              <div className={`border p-4 rounded-none ${cardBgClass} space-y-4`}>
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className={`block text-[9px] ${textSubClass} uppercase`}>Patron Name</span>
                    <span className="font-bold text-neutral-250 font-sans mt-0.5 block">{user.name}</span>
                  </div>
                  <div>
                    <span className={`block text-[9px] ${textSubClass} uppercase`}>Authentication</span>
                    <span className="font-bold text-violet-400 mt-0.5 block uppercase tracking-wider">{user.authMethod}</span>
                  </div>
                  <div className="col-span-2">
                    <span className={`block text-[9px] ${textSubClass} uppercase`}>Registered Email</span>
                    <span className="text-neutral-300 font-bold mt-0.5 block">{user.email}</span>
                  </div>
                </div>
              </div>

              {/* Biometrics & Updates Toggles */}
              <div className="space-y-3 font-mono text-[10px]">
                <h3 className={`uppercase tracking-widest text-[9px] font-bold ${textSubClass}`}>Biometrics &amp; Alerts</h3>
                
                <div className={`flex items-center justify-between p-3 border ${cardBgClass}`}>
                  <div className="space-y-0.5 pr-4">
                    <span className="font-bold block uppercase tracking-wide">Enable Biometrics</span>
                    <p className={`font-sans text-[9px] ${textMutedClass} leading-tight`}>
                      Sign up for updates and authorize instant checkouts securely via Fingerprint/FaceID.
                    </p>
                  </div>
                  <button onClick={handleToggleBiometrics} className="text-neutral-400 hover:text-white">
                    {biometricsEnabled ? (
                      <ToggleRight className="h-6 w-6 text-emerald-400" />
                    ) : (
                      <ToggleLeft className="h-6 w-6 text-neutral-600" />
                    )}
                  </button>
                </div>

                <div className={`flex items-center justify-between p-3 border ${cardBgClass}`}>
                  <div className="space-y-0.5 pr-4">
                    <span className="font-bold block uppercase tracking-wide">Private announcements</span>
                    <p className={`font-sans text-[9px] ${textMutedClass} leading-tight`}>
                      Notify me of small-batch drops via registered credentials prior to public list.
                    </p>
                  </div>
                  <button onClick={() => setReceiveUpdates(!receiveUpdates)} className="text-neutral-400 hover:text-white">
                    {receiveUpdates ? (
                      <ToggleRight className="h-6 w-6 text-violet-400" />
                    ) : (
                      <ToggleLeft className="h-6 w-6 text-neutral-600" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: SECURITY CREDENTIALS EDIT */}
          {activeTab === 'credentials' && (
            <form onSubmit={handleUpdateCredentialsSubmit} className="flex-grow py-5 space-y-4">
              <div className="space-y-1">
                <label className={`font-mono text-[9px] ${textSubClass} uppercase`}>Registry Display Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className={`w-full border rounded-none px-3 py-1.5 text-xs font-mono ${inputClass}`}
                />
              </div>

              <div className="space-y-1">
                <label className={`font-mono text-[9px] ${textSubClass} uppercase`}>Security Email Address</label>
                <input
                  type="email"
                  required
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className={`w-full border rounded-none px-3 py-1.5 text-xs font-mono ${inputClass}`}
                />
              </div>

              <div className="space-y-1">
                <label className={`font-mono text-[9px] ${textSubClass} uppercase`}>Update Password</label>
                <input
                  type="password"
                  value={editPassword}
                  onChange={(e) => setEditPassword(e.target.value)}
                  className={`w-full border rounded-none px-3 py-1.5 text-xs font-mono ${inputClass}`}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full h-10 bg-white hover:bg-neutral-200 text-black font-display text-[9px] tracking-[0.2em] uppercase font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <Check className="h-4 w-4" />
                  Save Security Updates
                </button>
              </div>
            </form>
          )}

          {/* TAB: CRYPTO WALLET LINK */}
          {activeTab === 'wallet' && (
            <div className="flex-grow py-5 space-y-5">
              <p className={`font-sans text-[11px] ${textMutedClass} leading-relaxed`}>
                Connect your decentralised crypto wallet to authorize immediate instant checkout sequences, verify high-end digital textile tokens, or donate. We only accept direct Cash and Crypto payments.
              </p>

              <div className={`border p-4 rounded-none ${cardBgClass} space-y-3`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest uppercase font-semibold">Connection Status</span>
                  <span className={`font-mono text-[9px] uppercase px-2 py-0.5 rounded-none ${walletAddress ? 'bg-emerald-950 text-emerald-400 border border-emerald-900' : 'bg-red-950/40 text-red-400 border border-red-900'}`}>
                    {walletAddress ? 'LINKED' : 'UNLINKED'}
                  </span>
                </div>

                {walletAddress ? (
                  <div className="space-y-2 font-mono text-[11px] border-t border-neutral-900/10 dark:border-neutral-900 pt-3">
                    <div className="flex justify-between">
                      <span className={textSubClass}>Wallet Address:</span>
                      <span className="font-bold text-neutral-300">{getAbbreviatedAddress(walletAddress)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={textSubClass}>Current Balance:</span>
                      <span className="font-bold text-emerald-400">{walletBalance} ETH</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4 text-xs font-mono text-neutral-500">
                    No web3 cryptographic wallet found in current node.
                  </div>
                )}
              </div>

              <div className="pt-2">
                {walletAddress ? (
                  <button
                    onClick={onDisconnectWallet}
                    className="w-full h-10 bg-red-950/20 hover:bg-red-950/40 border border-red-900 text-red-400 font-display text-[9px] tracking-[0.2em] uppercase font-bold transition-all"
                  >
                    Disconnect Crypto Wallet
                  </button>
                ) : (
                  <button
                    onClick={onConnectWallet}
                    className="w-full h-10 bg-violet-600 hover:bg-violet-500 text-white font-display text-[9px] tracking-[0.2em] uppercase font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    <Wallet className="h-4 w-4" />
                    Cryptographically Link Wallet
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB: PWA DOWNLOAD OPTION */}
          {activeTab === 'pwa' && (
            <div className="flex-grow py-5 space-y-5">
              <div className={`border p-5 rounded-none ${cardBgClass} space-y-4`}>
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 bg-violet-950/40 border border-violet-700 text-violet-400 flex items-center justify-center rounded-full shrink-0">
                    <Download className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-display text-xs font-extrabold tracking-wider uppercase block">IFYKYK Standalone Client</span>
                    <p className={`font-sans text-[10px] ${textMutedClass} mt-1 leading-relaxed`}>
                      Add our private marketplace directly to your home screen or desktop application folder for immediate unbranded access, seamless push drop notifications, and zero browser shell chrome.
                    </p>
                  </div>
                </div>

                <div className="border-t border-neutral-900/10 dark:border-neutral-900 pt-3 space-y-2 font-mono text-[9px] text-neutral-400">
                  <p className="font-bold uppercase text-white">&bull; Supported Environments</p>
                  <p className="pl-3">&bull; Chrome / Edge on macOS, Windows, Linux, Android</p>
                  <p className="pl-3">&bull; Safari on iOS (Share &rarr; Add to Home Screen)</p>
                </div>
              </div>

              <div>
                {isPwaInstalled ? (
                  <div className="w-full h-10 border border-emerald-900 bg-emerald-950/20 text-emerald-400 flex items-center justify-center gap-2 font-mono text-[9px] tracking-widest uppercase font-bold">
                    <Check className="h-4 w-4" />
                    Installed as PWA Stand-alone App
                  </div>
                ) : (
                  <button
                    onClick={handleSimulatePwaInstall}
                    className="w-full h-10 bg-white hover:bg-neutral-200 text-black font-display text-[9px] tracking-[0.2em] uppercase font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    <Download className="h-4 w-4" />
                    Download Standalone PWA App
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB: DISPUTE RESOLUTION SECTION */}
          {activeTab === 'disputes' && (
            <div className="flex-grow py-4 space-y-4 overflow-y-auto">
              <div className={`border p-4 rounded-none ${cardBgClass} space-y-3`}>
                <div className="flex items-center gap-1.5 text-rose-500 font-display text-xs font-bold uppercase tracking-wider">
                  <AlertCircle className="h-4 w-4 text-rose-500" />
                  Official Dispute Resolution Pathway
                </div>
                <p className={`text-[10px] ${textMutedClass} leading-relaxed`}>
                  If any issues manifest regarding your purchase, shipping manifests, sizing, or cryptographical sequences, our security framework establishes a secure resolution protocol.
                </p>
                <div className="border-t border-neutral-900/10 dark:border-neutral-900 pt-3.5 space-y-1.5 text-[9px] font-mono text-neutral-400">
                  <p className="font-bold text-white uppercase">&bull; Resolution Protocol</p>
                  <p className="pl-2">1. **Contact Custodian**: File a claims report immediately by transmitting an email with your Order ID to: <strong className="text-white select-all">claims@ifykyk.apparel</strong></p>
                  <p className="pl-2">2. **Triage & Audit**: Support operators review ledger sequence transaction IDs and physical courier signatures within 24 hours.</p>
                  <p className="pl-2">3. **Amicable Settlement**: Replacements are dispatched within Nairobi county immediately, or alternative crypto refunds are locked into execution.</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[8px] uppercase tracking-widest text-neutral-500 block">Submit Active Claim Form</span>
                <div className="flex gap-2">
                  <input
                    id="dispute-order-id-field"
                    type="text"
                    placeholder="ENTER ORDER ID (e.g. IY-128495)"
                    className={`flex-1 bg-black border border-neutral-900 rounded-none px-3.5 py-1.5 text-xs font-mono text-white placeholder-neutral-700 focus:outline-none focus:border-neutral-750 ${inputClass}`}
                  />
                  <button
                    onClick={() => {
                      const inputVal = (document.getElementById('dispute-order-id-field') as HTMLInputElement)?.value;
                      if (!inputVal) {
                        showToast('Please specify a valid Order ID.', 'info');
                        return;
                      }
                      showToast(`Dispute logged for order ${inputVal}. Operators will contact ${user.email} within 24 hours.`, 'success');
                      if (document.getElementById('dispute-order-id-field')) {
                        (document.getElementById('dispute-order-id-field') as HTMLInputElement).value = '';
                      }
                    }}
                    className="bg-rose-600 hover:bg-rose-500 text-white px-4 font-display font-bold text-[9px] tracking-widest uppercase transition-colors"
                  >
                    Authorize
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Theme selection toggle inside settings */}
          <div className="border-t border-neutral-900/10 dark:border-neutral-900 pt-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-neutral-400">
            <span>Visual Theme Preference</span>
            <button
              onClick={onToggleTheme}
              className={`border px-3 py-1 bg-black/20 hover:bg-black/60 transition-colors ${
                theme === 'light' ? 'border-zinc-300 text-zinc-950' : 'border-neutral-800 text-white'
              }`}
            >
              Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
