import AppShell from "@/components/AppShell";
import { SEED } from "@/data/seed";
import { ArrowUp, ArrowDown, Circle } from "lucide-react";

export default function JourneyPage() {
  const { journeyTrade: t } = SEED;

  return (
    <AppShell pageTitle="Journey">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        
        {/* Trade Summary */}
        <div className="bg-card border border-white/5 rounded-xl p-6 flex flex-col md:flex-row justify-between md:items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-profit/10 to-transparent pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="font-mono text-2xl font-bold">{t.symbol}</h1>
              <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono uppercase tracking-wider text-white">Complete</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground font-mono">
              <span className="text-profit font-bold">{t.direction}</span>
              <span>·</span>
              <span>{t.quantity} qty</span>
              <span>·</span>
              <span>{t.date}</span>
              <span>·</span>
              <span>{t.openTime} – {t.closeTime}</span>
            </div>
          </div>

          <div className="text-right relative z-10">
            <div className="text-sm text-muted-foreground mb-1 uppercase tracking-widest text-[10px] font-mono">Final P&L</div>
            <div className="font-mono text-4xl font-bold text-profit">+{t.pnl.toLocaleString()}</div>
          </div>
        </div>

        {/* Timeline Visual */}
        <div className="bg-card border border-white/5 rounded-xl p-8">
          <h2 className="font-medium mb-12">Trade Journey · A → B</h2>
          
          <div className="relative max-w-3xl mx-auto pb-4 overflow-x-auto hide-scrollbar">
            {/* Connecting Lines */}
            <div className="absolute top-5 left-[10%] right-[10%] h-px bg-white/10" />

            <div className="flex justify-between min-w-[500px]">
              {t.nodes.map((node, i) => {
                const isEntry = node.type === 'entry';
                const isMid = node.type === 'mid';
                const color = isEntry ? 'warning' : isMid ? 'info' : 'profit';
                const colorClass = `text-${color}`;
                const bgClass = `bg-${color}/10`;
                const borderClass = `border-${color}`;

                return (
                  <div key={i} className="flex flex-col items-center relative z-10 w-1/3">
                    {/* Circle Node */}
                    <div className={`w-10 h-10 rounded-full border-2 ${borderClass} ${bgClass} flex items-center justify-center mb-4 ${colorClass} shadow-[0_0_15px_rgba(0,0,0,0.5)]`}>
                      {isEntry ? <ArrowUp className="w-5 h-5" /> : 
                       isMid ? <Circle className="w-3 h-3 fill-current" /> : 
                       <ArrowDown className="w-5 h-5" />}
                    </div>
                    
                    <div className="text-center space-y-1">
                      <div className="font-mono text-sm font-bold">{node.time}</div>
                      <div className="text-xs text-muted-foreground">{node.type === 'entry' ? 'Entry · Node A' : node.type === 'mid' ? 'Mid-point · M₁' : 'Exit · Node B'}</div>
                      <div className={`text-[10px] font-mono uppercase mt-2 ${colorClass}`}>{node.tags[0]}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Node Detail Panels */}
        <div className="grid md:grid-cols-3 gap-6">
          {t.nodes.map((node, i) => {
            const isEntry = node.type === 'entry';
            const isMid = node.type === 'mid';
            const color = isEntry ? 'text-warning' : isMid ? 'text-info' : 'text-profit';

            const sliderConfig = [
              {k:'Confidence', color:'#00c896'},
              {k:'Stress', color:'#e8455a'},
              {k:'Focus', color:'#3b8bfa'},
              {k:'Market Clarity', color:'#f09c38'},
              {k:'Patience', color:'#a07cfa'}
            ];

            return (
              <div key={i} className="bg-card border border-white/5 rounded-xl p-6 space-y-6 flex flex-col">
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <div className={`font-medium ${color}`}>{node.label}</div>
                  <div className="font-mono text-xs text-muted-foreground">{node.time}</div>
                </div>

                <div className="space-y-3">
                  {sliderConfig.map(s => {
                    const val = node.sliders[s.k as keyof typeof node.sliders];
                    return (
                      <div key={s.k} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full" style={{backgroundColor: s.color}} />
                        <div className="w-20 text-[10px] text-muted-foreground uppercase tracking-wider">{s.k}</div>
                        <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full" style={{width: `${(val/10)*100}%`, backgroundColor: s.color}} />
                        </div>
                        <div className="w-4 text-right font-mono text-xs font-bold" style={{color: s.color}}>{val}</div>
                      </div>
                    )
                  })}
                </div>

                <div className="h-px bg-white/5 my-2" />

                <p className="font-serif italic text-muted-foreground leading-relaxed flex-1 text-sm">
                  "{node.note}"
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {node.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded border border-white/10 text-[10px] text-muted-foreground bg-white/5 uppercase tracking-wider">{tag}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </AppShell>
  );
}
