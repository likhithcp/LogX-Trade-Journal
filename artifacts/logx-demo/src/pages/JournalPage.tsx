import React from "react";
import AppShell from "@/components/AppShell";
import { SEED } from "@/data/seed";
import { Link } from "wouter";

export default function JournalPage() {
  const { completedTrades } = SEED;

  // Group by date
  const grouped = completedTrades.reduce((acc, trade) => {
    if (!acc[trade.date]) acc[trade.date] = [];
    acc[trade.date].push(trade);
    return acc;
  }, {} as Record<string, typeof completedTrades>);

  return (
    <AppShell pageTitle="Journal">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl mb-2">Trade Journal · Jan 2025</h1>
            <div className="flex gap-3">
              <span className="px-2 py-1 rounded bg-profit/10 text-profit text-xs font-mono">15 complete</span>
              <span className="px-2 py-1 rounded bg-info/10 text-info text-xs font-mono">1 active</span>
              <span className="px-2 py-1 rounded bg-warning/10 text-warning text-xs font-mono">3 pending</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input type="text" placeholder="Jan 2025" className="bg-white/5 border border-white/10 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-primary w-32" readOnly />
            <button className="bg-white/5 border border-white/10 rounded-md px-3 py-1.5 text-sm hover:bg-white/10">All Symbols ▾</button>
            <button className="bg-white/5 border border-white/10 rounded-md px-3 py-1.5 text-sm hover:bg-white/10">All Status ▾</button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-card border border-white/5 rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground w-[25%]">Symbol</th>
                <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground w-[10%]">Direction</th>
                <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground w-[15%]">Entry / Exit</th>
                <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground w-[15%]">P&L</th>
                <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground w-[25%]">Tags</th>
                <th className="p-4 font-mono text-[10px] uppercase text-muted-foreground w-[10%] text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(grouped).map(([date, trades]) => (
                <React.Fragment key={date}>
                  {/* Date Separator */}
                  <tr>
                    <td colSpan={6} className="bg-background/50 border-b border-white/5 py-2 px-4">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-muted-foreground tracking-wider">{date}</span>
                        <div className="flex-1 h-px bg-white/5" />
                      </div>
                    </td>
                  </tr>
                  
                  {trades.map((trade) => (
                    <tr key={trade.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-md flex items-center justify-center font-mono text-xs font-bold ${trade.direction === 'BUY' ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
                            {trade.symbol.slice(0, 2)}
                          </div>
                          <div>
                            <div className="font-bold text-sm">{trade.symbol}</div>
                            <div className="font-mono text-xs text-muted-foreground">{trade.time}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                         <span className={`px-2 py-1 rounded text-[10px] font-mono font-bold tracking-wider ${trade.direction === 'BUY' ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
                           {trade.direction}
                         </span>
                      </td>
                      <td className="p-4 font-mono text-xs text-muted-foreground">
                        {trade.entry.toFixed(2)}<br/>{trade.exit.toFixed(2)}
                      </td>
                      <td className={`p-4 font-mono font-bold text-sm ${trade.pnl >= 0 ? 'text-[#00c896]' : 'text-[#e8455a]'}`}>
                        {trade.pnl >= 0 ? '+' : '-'}₹{Math.abs(trade.pnl).toLocaleString()}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-1.5 flex-wrap">
                          {trade.tags.slice(0,2).map(tag => (
                            <span key={tag} className="px-2 py-0.5 rounded border border-white/10 text-xs text-muted-foreground bg-white/5">{tag}</span>
                          ))}
                          {trade.tags.length > 2 && (
                            <span className="px-2 py-0.5 rounded border border-white/10 text-xs text-muted-foreground bg-white/5">+{trade.tags.length-2}</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <Link href="/journey" className="inline-block px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100">
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
