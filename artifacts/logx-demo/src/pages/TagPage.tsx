import AppShell from "@/components/AppShell";
import { SEED } from "@/data/seed";
import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

export default function TagPage() {
  const [, setLocation] = useLocation();
  const trade = SEED.pendingTrades[0]; // hardcode to first pending

  const [dir, setDir] = useState<string|null>(null);
  const [strat, setStrat] = useState<string|null>(null);
  const [ctx, setCtx] = useState<string|null>(null);
  
  const [emotions, setEmotions] = useState<string[]>([]);
  const [shake, setShake] = useState(false);

  const [sliders, setSliders] = useState({
    conf: 7, str: 3, foc: 8, mar: 6, pat: 7
  });

  const getTagCount = () => {
    let count = emotions.length;
    if(dir) count++;
    if(strat) count++;
    if(ctx) count++;
    return count;
  };

  const currentCount = getTagCount();

  const handleEmotionToggle = (tag: string) => {
    if (emotions.includes(tag)) {
      setEmotions(emotions.filter(t => t !== tag));
    } else {
      if (currentCount >= 5) {
        setShake(true);
        setTimeout(() => setShake(false), 400);
        return;
      }
      setEmotions([...emotions, tag]);
    }
  };

  const handleSingleSelect = (cat: string, val: string, current: string|null, setFn: (v: string|null)=>void) => {
    if (current === val) {
      setFn(null); // deselect
    } else {
      if (current === null && currentCount >= 5) {
        setShake(true);
        setTimeout(() => setShake(false), 400);
        return;
      }
      setFn(val);
    }
  };

  const [saving, setSaving] = useState(false);
  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setLocation("/dashboard");
    }, 1500);
  };

  return (
    <AppShell pageTitle="Tag Trade">
      {/* Context Bar */}
      <div className="sticky top-14 z-20 bg-card border-b border-white/5 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-mono text-lg font-bold">{trade.symbol}</span>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${trade.direction==='BUY'?'bg-profit/10 text-profit':'bg-loss/10 text-loss'}`}>{trade.direction}</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground">{trade.quantity} qty</span>
              <span className="font-mono text-sm text-foreground ml-2">₹{trade.price.toFixed(2)}</span>
              <span className="font-mono text-sm text-muted-foreground ml-2">{trade.time}</span>
            </div>
          </div>
          <div className="px-3 py-1 rounded bg-warning/10 border border-warning/30 text-warning text-xs font-mono uppercase tracking-wider">
            Pending Entry Tag
          </div>
        </div>
      </div>

      {/* Pip Counter */}
      <div className="bg-background border-b border-white/5 px-6 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Tags</span>
            <div className={`flex gap-1.5 ${shake ? 'animate-[shake_0.4s_ease-in-out]' : ''}`}>
              {[...Array(5)].map((_, i) => {
                const filled = i < currentCount;
                const isOver = currentCount >= 5 && !filled;
                return (
                  <div key={i} className={`w-2.5 h-2.5 rounded-full border transition-all ${
                    filled ? 'bg-primary border-primary' : 
                    isOver ? 'bg-loss border-loss animate-pulse' : 'border-white/20 bg-transparent'
                  }`} />
                );
              })}
            </div>
            <span className="font-mono text-xs text-muted-foreground">{currentCount} / 5 tags</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <div className="w-6 h-6 rounded-full bg-warning/20 border border-warning text-warning flex items-center justify-center">A</div>
            <div className="w-8 h-px bg-white/10" />
            <div className="w-6 h-6 rounded-full border border-white/20 text-muted-foreground flex items-center justify-center">M</div>
            <div className="w-8 h-px bg-white/10" />
            <div className="w-6 h-6 rounded-full border border-white/20 text-muted-foreground flex items-center justify-center">B</div>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto space-y-12 pb-32">
        {/* AFTER ENTRY */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-warning" />
              <h2 className="font-mono text-xs uppercase tracking-widest text-warning">After Entry</h2>
            </div>
            <div className="flex-1 h-px bg-white/5" />
            <div className="px-2 py-0.5 rounded bg-warning/10 text-warning text-[10px] font-mono uppercase">Tag Immediately</div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {/* Direction */}
            <div className={`bg-card rounded-xl p-5 border border-white/5 relative transition-all ${dir ? 'border-l-4 border-l-primary' : ''}`}>
              <div className="absolute top-4 right-4 text-xs font-mono text-white/10">01</div>
              <h3 className="font-medium mb-1">Direction</h3>
              <p className="text-xs text-muted-foreground mb-4">Always tag this first</p>
              <div className="flex flex-wrap gap-2">
                <button 
                  onClick={() => handleSingleSelect('dir', 'Long', dir, setDir)}
                  className={`px-3 py-1.5 rounded-md text-sm transition-all border active:scale-95 ${
                  dir === 'Long' ? 'bg-primary/10 border-primary text-primary' : 'bg-transparent border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20'
                }`}>Long</button>
                <button 
                  onClick={() => handleSingleSelect('dir', 'Short', dir, setDir)}
                  className={`px-3 py-1.5 rounded-md text-sm transition-all border active:scale-95 ${
                  dir === 'Short' ? 'bg-loss/10 border-loss text-loss' : 'bg-transparent border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20'
                }`}>Short</button>
              </div>
            </div>

            {/* Strategy */}
            <div className={`bg-card rounded-xl p-5 border border-white/5 relative transition-all ${strat ? 'border-l-4 border-l-info' : ''}`}>
              <div className="absolute top-4 right-4 text-xs font-mono text-white/10">02</div>
              <h3 className="font-medium mb-1">Strategy</h3>
              <p className="text-xs text-muted-foreground mb-4">What setup triggered this</p>
              <div className="flex flex-wrap gap-2">
                {['Breakout','Pullback','Price action','Reversal'].map(s => (
                  <button 
                    key={s} onClick={() => handleSingleSelect('strat', s, strat, setStrat)}
                    className={`px-3 py-1.5 rounded-md text-sm transition-all border active:scale-95 ${
                    strat === s ? 'bg-info/10 border-info text-info' : 'bg-transparent border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20'
                  }`}>{s}</button>
                ))}
              </div>
            </div>

            {/* Context */}
            <div className={`bg-card rounded-xl p-5 border border-white/5 relative transition-all ${ctx ? 'border-l-4 border-l-violet' : ''}`}>
              <div className="absolute top-4 right-4 text-xs font-mono text-white/10">03</div>
              <h3 className="font-medium mb-1">Market Context</h3>
              <p className="text-xs text-muted-foreground mb-4">Environment you traded in</p>
              <div className="flex flex-wrap gap-2">
                {['Trending','Range','High vol','Expiry','News'].map(c => (
                  <button 
                    key={c} onClick={() => handleSingleSelect('ctx', c, ctx, setCtx)}
                    className={`px-3 py-1.5 rounded-md text-sm transition-all border active:scale-95 ${
                    ctx === c ? 'bg-violet/10 border-violet text-violet' : 'bg-transparent border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20'
                  }`}>{c}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-white/5 space-y-8 mt-6">
            <div>
              <h3 className="font-medium mb-4">Emotional State</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  {name:'Confident', c:'profit'},{name:'Calm', c:'profit'},
                  {name:'Anxious', c:'warning'},{name:'Fearful', c:'warning'},
                  {name:'Greedy', c:'loss'},{name:'FOMO', c:'loss'},{name:'Revenge Trade', c:'loss'}
                ].map(emo => {
                  const sel = emotions.includes(emo.name);
                  const colorClass = emo.c === 'profit' ? 'primary' : emo.c === 'warning' ? 'warning' : 'loss';
                  // use raw hex for inline style since tailwind dynamic classes can be tricky
                  const hex = emo.c === 'profit' ? '#00c896' : emo.c === 'warning' ? '#f09c38' : '#e8455a';
                  
                  return (
                    <button 
                      key={emo.name} onClick={() => handleEmotionToggle(emo.name)}
                      className={`px-4 py-2 rounded-md text-sm transition-all border active:scale-95`}
                      style={{
                        backgroundColor: sel ? `${hex}1a` : 'transparent',
                        borderColor: sel ? hex : 'rgba(255,255,255,0.1)',
                        color: sel ? hex : '#8b9ab0'
                      }}
                    >
                      {emo.name}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-medium">Mental State Readout</h3>
              {[
                {k:'conf', label:'Confidence', color:'#00c896'},
                {k:'str', label:'Stress', color:'#e8455a'},
                {k:'foc', label:'Focus', color:'#3b8bfa'},
                {k:'mar', label:'Market Clarity', color:'#f09c38'},
                {k:'pat', label:'Patience', color:'#a07cfa'}
              ].map(slider => (
                <div key={slider.k} className="flex items-center gap-4">
                  <div className="w-[110px] text-sm text-muted-foreground">{slider.label}</div>
                  <div className="flex-1 relative h-4 flex items-center group">
                    <input 
                      type="range" min="1" max="10" 
                      value={sliders[slider.k as keyof typeof sliders]} 
                      onChange={(e) => setSliders({...sliders, [slider.k]: parseInt(e.target.value)})}
                      className="w-full absolute opacity-0 inset-0 cursor-pointer z-10"
                    />
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full" 
                        style={{ 
                          width: `${(sliders[slider.k as keyof typeof sliders]/10)*100}%`,
                          backgroundColor: slider.color 
                        }} 
                      />
                    </div>
                    <div 
                      className="absolute w-4 h-4 rounded-full shadow-lg transition-transform group-hover:scale-110"
                      style={{
                        left: `calc(${(sliders[slider.k as keyof typeof sliders]/10)*100}% - 8px)`,
                        backgroundColor: slider.color,
                        boxShadow: `0 0 10px ${slider.color}80`
                      }}
                    />
                  </div>
                  <div className="w-10 text-right font-mono font-bold" style={{color: slider.color}}>
                    {sliders[slider.k as keyof typeof sliders]}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-medium mb-3">Your Thought</h3>
              <textarea 
                className="w-full bg-popover border border-white/10 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all min-h-[72px]"
                placeholder="Why are you entering? What's your thesis?"
              />
            </div>
          </div>
        </section>

        {/* AFTER CLOSE LOCKED */}
        <section className="space-y-6 opacity-40 grayscale pointer-events-none">
           <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-violet" />
              <h2 className="font-mono text-xs uppercase tracking-widest text-violet">After Close</h2>
            </div>
            <div className="flex-1 h-px bg-white/5" />
            <div className="px-2 py-0.5 rounded bg-violet/10 text-violet text-[10px] font-mono uppercase border border-violet/30">🔒 Unlocks on trade close</div>
          </div>
          <p className="text-sm text-muted-foreground">Complete these tags once you exit the position to lock the final node.</p>

          <div className="grid md:grid-cols-3 gap-4">
            {['Execution', 'Result Quality', 'Outcome'].map((cat,i) => (
              <div key={cat} className="bg-card rounded-xl p-5 border border-white/5 relative">
                <div className="absolute top-4 right-4 text-xs font-mono text-white/10">0{4+i}</div>
                <h3 className="font-medium mb-4">{cat}</h3>
                <div className="flex flex-wrap gap-2">
                  <div className="w-16 h-6 bg-white/5 rounded" />
                  <div className="w-24 h-6 bg-white/5 rounded" />
                  <div className="w-20 h-6 bg-white/5 rounded" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Summary Strip & Footer */}
      <div className="fixed bottom-0 left-16 right-0 z-30">
        <div className="bg-card border-t border-white/5 px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap max-w-2xl">
            {currentCount === 0 && <span className="text-sm italic text-muted-foreground">No tags selected</span>}
            {dir && <span className="px-2 py-0.5 text-[10px] rounded bg-white/10 text-white font-mono uppercase">{dir}</span>}
            {strat && <span className="px-2 py-0.5 text-[10px] rounded bg-white/10 text-white font-mono uppercase">{strat}</span>}
            {ctx && <span className="px-2 py-0.5 text-[10px] rounded bg-white/10 text-white font-mono uppercase">{ctx}</span>}
            {emotions.map(e => <span key={e} className="px-2 py-0.5 text-[10px] rounded bg-white/10 text-white font-mono uppercase">{e}</span>)}
          </div>
          <div className="text-[10px] font-mono text-muted-foreground/50 uppercase">Max 5 · 6 categories · No exceptions</div>
        </div>
        <div className="bg-background border-t border-white/5 px-6 py-4 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Entry node · Trade will become Active after saving
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2 rounded-md font-medium text-sm text-muted-foreground hover:text-foreground">Cancel</button>
            <button 
              disabled={currentCount === 0 || saving}
              onClick={handleSave}
              className="w-40 px-6 py-2 rounded-md font-medium text-sm bg-primary text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-all"
            >
              {saving ? "✓ Saved!" : "Save Entry Node"}
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
