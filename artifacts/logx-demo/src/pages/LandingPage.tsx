import { Link } from "wouter";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-card/95 backdrop-blur z-50 border-b border-white/5 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center font-mono font-bold text-white text-sm">
            LX
          </div>
          <span className="font-semibold text-lg">LogX</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Product</a>
          <a href="#" className="hover:text-foreground transition-colors">How it Works</a>
          <a href="#" className="hover:text-foreground transition-colors">About</a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
            Log in
          </Link>
          <Link href="/login" className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
            Start Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-block px-3 py-1 rounded-full border border-primary text-primary text-[10px] font-mono uppercase tracking-wider bg-primary/5">
            For Zerodha Traders
          </div>
          <h1 className="text-5xl md:text-6xl font-serif leading-tight">
            Trade smarter.<br />Understand yourself.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
            LogX auto-imports your Zerodha trades, lets you tag every decision, and tells you exactly which mental state makes you money — and which one costs you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link href="/login" className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium text-center hover:bg-primary/90 transition-colors">
              Connect Zerodha — It's Free
            </Link>
            <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-md font-medium text-foreground bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <Play className="w-4 h-4" /> Watch Demo
            </button>
          </div>
          <div className="text-sm text-muted-foreground pt-4">
            Joined by 340+ Zerodha traders · No credit card required
          </div>
        </div>

        <motion.div 
          className="relative rounded-2xl bg-card border border-white/10 p-6 shadow-2xl shadow-primary/5"
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <div className="space-y-4">
            <div className="h-24 w-full rounded-lg bg-gradient-to-r from-[#3b8bfa]/20 to-[#00c896]/20 border border-white/5 relative overflow-hidden flex items-end">
              <svg width="100%" height="80%" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M0,100 L0,50 L20,60 L40,30 L60,40 L80,10 L100,20 L100,100 Z" fill="rgba(0,200,150,0.1)" />
                <path d="M0,50 L20,60 L40,30 L60,40 L80,10 L100,20" fill="none" stroke="#00c896" strokeWidth="2" />
              </svg>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center font-mono text-xs font-bold text-primary">NI</div>
                  <div>
                    <div className="font-mono font-bold text-sm">NIFTY 23300 CE</div>
                    <div className="font-mono text-xs text-muted-foreground">BUY 50 Qty</div>
                  </div>
                </div>
                <div className="px-2 py-1 rounded bg-warning/10 text-warning text-[10px] font-mono uppercase">Pending Tag</div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-destructive/10 flex items-center justify-center font-mono text-xs font-bold text-destructive">TA</div>
                  <div>
                    <div className="font-mono font-bold text-sm">TATASTEEL</div>
                    <div className="font-mono text-xs text-muted-foreground">SELL 100 Qty</div>
                  </div>
                </div>
                <div className="px-2 py-1 rounded bg-warning/10 text-warning text-[10px] font-mono uppercase">Pending Tag</div>
              </div>
            </div>
          </div>
          
          <div className="absolute -right-8 -top-8 w-24 h-24 rounded-xl bg-card border border-white/10 shadow-xl flex items-center justify-center overflow-hidden">
             <svg viewBox="0 0 100 100" className="w-16 h-16 opacity-50">
               <polygon points="50,10 90,38 75,85 25,85 10,38" fill="rgba(0,200,150,0.2)" stroke="#00c896" strokeWidth="2"/>
               <polygon points="50,20 80,45 65,75 35,75 20,45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
             </svg>
          </div>
        </motion.div>
      </section>

      {/* Feature 1 */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-serif">Your trades appear before you even open the app</h2>
          <p className="text-muted-foreground leading-relaxed">
            Kite Connect polls every 60 seconds. New positions detected instantly. Just trade — we handle the logging.
          </p>
          <ul className="space-y-3">
            {['Auto-syncs Entry and Exit orders', 'Calculates realized P&L instantly', 'Zero manual entry required'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" /> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-card border border-white/5 rounded-2xl p-8 flex items-center justify-center">
           <div className="flex items-center gap-4 text-muted-foreground font-mono text-xs">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">Zerodha</div>
              <motion.div animate={{ x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.div>
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 text-primary">LogX</div>
              <motion.div animate={{ x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}>→</motion.div>
              <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 text-warning">Pending Queue</div>
           </div>
        </div>
      </section>

      {/* Feature 2 */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="bg-card border border-white/5 rounded-2xl p-8 order-2 md:order-1">
          <div className="flex flex-wrap gap-3">
            {['Confident', 'Calm', 'Anxious', 'FOMO', 'Revenge', 'Greedy'].map(tag => (
              <button key={tag} className="px-4 py-2 rounded-md border border-white/10 bg-background text-muted-foreground hover:border-primary hover:text-primary transition-all active:scale-95 text-sm font-medium">
                {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-6 order-1 md:order-2">
          <h2 className="text-3xl font-serif">Tag every trade in under 30 seconds</h2>
          <p className="text-muted-foreground leading-relaxed">
            Emotions drive execution. Tag your mental state, conviction level, and market context while they're fresh. The pipeline takes seconds, the insights last forever.
          </p>
        </div>
      </section>

      {/* Feature 3 / Insights */}
      <section className="py-24 bg-card border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <h2 className="text-3xl font-serif text-center">Know when your brain is a liability</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-background rounded-xl p-6 border border-white/5 border-l-[3px] border-l-primary space-y-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xl">📈</div>
              <h3 className="font-bold">Breakout + High Confidence = 78% win rate</h3>
              <p className="text-sm text-muted-foreground">Your Breakout trades win 78% when Confidence ≥ 7 and market opens above VWAP.</p>
            </div>
            
            <div className="bg-background rounded-xl p-6 border border-white/5 border-l-[3px] border-l-warning space-y-3">
              <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center text-xl">⚠️</div>
              <h3 className="font-bold">Post 1PM reversals cost you 2.4×</h3>
              <p className="text-sm text-muted-foreground">You lose 2.4× more on reversal setups entered after 1:00 PM. Consider avoiding them.</p>
            </div>

            <div className="bg-background rounded-xl p-6 border border-white/5 border-l-[3px] border-l-destructive space-y-3">
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center text-xl">🧠</div>
              <h3 className="font-bold">FOMO state → avg −₹1,662 per trade</h3>
              <p className="text-sm text-muted-foreground">Every trade tagged FOMO has been a loss. This mental state is your biggest liability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { quote: "I didn't know my best trades always happened when my Stress was below 3. LogX showed me that in week one.", name: "Rahul S.", title: "Zerodha trader since 2019" },
            { quote: "The FOMO tag alone saved me ₹40,000 last month. When I see it, I close the order window.", name: "Priya K.", title: "Options trader" },
            { quote: "Journey replay is the most useful feature I've ever used in any trading tool. Period.", name: "Arjun M.", title: "Positional trader" }
          ].map((item, i) => (
            <div key={i} className="p-6 space-y-4">
              <p className="font-serif italic text-lg text-muted-foreground">"{item.quote}"</p>
              <div>
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-muted-foreground">{item.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-card text-center space-y-6">
        <div className="flex justify-center items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center font-mono font-bold text-white text-[10px]">LX</div>
          <span className="font-bold">LogX</span>
        </div>
        <div className="text-sm text-muted-foreground">
          Made for Zerodha traders in India 🇮🇳
        </div>
        <div className="text-xs text-muted-foreground/50">
          © 2025 LogX · logxapp.in · Trade · Analyze · Edge
        </div>
      </footer>
    </div>
  );
}
