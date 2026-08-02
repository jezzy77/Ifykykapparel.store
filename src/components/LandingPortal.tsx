import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Key, Mail, Lock, Shield, ChevronRight, Fingerprint, 
  HelpCircle, AlertCircle, RefreshCw, LogIn, UserPlus, Info, Download, Check
} from 'lucide-react';

interface LandingPortalProps {
  onEnter: (user: { email: string; name: string; authMethod: 'google' | 'passkey' | 'email' | 'guest' }) => void;
}

export default function LandingPortal({ onEnter }: LandingPortalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [authMode, setAuthMode] = useState<'welcome' | 'email-signin' | 'email-signup' | 'passkey'>('welcome');
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [passkeyStatus, setPasskeyStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');

  // PWA & Biometrics simulation in gate
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  const [showPwaInstall, setShowPwaInstall] = useState(false);
  const [pwaInstalled, setPwaInstalled] = useState(false);

  // Plasma/Psychedelic Flow background using Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };
    
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    let tick = 0;
    const render = () => {
      tick += 0.003;
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      // Dark canvas fill
      ctx.fillStyle = '#070707';
      ctx.fillRect(0, 0, width, height);

      // screen composite mode for neon glow
      ctx.globalCompositeOperation = 'screen';
      
      // Ring wave 1: Spotify Green (#1DB954)
      ctx.beginPath();
      for (let x = 0; x < width; x += 15) {
        const noise = Math.sin(x * 0.002 + tick) * 140 + Math.cos(x * 0.005 - tick * 1.2) * 60;
        const distort = Math.sin((x - mouse.x) * 0.005) * 50;
        const y = height / 2.2 + noise + distort;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(29, 185, 84, ${0.08 + Math.sin(tick) * 0.03})`;
      ctx.lineWidth = 150;
      ctx.stroke();

      // Ring wave 2: Deep Purple/Indigo
      ctx.beginPath();
      for (let x = 0; x < width; x += 15) {
        const noise = Math.cos(x * 0.003 - tick * 0.8) * 120 + Math.sin(x * 0.007 + tick * 1.5) * 50;
        const distort = Math.cos((x - mouse.y) * 0.006) * 40;
        const y = height / 1.8 + noise + distort;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(139, 92, 246, ${0.1 + Math.cos(tick) * 0.02})`;
      ctx.lineWidth = 120;
      ctx.stroke();

      // Ring wave 3: Magenta neon glow
      ctx.beginPath();
      for (let x = 0; x < width; x += 15) {
        const noise = Math.sin(x * 0.004 - tick * 1.1) * 110 + Math.cos(x * 0.003 + tick * 0.9) * 40;
        const y = height / 2 + noise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(236, 72, 153, ${0.05 + Math.sin(tick * 1.2) * 0.02})`;
      ctx.lineWidth = 100;
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleEmailAuth = (e: FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    setError('');

    setTimeout(() => {
      setLoading(false);
      onEnter({
        email,
        name: name || email.split('@')[0],
        authMethod: 'email',
      });
    }, 1200);
  };

  const handleGoogleAuth = () => {
    setLoading(true);
    setError('');
    
    const popupWidth = 460;
    const popupHeight = 580;
    const left = window.screenX + (window.innerWidth - popupWidth) / 2;
    const top = window.screenY + (window.innerHeight - popupHeight) / 2;

    const authWindow = window.open(
      'about:blank',
      'ifykyk_google_auth',
      `width=${popupWidth},height=${popupHeight},left=${left},top=${top},scrollbars=no,resizable=no`
    );

    if (!authWindow) {
      setError('Google Sign-In popup was blocked by browser. Please authorize popups.');
      setLoading(false);
      return;
    }

    authWindow.document.write(`
      <html>
        <head>
          <title>Sign in with Google</title>
          <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap" rel="stylesheet">
          <script src="https://cdn.tailwindcss.com"></script>
        </head>
        <body class="flex flex-col items-center justify-between min-h-screen p-8 bg-white text-zinc-900 font-sans">
          <div class="w-full max-w-sm flex flex-col items-center mt-12 space-y-6">
            <svg class="h-10" viewBox="0 0 24 24" width="100" height="100" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            <div class="text-center space-y-2">
              <h1 class="text-xl font-medium">Choose a Google account</h1>
              <p class="text-xs text-zinc-500">to access <strong class="text-zinc-950">IFYKYK Apparel Store</strong></p>
            </div>
            <div class="w-full border border-zinc-100 rounded-xl overflow-hidden divide-y divide-zinc-100 shadow-sm">
              <button onclick="selectAccount('patron.member@gmail.com', 'IFYKYK Patron')" class="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-zinc-50 transition-colors">
                <div class="h-8 w-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">P</div>
                <div>
                  <div class="text-xs font-semibold">IFYKYK Patron</div>
                  <div class="text-[11px] text-zinc-500">patron.member@gmail.com</div>
                </div>
              </button>
              <button onclick="selectAccount('collector.agency@gmail.com', 'IFYKYK Collector')" class="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-zinc-50 transition-colors">
                <div class="h-8 w-8 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold text-xs">C</div>
                <div>
                  <div class="text-xs font-semibold">IFYKYK Collector</div>
                  <div class="text-[11px] text-zinc-500">collector.agency@gmail.com</div>
                </div>
              </button>
            </div>
          </div>
          <footer class="w-full text-center text-[10px] text-zinc-400">
            One-tap Google Security Verification
          </footer>
          <script>
            function selectAccount(email, name) {
              if (window.opener) {
                window.opener.postMessage({
                  type: 'IFYKYK_GOOGLE_AUTH_SUCCESS',
                  email: email,
                  name: name
                }, '*');
                window.close();
              }
            }
          </script>
        </body>
      </html>
    `);

    const handleGoogleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'IFYKYK_GOOGLE_AUTH_SUCCESS') {
        window.removeEventListener('message', handleGoogleMessage);
        onEnter({
          email: event.data.email,
          name: event.data.name,
          authMethod: 'google',
        });
        setLoading(false);
      }
    };

    window.addEventListener('message', handleGoogleMessage);
  };

  const handlePasskeyAuth = async (mode: 'register' | 'login') => {
    setPasskeyStatus('scanning');
    setError('');

    setTimeout(() => {
      setPasskeyStatus('success');
      setTimeout(() => {
        onEnter({
          email: email || 'biometrics.user@ifykyk.com',
          name: name || 'Secure Patron',
          authMethod: 'passkey',
        });
      }, 1000);
    }, 2000);
  };

  const handleSimulateInstall = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPwaInstalled(true);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#070707] text-white overflow-hidden flex flex-col justify-between">
      
      <AnimatePresence mode="wait">
        {showSplash ? (
          <motion.div
            key="splash-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-[#060606] flex flex-col items-center justify-center p-6"
          >
            <div className="text-center space-y-8 max-w-sm w-full relative">
              {/* Spinning high-tech accent ring */}
              <div className="absolute inset-0 flex items-center justify-center -top-20 pointer-events-none">
                <div className="w-48 h-48 rounded-full border-2 border-dashed border-cyan-500/20 animate-spin" style={{ animationDuration: '20s' }} />
                <div className="absolute w-40 h-40 rounded-full border border-purple-500/10 animate-spin" style={{ animationDuration: '10s', animationDirection: 'reverse' }} />
              </div>

              {/* Glowing core brand mark */}
              <div className="space-y-3 relative z-10">
                <motion.h1 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 1, ease: 'easeOut' }}
                  className="font-display text-5xl font-extrabold tracking-[0.3em] text-white bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent"
                >
                  IFYKYK
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="font-mono text-[9px] tracking-[0.5em] text-neutral-400 uppercase"
                >
                  ifykyk.apparel
                </motion.p>
              </div>

              {/* Cinematic loading and subsystem status */}
              <div className="space-y-4 pt-12 relative z-10">
                <div className="w-full h-[1px] bg-neutral-900 overflow-hidden relative rounded-full">
                  <motion.div 
                    initial={{ left: '-100%', width: '100%' }}
                    animate={{ left: '100%' }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-0 h-full bg-gradient-to-r from-transparent via-cyan-400 to-purple-500"
                  />
                </div>
                
                <div className="flex justify-between items-center font-mono text-[8px] text-neutral-500 uppercase tracking-widest px-1">
                  <span>BOOT LEDGER SECURE</span>
                  <span className="animate-pulse">V2.8.2 ACTIVE</span>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Background canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 pointer-events-none filter blur-[1px] opacity-80" 
      />

      {/* Dark vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black z-10 pointer-events-none" />

      {/* FLOATING TOP BAR (reserves space & floats) */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 pt-6">
        <div className="flex items-center justify-between px-6 py-3 rounded-full bg-black/60 border border-neutral-900/60 backdrop-blur-md shadow-lg">
          <div className="flex flex-col">
            <span className="font-display text-sm font-extrabold tracking-[0.2em] text-white">IFYKYK</span>
            <span className="font-mono text-[7px] tracking-[0.3em] text-neutral-500 uppercase">Textile Hub</span>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPwaInstall(true)}
              className="flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-full px-3 py-1 font-mono text-[8px] tracking-widest text-neutral-300 uppercase transition-all"
            >
              <Download className="h-3 w-3 text-emerald-400" />
              <span>Get PWA</span>
            </button>
            <span className="font-mono text-[8px] tracking-widest text-neutral-600 bg-neutral-950 px-2.5 py-0.5 rounded-full border border-neutral-900 uppercase">
              Vite Secure
            </span>
          </div>
        </div>
      </div>

      {/* Spotify-style Core Authentication Card Container */}
      <div className="relative z-20 flex-grow flex items-center justify-center p-4 my-6">
        <div className="w-full max-w-md bg-black border border-neutral-900 rounded-3xl p-8 space-y-6 shadow-2xl relative">
          
          {/* Subtle green ambient light at top of the card */}
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#1DB954] to-transparent opacity-60" />

          <AnimatePresence mode="wait">
            
            {/* SCREEN 1: Spotify-style Selection Gate */}
            {authMode === 'welcome' && (
              <motion.div
                key="welcome-gate"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-6"
              >
                <div className="space-y-2 text-center">
                  {/* Rounded Green Logo Icon block */}
                  <div className="mx-auto h-12 w-12 bg-[#1DB954] text-black rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(29,185,84,0.4)]">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h2 className="font-display text-2xl font-extrabold tracking-tight text-white mt-3">
                    IF YOU KNOW, YOU KNOW.
                  </h2>
                  <p className="font-sans text-xs text-neutral-400 font-medium">
                    Select a secure pathway to enter the store
                  </p>
                </div>

                {error && (
                  <div className="border border-red-900/50 bg-red-950/20 rounded-xl p-3 flex items-center gap-2.5 text-xs text-red-400 font-sans">
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Stacked OAuth / Access buttons resembling Spotify */}
                <div className="space-y-2.5 pt-2">
                  <button
                    id="google-auth-trigger"
                    onClick={handleGoogleAuth}
                    className="w-full h-11 bg-transparent hover:bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-white font-sans text-xs font-bold rounded-full flex items-center justify-center gap-3 transition-all active:scale-[0.99]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#FFFFFF"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#FFFFFF" opacity="0.8"/>
                    </svg>
                    Continue with Google
                  </button>

                  <button
                    id="passkey-auth-trigger"
                    onClick={() => setAuthMode('passkey')}
                    className="w-full h-11 bg-transparent hover:bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-white font-sans text-xs font-bold rounded-full flex items-center justify-center gap-3 transition-all active:scale-[0.99]"
                  >
                    <Fingerprint className="h-4 w-4 text-violet-400" />
                    Unlock with Biometrics / Passkey
                  </button>

                  <button
                    id="email-signup-trigger"
                    onClick={() => setAuthMode('email-signup')}
                    className="w-full h-11 bg-[#1DB954] hover:bg-[#1ed760] text-black font-sans text-xs font-extrabold rounded-full flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-md shadow-[#1db954]/10"
                  >
                    <UserPlus className="h-4 w-4" />
                    Sign up with Email
                  </button>

                  <div className="relative flex py-3 items-center">
                    <div className="flex-grow border-t border-neutral-900"></div>
                    <span className="flex-shrink mx-4 text-neutral-600 font-mono text-[8px] uppercase tracking-widest font-bold">OR</span>
                    <div className="flex-grow border-t border-neutral-900"></div>
                  </div>

                  <button
                    id="email-signin-trigger"
                    onClick={() => setAuthMode('email-signin')}
                    className="w-full h-11 bg-neutral-900 hover:bg-neutral-850 text-white border border-neutral-800 hover:border-neutral-700 font-sans text-xs font-bold rounded-full flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                  >
                    <LogIn className="h-4 w-4 text-neutral-400" />
                    Log In with Email &amp; Password
                  </button>
                </div>

                <div className="text-center pt-2">
                  <button
                    id="guest-auth-trigger"
                    onClick={() => onEnter({
                      email: 'guest@ifykyk.com',
                      name: 'Guest Member',
                      authMethod: 'guest'
                    })}
                    className="font-mono text-[9px] tracking-widest text-neutral-500 hover:text-white uppercase transition-colors flex items-center gap-1 justify-center mx-auto"
                  >
                    <span>Browse as Guest Explorer</span>
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* SCREEN 2: Spotify-style SIGN IN */}
            {authMode === 'email-signin' && (
              <motion.form
                key="email-signin"
                onSubmit={handleEmailAuth}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-5"
              >
                <div className="space-y-1 text-center">
                  <h3 className="font-display text-2xl font-black tracking-tight text-white">Log in to IFYKYK</h3>
                  <p className="font-sans text-xs text-neutral-400">Unlock your private member credentials</p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div className="space-y-1.5">
                    <label className="font-sans text-[11px] font-bold text-neutral-300">Email address</label>
                    <input
                      type="email"
                      required
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#121212] border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-sans text-[11px] font-bold text-neutral-300">Password</label>
                    <input
                      type="password"
                      required
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#121212] border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <button
                  id="email-signin-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 bg-[#1DB954] hover:bg-[#1ed760] text-black font-sans text-xs font-extrabold rounded-full flex items-center justify-center gap-2 transition-colors disabled:opacity-50 mt-4 shadow-md"
                >
                  {loading ? (
                    <RefreshCw className="h-4 w-4 animate-spin text-black" />
                  ) : (
                    'Log In'
                  )}
                </button>

                <div className="text-center pt-2 space-y-3 font-sans text-xs text-neutral-400">
                  <button
                    type="button"
                    onClick={() => setAuthMode('email-signup')}
                    className="hover:text-[#1DB954] hover:underline"
                  >
                    Don't have an account? Sign up
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setAuthMode('welcome')}
                    className="block w-full font-mono text-[9px] text-neutral-500 hover:text-white uppercase tracking-widest transition-colors pt-2"
                  >
                    &larr; Back to Pathways
                  </button>
                </div>
              </motion.form>
            )}

            {/* SCREEN 3: Spotify-style SIGN UP */}
            {authMode === 'email-signup' && (
              <motion.form
                key="email-signup"
                onSubmit={handleEmailAuth}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-4"
              >
                <div className="space-y-1 text-center">
                  <h3 className="font-display text-2xl font-black tracking-tight text-white">Sign up to IFYKYK</h3>
                  <p className="font-sans text-xs text-neutral-400">Register coordinate details for drops</p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="space-y-1.5">
                    <label className="font-sans text-[11px] font-bold text-neutral-300">What should we call you?</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#121212] border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-sans text-[11px] font-bold text-neutral-300">What is your email address?</label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#121212] border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-sans text-[11px] font-bold text-neutral-300">Create a secure password</label>
                    <input
                      type="password"
                      required
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#121212] border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <button
                  id="email-signup-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 bg-[#1DB954] hover:bg-[#1ed760] text-black font-sans text-xs font-extrabold rounded-full flex items-center justify-center gap-2 transition-colors disabled:opacity-50 mt-3 shadow-md"
                >
                  {loading ? (
                    <RefreshCw className="h-4 w-4 animate-spin text-black" />
                  ) : (
                    'Sign Up'
                  )}
                </button>

                <div className="text-center pt-2 space-y-3 font-sans text-xs text-neutral-400">
                  <button
                    type="button"
                    onClick={() => setAuthMode('email-signin')}
                    className="hover:text-[#1DB954] hover:underline"
                  >
                    Already have an account? Log in
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setAuthMode('welcome')}
                    className="block w-full font-mono text-[9px] text-neutral-500 hover:text-white uppercase tracking-widest transition-colors pt-1"
                  >
                    &larr; Back to Pathways
                  </button>
                </div>
              </motion.form>
            )}

            {/* SCREEN 4: BIOMETRIC / PASSKEY FLOW */}
            {authMode === 'passkey' && (
              <motion.div
                key="passkey-screen"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-6 text-center"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-black tracking-tight text-white">Biometric Gate</h3>
                  <p className="font-sans text-xs text-neutral-400">Hardware TouchID / FaceID verification</p>
                </div>

                {passkeyStatus === 'idle' ? (
                  <div className="space-y-4">
                    <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                      Initialize hardware cryptography validation. Standard biometric scanner records the security ledger to unlock access.
                    </p>
                    <button
                      id="passkey-register-confirm-btn"
                      onClick={() => handlePasskeyAuth('register')}
                      className="w-full h-11 bg-violet-600 hover:bg-violet-500 text-white font-sans text-xs font-bold rounded-full flex items-center justify-center gap-2 transition-all shadow-md"
                    >
                      <Fingerprint className="h-4 w-4" />
                      Trigger Biometric Access Scan
                    </button>
                  </div>
                ) : passkeyStatus === 'scanning' ? (
                  <div className="py-6 space-y-5 flex flex-col items-center">
                    <div className="relative flex items-center justify-center">
                      <div className="absolute inset-0 h-20 w-20 rounded-full border border-violet-500/20 animate-ping" />
                      <div className="absolute inset-2 h-16 w-16 rounded-full border border-violet-500/40 animate-pulse" />
                      <div className="h-12 w-12 bg-violet-950/40 border border-violet-700 rounded-full flex items-center justify-center text-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.3)] animate-pulse">
                        <Fingerprint className="h-6 w-6 animate-pulse" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="font-mono text-[10px] text-violet-400 uppercase tracking-widest animate-pulse font-bold">Scanning Secure Ledger...</p>
                      <p className="font-sans text-[10px] text-neutral-500">Provide biometric key authentication</p>
                    </div>
                  </div>
                ) : (
                  <div className="py-6 space-y-5 flex flex-col items-center animate-fade-in">
                    <div className="h-12 w-12 bg-emerald-950/40 border border-emerald-700 rounded-full flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] animate-scale-in">
                      <Fingerprint className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest font-bold">Patron Access Authorized</p>
                      <p className="font-sans text-[10px] text-neutral-500">Redirecting to clothing catalog...</p>
                    </div>
                  </div>
                )}

                <button
                  id="passkey-cancel-btn"
                  onClick={() => {
                    setAuthMode('welcome');
                    setPasskeyStatus('idle');
                  }}
                  className="font-mono text-[9px] text-neutral-500 hover:text-white uppercase tracking-widest transition-colors block mx-auto pt-2"
                >
                  Cancel Scan
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* PWA INSTALLATION INTERACTIVE DIALOG MODAL */}
      <AnimatePresence>
        {showPwaInstall && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPwaInstall(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative z-10 w-full max-w-sm bg-[#121212] border border-neutral-900 rounded-3xl p-6 space-y-4 shadow-2xl text-center"
            >
              <div className="mx-auto h-12 w-12 bg-emerald-950/30 border border-emerald-800 text-emerald-400 flex items-center justify-center rounded-full shrink-0">
                <Download className="h-5 w-5" />
              </div>

              <div className="space-y-2">
                <h4 className="font-display text-sm font-bold tracking-widest uppercase">IFYKYK App Install</h4>
                <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                  Add this private apparel marketplace directly to your home screen or application docks for custom unbranded workspace access.
                </p>
              </div>

              <div className="border-t border-neutral-900 pt-3 space-y-1.5 text-left font-mono text-[9px] text-neutral-500">
                <p className="font-bold text-white uppercase tracking-wider">&bull; Simple Steps:</p>
                <p>&bull; iOS Safari: Click "Share" and "Add to Home Screen"</p>
                <p>&bull; Chrome/Edge: Click "Download App" button below</p>
              </div>

              <div className="pt-2 space-y-2">
                {pwaInstalled ? (
                  <div className="w-full h-10 border border-emerald-900 bg-emerald-950/20 text-emerald-400 rounded-full flex items-center justify-center gap-2 font-mono text-[9px] tracking-widest uppercase font-bold">
                    <Check className="h-4 w-4" />
                    Installed successfully
                  </div>
                ) : (
                  <button
                    onClick={handleSimulateInstall}
                    className="w-full h-10 bg-[#1DB954] hover:bg-[#1ed760] text-black font-sans text-xs font-bold rounded-full transition-all flex items-center justify-center gap-1.5 shadow-md"
                  >
                    {loading ? <RefreshCw className="h-4 w-4 animate-spin text-black" /> : 'Download Standalone PWA'}
                  </button>
                )}

                <button
                  onClick={() => setShowPwaInstall(false)}
                  className="w-full font-mono text-[9px] text-neutral-500 hover:text-white uppercase tracking-widest pt-2 block"
                >
                  Close Dialog
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer System details */}
      <footer className="relative z-20 w-full text-center py-6 font-mono text-[9px] text-neutral-600 max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center px-6 gap-2 border-t border-neutral-950">
        <p>Verified Secure Connection Gateway</p>
        <p>IFYKYK &copy; {new Date().getFullYear()} Textile Hub All rights reserved</p>
      </footer>
    </div>
  );
}
