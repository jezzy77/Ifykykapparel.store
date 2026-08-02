import { motion } from 'motion/react';
import { EyeOff, Award, Package, ShieldCheck } from 'lucide-react';

export default function Manifesto() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 text-white space-y-16">
      
      {/* Intro block */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-neutral-500 font-bold">
          The IFYKYK Ethos
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl uppercase">
          OUR MANIFESTO
        </h1>
        <p className="font-sans text-xs text-neutral-400 leading-relaxed">
          We operate as an independent textile agency. We do not recognize algorithms, influencer sponsorships, paid advertising, or fast-fashion speed-to-market metrics.
        </p>
      </div>

      {/* Grid values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          className="border border-neutral-900 bg-neutral-950/40 p-6 space-y-3"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <EyeOff className="h-6 w-6 text-neutral-500" />
          <h3 className="font-display text-xs font-bold uppercase tracking-widest text-neutral-300">
            Absolute Anonymity
          </h3>
          <p className="font-sans text-xs text-neutral-400 leading-relaxed">
            There is no visible brand label on our external shell. No huge logos. Our pieces express high design purely through structure, texture, and drapery weight. If you know, you know.
          </p>
        </motion.div>

        <motion.div
          className="border border-neutral-900 bg-neutral-950/40 p-6 space-y-3"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Award className="h-6 w-6 text-neutral-500" />
          <h3 className="font-display text-xs font-bold uppercase tracking-widest text-neutral-300">
            Artisanal Sourcing
          </h3>
          <p className="font-sans text-xs text-neutral-400 leading-relaxed">
            All heavy cotton yarns are combed, ring-spun, and constructed into dense fibers in Porto, Portugal. Our canvas fabrications use heavy double-knee reinforcement with brushed iron rivets.
          </p>
        </motion.div>

        <motion.div
          className="border border-neutral-900 bg-neutral-950/40 p-6 space-y-3"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Package className="h-6 w-6 text-neutral-500" />
          <h3 className="font-display text-xs font-bold uppercase tracking-widest text-neutral-300">
            Finite Iterations
          </h3>
          <p className="font-sans text-xs text-neutral-400 leading-relaxed">
            We produce custom apparel in micro-batched sequences of 50 pieces. Once a batch serial is fully checked out and archived in our digital ledger, the blueprint is destroyed.
          </p>
        </motion.div>
      </div>

      {/* Sizing & Care advisory */}
      <div className="border border-neutral-900 bg-neutral-950 p-8 space-y-6">
        <h3 className="font-display text-xs font-bold uppercase tracking-widest text-neutral-300 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500" /> Professional Wardrobe Advisory
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-sans text-neutral-400">
          <div className="space-y-2">
            <h4 className="font-mono text-[9px] text-neutral-500 uppercase font-bold tracking-wider">Garment Care Architecture:</h4>
            <p className="leading-relaxed">
              Never dry clean heavy organic cotton. Turn the garment inside out, wash with cold water with mild organic detergents only, and line dry inside away from direct sunlight. This preserves the bespoke mineral dyes and reactive textures over generations.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-[9px] text-neutral-500 uppercase font-bold tracking-wider">Streetwear Sizing Philosophy:</h4>
            <p className="leading-relaxed">
              Our silhouettes are naturally cut for a comfortable, boxy, slightly oversized fit. We advise selecting your standard measurement to fulfill the intended design. Size down if you prefer a standard tailored, tight look.
            </p>
          </div>
        </div>
      </div>

      {/* Quote banner */}
      <div className="text-center py-8 font-mono text-neutral-600 text-[10px] tracking-widest uppercase">
        IFYKYK TEXTILE ENGINEERING LAB &bull; ALL RIGHTS RESERVED &bull; PARIS &bull; TOKYO &bull; LOS ANGELES
      </div>

    </div>
  );
}
