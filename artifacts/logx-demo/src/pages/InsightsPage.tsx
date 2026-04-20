import AppShell from "@/components/AppShell";
import { SEED } from "@/data/seed";
import RadarChart from "@/components/RadarChart";
import ScatterPlot from "@/components/ScatterPlot";

export default function InsightsPage() {
  const { insights } = SEED;

  const radarLabels = ["Confidence", "Stress", "Focus", "Market Clarity", "Patience"];
  const radarLabelColors = ["#00c896", "#e8455a", "#3b8bfa", "#f09c38", "#a07cfa"];
  
  const bVals = [
    insights.bestState.Confidence/10,
    insights.bestState.Stress/10,
    insights.bestState.Focus/10,
    insights.bestState["Market Clarity"]/10,
    insights.bestState.Patience/10,
  ];

  const wVals = [
    insights.worstState.Confidence/10,
    insights.worstState.Stress/10,
    insights.worstState.Focus/10,
    insights.worstState["Market Clarity"]/10,
    insights.worstState.Patience/10,
  ];

  const scatterData = [
    {x:8, y:2775}, {x:3, y:-2025}, {x:7, y:1760}, {x:8, y:4000},
    {x:4, y:-1350}, {x:7, y:1140}, {x:8, y:6750}, {x:3, y:-900}
  ];

  return (
    <AppShell pageTitle="Insights">
      <div className="p-6 max-w-7xl mx-auto space-y-6 pb-20">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl mb-1">Insights</h1>
          <p className="text-muted-foreground">Based on {insights.completedCount} complete tagged trades</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          
          {/* Win Rate by Emotion */}
          <div className="bg-card border border-white/5 rounded-xl p-6">
            <h2 className="font-medium mb-6">Win Rate by Emotion Tag</h2>
            <div className="space-y-4">
              {insights.winRateByTag.map((row, i) => {
                const isGood = row.rate >= 50;
                const color = isGood ? 'bg-profit text-profit' : 'bg-loss text-loss';
                
                return (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-24 font-medium text-xs text-muted-foreground truncate">{row.tag}</div>
                    
                    <div className="flex-1 flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                        <div className={`h-full ${color.split(' ')[0]}`} style={{ width: `${row.rate}%` }} />
                      </div>
                      <div className={`w-10 font-mono font-bold text-xs text-right ${color.split(' ')[1]}`}>{row.rate}%</div>
                    </div>

                    <div className="w-16 font-mono text-xs text-right text-muted-foreground">{row.pnl}</div>
                    
                    <div className={`w-14 px-1.5 py-0.5 rounded text-[10px] font-mono text-center ${
                      row.pearson > 0 ? 'bg-profit/10 text-profit' : 'bg-loss/10 text-loss'
                    }`}>
                      {row.pearson > 0 ? '+' : ''}{row.pearson}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Correlations & Scatter */}
          <div className="space-y-6">
            <div className="bg-card border border-white/5 rounded-xl p-6">
               <h2 className="font-medium mb-6">Slider Correlation with P&L</h2>
               <div className="space-y-5">
                 {insights.sliderCorrelations.map(row => {
                   // Map r from [-1, 1] to a left/right bar
                   const isPos = row.r >= 0;
                   const width = Math.abs(row.r) * 50; // max 50% width from center
                   
                   return (
                     <div key={row.dim} className="flex items-center gap-4">
                       <div className="w-2 h-2 rounded-full" style={{backgroundColor: row.color}} />
                       <div className="w-28 text-xs text-muted-foreground truncate">{row.dim}</div>
                       
                       <div className="flex-1 relative h-1.5 bg-background rounded-full">
                         <div className="absolute top-0 bottom-0 w-px bg-white/20 left-1/2" />
                         {isPos ? (
                           <div className="absolute top-0 bottom-0 bg-profit rounded-r-full left-1/2" style={{width: `${width}%`}} />
                         ) : (
                           <div className="absolute top-0 bottom-0 bg-loss rounded-l-full right-1/2" style={{width: `${width}%`}} />
                         )}
                       </div>

                       <div className="w-12 px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-center text-muted-foreground">
                         {row.r > 0 ? '+' : ''}{row.r.toFixed(2)}
                       </div>
                     </div>
                   )
                 })}
               </div>
            </div>

            <div className="bg-card border border-white/5 rounded-xl p-6">
               <h2 className="font-medium mb-4">Confidence at Entry vs P&L</h2>
               <ScatterPlot data={scatterData} height={180} />
            </div>
          </div>
        </div>

        {/* Best vs Worst */}
        <div className="bg-card border border-white/5 rounded-xl p-6">
          <h2 className="font-medium mb-8 text-center text-xl font-serif">Mental Archetypes</h2>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <h3 className="font-medium text-profit mb-1">Your Best State</h3>
              <p className="text-xs text-muted-foreground mb-8">Top 20% trades by P&L</p>
              <RadarChart 
                data1={bVals} color1="#00c896" 
                labels={radarLabels} labelColors={radarLabelColors}
                width={260} height={260} animate={true}
              />
            </div>
            
            <div className="flex flex-col items-center">
              <h3 className="font-medium text-loss mb-1">Your Worst State</h3>
              <p className="text-xs text-muted-foreground mb-8">Bottom 20% trades by P&L</p>
              <RadarChart 
                data1={bVals} color1="#00c896" // draw best as dashed faint background context
                data2={wVals} color2="#e8455a" // draw worst strong
                labels={radarLabels} labelColors={radarLabelColors}
                width={260} height={260} animate={true}
              />
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="grid md:grid-cols-3 gap-6">
          {insights.insightAlerts.map((alert, i) => {
            const colors = {
              profit: 'border-l-profit bg-white/[0.02] text-profit',
              warning: 'border-l-warning bg-white/[0.02] text-warning',
              loss: 'border-l-loss bg-white/[0.02] text-loss'
            };
            const colClass = colors[alert.type as keyof typeof colors];

            return (
              <div key={i} className={`rounded-xl border border-white/5 border-l-[3px] p-5 flex flex-col ${colClass.split(' ')[0]} ${colClass.split(' ')[1]}`}>
                <div className="flex gap-3 mb-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-lg bg-${alert.type}/10`}>
                    {alert.icon}
                  </div>
                  <h3 className="font-bold text-sm text-foreground mt-1">{alert.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {alert.body}
                </p>
                <div className="mt-4 pt-4 border-t border-white/5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  {alert.meta}
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </AppShell>
  );
}
