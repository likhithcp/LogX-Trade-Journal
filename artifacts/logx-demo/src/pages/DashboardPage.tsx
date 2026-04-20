import AppShell from "@/components/AppShell";
import { SEED } from "@/data/seed";
import EquityCurve from "@/components/EquityCurve";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const { kpis, pendingTrades, completedTrades } = SEED;
  const insightAlerts = SEED.insights.insightAlerts;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.04 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } }
  };

  return (
    <AppShell pageTitle="Dashboard">
      <motion.div 
        className="p-6 max-w-7xl mx-auto space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Date Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl mb-1">Monday, 20 Jan 2025</h1>
            <div className="text-sm text-muted-foreground">
              NSE · Market: 09:15 – 15:30 IST · <span className="text-warning font-mono">{kpis.pendingCount} pending tags</span>
            </div>
          </div>
          <div className="flex bg-card rounded-md border border-white/10 p-1">
            <button className="px-4 py-1.5 text-sm font-medium rounded bg-[rgba(0,200,150,0.1)] border border-[#00c896]/30 text-[#00c896]">Today</button>
            <button className="px-4 py-1.5 text-sm font-medium rounded text-muted-foreground hover:text-foreground transition-colors">This Week</button>
            <button className="px-4 py-1.5 text-sm font-medium rounded text-muted-foreground hover:text-foreground transition-colors">This Month</button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <motion.div variants={itemVariants} className="bg-card border-x border-b border-t-2 border-x-white/[0.08] border-b-white/[0.08] border-t-profit rounded-xl p-4 flex flex-col justify-between h-28 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-profit/5 to-transparent opacity-50" />
            <div className="text-sm text-muted-foreground relative z-10">Net P&L Today</div>
            <div className="relative z-10">
              <div className="font-mono text-2xl font-bold text-profit">{kpis.netPnlToday}</div>
              <div className="text-xs text-profit opacity-80 mt-1">▲ 1.6% of capital</div>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="bg-card border-x border-b border-t-2 border-x-white/[0.08] border-b-white/[0.08] border-t-info rounded-xl p-4 flex flex-col justify-between h-28 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-info/5 to-transparent opacity-50" />
            <div className="text-sm text-muted-foreground relative z-10">Win Rate (30d)</div>
            <div className="relative z-10">
              <div className="font-mono text-2xl font-bold text-info">{kpis.winRate}</div>
              <div className="text-xs text-info opacity-80 mt-1">▲ +4% vs prev month</div>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="bg-card border-x border-b border-t-2 border-x-white/[0.08] border-b-white/[0.08] border-t-warning rounded-xl p-4 flex flex-col justify-between h-28 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-warning/5 to-transparent opacity-50" />
            <div className="text-sm text-muted-foreground relative z-10">Avg R:R Ratio</div>
            <div className="relative z-10">
              <div className="font-mono text-2xl font-bold text-warning">{kpis.rrRatio}</div>
              <div className="text-xs text-muted-foreground mt-1 opacity-0">.</div>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="bg-card border-x border-b border-t-2 border-x-white/[0.08] border-b-white/[0.08] border-t-loss rounded-xl p-4 flex flex-col justify-between h-28 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-loss/5 to-transparent opacity-50" />
            <div className="text-sm text-muted-foreground relative z-10">Max Drawdown</div>
            <div className="relative z-10">
              <div className="font-mono text-2xl font-bold text-loss">{kpis.maxDrawdown}</div>
              <div className="text-xs text-muted-foreground mt-1 opacity-0">.</div>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="bg-card border-x border-b border-t-2 border-x-white/[0.08] border-b-white/[0.08] border-t-violet rounded-xl p-4 flex flex-col justify-between h-28 relative overflow-hidden col-span-2 md:col-span-1">
             <div className="absolute inset-0 bg-gradient-to-b from-violet/5 to-transparent opacity-50" />
            <div className="text-sm text-muted-foreground relative z-10">Pending Tags</div>
            <div className="relative z-10">
              <div className="font-mono text-2xl font-bold text-violet">{kpis.pendingCount}</div>
              <div className="text-xs text-violet opacity-80 mt-1">Clear before market close</div>
            </div>
          </motion.div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          
          {/* Left Col */}
          <div className="space-y-6">
            {/* Equity Curve */}
            <motion.div variants={itemVariants} className="bg-card border border-white/5 rounded-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-medium text-lg">Equity Curve · Jan 2025</h2>
                <div className="font-mono text-profit font-bold">+₹21,850</div>
              </div>
              <EquityCurve data={[5200, 5200, 7960, 7960, 9100, 9100, 13100, 13100, 12200, 15200, 16600, 18900, 17600, 17600, 21850]} height={140} />
            </motion.div>

            {/* Trade Log */}
            <motion.div variants={itemVariants} className="bg-card border border-white/5 rounded-xl overflow-hidden">
              <div className="flex justify-between items-center p-4 border-b border-white/5">
                <h2 className="font-medium">Trade Log · Today</h2>
                <Link href="/journal" className="text-sm text-primary hover:underline">View All →</Link>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground">Symbol</th>
                    <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground hidden sm:table-cell">Tags</th>
                    <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground">Entry / Exit</th>
                    <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground text-right">P&L</th>
                    <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {completedTrades.slice(0, 3).map((trade, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-7 h-7 rounded flex items-center justify-center font-mono text-[10px] font-bold ${trade.direction === 'BUY' ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
                            {trade.symbol.slice(0, 2)}
                          </div>
                          <div>
                            <div className="font-bold text-sm">{trade.symbol}</div>
                            <div className="font-mono text-xs text-muted-foreground">{trade.time}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden sm:table-cell">
                        <div className="flex gap-1.5 flex-wrap">
                          {trade.tags.map(tag => (
                            <span key={tag} className="px-1.5 py-0.5 rounded border border-white/10 text-xs text-muted-foreground bg-white/5">{tag}</span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 font-mono text-xs text-muted-foreground">
                        {trade.entry.toFixed(2)}<br/>{trade.exit.toFixed(2)}
                      </td>
                      <td className={`p-4 text-right font-mono font-bold text-sm ${trade.pnl >= 0 ? 'text-profit' : 'text-loss'}`}>
                        {trade.pnl >= 0 ? '+' : ''}₹{Math.abs(trade.pnl)}
                      </td>
                      <td className="p-4 text-right">
                        <Link href="/journey" className="inline-block px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100">
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>

          {/* Right Col */}
          <div className="space-y-6">
            
            {/* Pending Queue */}
            <motion.div variants={itemVariants} className="bg-card border border-white/5 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-medium">Pending Queue</h2>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-warning animate-pulse" />
                  <span className="px-1.5 py-0.5 rounded bg-warning/20 text-warning font-mono text-xs">3</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="font-mono text-[10px] uppercase text-warning tracking-wider">Waiting for Entry Mindset</div>
                
                {pendingTrades.filter(t => t.status === 'pending_entry').map(trade => (
                  <div key={trade.id} className="relative p-3 rounded-lg border border-white/5 bg-white/[0.02] border-l-4 border-l-warning hover:translate-x-[2px] hover:border-white/10 transition-all group">
                    <div className="font-mono font-bold text-sm mb-1">{trade.symbol}</div>
                    <div className="font-mono text-xs text-muted-foreground mb-3">
                      {trade.direction} · {trade.quantity} qty · ₹{trade.price.toFixed(2)}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-warning/80 font-mono text-[10px]">
                        <div className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse" /> {trade.minutesAgo} min ago
                      </div>
                      <Link href="/tag" className="text-xs font-medium text-primary hover:underline">
                        Tag Now →
                      </Link>
                    </div>
                  </div>
                ))}

                <div className="font-mono text-[10px] uppercase text-violet tracking-wider pt-2">Waiting for Exit Mindset</div>
                
                {pendingTrades.filter(t => t.status === 'pending_exit').map(trade => (
                  <div key={trade.id} className="relative p-3 rounded-lg border border-white/5 bg-white/[0.02] border-l-4 border-l-violet hover:translate-x-[2px] hover:border-white/10 transition-all group">
                    <div className="font-mono font-bold text-sm mb-1">{trade.symbol}</div>
                    <div className="font-mono text-xs text-muted-foreground mb-3">
                      {trade.direction} · {trade.quantity} qty · ₹{trade.price.toFixed(2)}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-violet/80 font-mono text-[10px]">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet animate-pulse" /> {trade.minutesAgo} min ago
                      </div>
                      <Link href="/tag" className="text-xs font-medium text-primary hover:underline">
                        Tag Now →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* AI Insights Mini */}
            <motion.div variants={itemVariants} className="bg-card border border-white/5 rounded-xl p-5 space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-medium text-primary flex items-center gap-2">✦ AI Insights</h2>
                <Link href="/insights" className="text-xs text-muted-foreground hover:text-foreground">View All →</Link>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-lg border border-white/5 border-l-2 border-l-profit bg-white/[0.02]">
                   <div className="flex gap-2 items-start">
                     <span className="text-sm">{insightAlerts[0].icon}</span>
                     <div>
                       <div className="font-medium text-sm mb-1">{insightAlerts[0].title}</div>
                       <div className="text-xs text-muted-foreground leading-snug">{insightAlerts[0].body}</div>
                     </div>
                   </div>
                </div>
                <div className="p-3 rounded-lg border border-white/5 border-l-2 border-l-loss bg-white/[0.02]">
                   <div className="flex gap-2 items-start">
                     <span className="text-sm">{insightAlerts[2].icon}</span>
                     <div>
                       <div className="font-medium text-sm mb-1">{insightAlerts[2].title}</div>
                       <div className="text-xs text-muted-foreground leading-snug">{insightAlerts[2].body}</div>
                     </div>
                   </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div variants={itemVariants} className="bg-card border border-white/5 rounded-xl p-5">
            <h2 className="font-medium mb-4">Daily P&L · Jan 2025</h2>
            <div className="grid grid-cols-7 gap-1">
              {/* Dummy heatmap data */}
              {[...Array(21)].map((_, i) => {
                const isLoss = i === 4 || i === 8 || i === 11 || i === 13;
                const isProfit = i === 1 || i === 2 || i === 6 || i === 9 || i === 10 || i === 14 || i === 16 || i === 17 || i === 19;
                const isToday = i === 19;
                return (
                  <div 
                    key={i} 
                    className={`aspect-square rounded-sm border ${
                      isToday ? 'border-primary' : 'border-transparent'
                    } ${
                      isProfit ? 'bg-profit/40' : isLoss ? 'bg-loss/40' : 'bg-white/5'
                    }`}
                  />
                );
              })}
            </div>
            <div className="flex justify-between font-mono text-[10px] text-muted-foreground mt-2 px-1">
               <span>Mon</span><span>Wed</span><span>Fri</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-card border border-white/5 rounded-xl p-5">
            <h2 className="font-medium mb-4">Strategy Performance</h2>
            <div className="space-y-4">
              {[
                { name: 'Breakout', rate: 78, color: 'bg-profit' },
                { name: 'Momentum', rate: 65, color: 'bg-info' },
                { name: 'Range', rate: 50, color: 'bg-white/20' },
                { name: 'Reversal', rate: 44, color: 'bg-warning' },
              ].map(strat => (
                <div key={strat.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span>{strat.name}</span>
                    <span className="font-mono">{strat.rate}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
                    <div className={`h-full ${strat.color}`} style={{ width: `${strat.rate}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-card border border-white/5 rounded-xl p-5 flex flex-col">
            <h2 className="font-medium mb-4">Today's Notes</h2>
            <p className="font-serif italic text-muted-foreground leading-relaxed flex-1">
              "Market showed clear trend bias. Focused on breakouts only. Avoided reversal setups after 1 PM."
            </p>
            <div className="flex gap-2 mt-4">
               <span className="px-2 py-1 rounded bg-profit/10 text-profit text-xs border border-profit/20">Focused</span>
               <span className="px-2 py-1 rounded bg-profit/10 text-profit text-xs border border-profit/20">Disciplined</span>
            </div>
          </motion.div>
        </div>

      </motion.div>
    </AppShell>
  );
}
