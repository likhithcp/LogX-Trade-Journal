export const SEED = {
  pendingTrades: [
    { id: "t001", symbol: "NIFTY 23300 CE", direction: "BUY", quantity: 50, price: 156.00, status: "pending_entry", time: "09:32 AM", minutesAgo: 12 },
    { id: "t002", symbol: "HDFC BANK", direction: "BUY", quantity: 20, price: 1642.50, status: "pending_entry", time: "10:05 AM", minutesAgo: 45 },
    { id: "t003", symbol: "TATASTEEL", direction: "SELL", quantity: 100, price: 142.80, status: "pending_exit", time: "11:48 AM", minutesAgo: 8 }
  ],
  completedTrades: [
    { id:"c001", symbol:"NIFTY 23200 CE", direction:"BUY", qty:50, entry:142.50, exit:198.00, pnl:2775, date:"20 Jan", time:"09:18 AM", tags:["Confident","Breakout"], status:"complete" },
    { id:"c002", symbol:"BANKNIFTY 48500 PE", direction:"BUY", qty:75, entry:88.00, exit:61.00, pnl:-2025, date:"20 Jan", time:"10:42 AM", tags:["Anxious","FOMO"], status:"complete" },
    { id:"c003", symbol:"RELIANCE 1480 CE", direction:"BUY", qty:100, entry:34.20, exit:51.80, pnl:1760, date:"20 Jan", time:"11:15 AM", tags:["Momentum","Calm"], status:"complete" },
    { id:"c004", symbol:"NIFTY 23100 PE", direction:"BUY", qty:50, entry:210.00, exit:290.00, pnl:4000, date:"18 Jan", time:"09:20 AM", tags:["Confident","Breakout"], status:"complete" },
    { id:"c005", symbol:"BANKNIFTY 48000 CE", direction:"BUY", qty:50, entry:175.00, exit:148.00, pnl:-1350, date:"18 Jan", time:"11:00 AM", tags:["Fearful","Reversal"], status:"complete" },
    { id:"c006", symbol:"TATASTEEL", direction:"BUY", qty:200, entry:138.50, exit:144.20, pnl:1140, date:"17 Jan", time:"09:45 AM", tags:["Calm","Trending"], status:"complete" },
    { id:"c007", symbol:"NIFTY 23000 CE", direction:"BUY", qty:75, entry:320.00, exit:410.00, pnl:6750, date:"17 Jan", time:"09:15 AM", tags:["Confident","Breakout"], status:"complete" },
    { id:"c008", symbol:"HDFC BANK 1640 PE", direction:"BUY", qty:50, entry:62.00, exit:44.00, pnl:-900, date:"16 Jan", time:"02:10 PM", tags:["Impulsive","Revenge"], status:"complete" },
    { id:"c009", symbol:"NIFTY 23200 PE", direction:"BUY", qty:50, entry:180.00, exit:240.00, pnl:3000, date:"15 Jan", time:"10:30 AM", tags:["Confident","Range"], status:"complete" },
    { id:"c010", symbol:"BANKNIFTY 48500 CE", direction:"BUY", qty:25, entry:290.00, exit:380.00, pnl:2250, date:"15 Jan", time:"09:22 AM", tags:["Calm","Breakout"], status:"complete" },
    { id:"c011", symbol:"RELIANCE", direction:"BUY", qty:100, entry:1388.00, exit:1402.00, pnl:1400, date:"14 Jan", time:"10:05 AM", tags:["Focused","Momentum"], status:"complete" },
    { id:"c012", symbol:"NIFTY 23400 CE", direction:"BUY", qty:50, entry:98.00, exit:72.00, pnl:-1300, date:"14 Jan", time:"01:45 PM", tags:["Overconfident","FOMO"], status:"complete" },
    { id:"c013", symbol:"BANKNIFTY 49000 PE", direction:"BUY", qty:50, entry:410.00, exit:520.00, pnl:5500, date:"13 Jan", time:"09:18 AM", tags:["Confident","Breakout"], status:"complete" },
    { id:"c014", symbol:"NIFTY 23000 PE", direction:"BUY", qty:75, entry:155.00, exit:135.00, pnl:-1500, date:"13 Jan", time:"02:30 PM", tags:["Stressed","Reversal"], status:"complete" },
    { id:"c015", symbol:"TATASTEEL", direction:"BUY", qty:300, entry:141.00, exit:146.50, pnl:1650, date:"10 Jan", time:"09:40 AM", tags:["Calm","Trending"], status:"complete" }
  ],
  journeyTrade: {
    id:"c007", symbol:"NIFTY 23000 CE", direction:"BUY",
    quantity:75, entry:320.00, exit:410.00, pnl:6750,
    date:"17 Jan 2025", openTime:"09:15 AM", closeTime:"11:42 AM",
    nodes: [
      {
        type:"entry", label:"Node A", time:"09:15 AM",
        tags:["Confident","Breakout","Trending"],
        sliders:{ Confidence:8, Stress:3, Focus:9, "Market Clarity":7, Patience:6 },
        note:"NIFTY opened strong above 22,980. Clean breakout above previous day high with high volume. VWAP holding as support. Entered with full conviction."
      },
      {
        type:"mid", label:"M₁", time:"10:20 AM",
        tags:["Calm","Breakout"],
        sliders:{ Confidence:8, Stress:2, Focus:9, "Market Clarity":8, Patience:8 },
        note:"Trade moving well. Up 55 points. No urge to exit early. Holding for target."
      },
      {
        type:"exit", label:"Node B", time:"11:42 AM",
        tags:["Target Hit","Followed Plan","Perfect exit"],
        sliders:{ Confidence:9, Stress:2, Focus:9, "Market Clarity":9, Patience:9 },
        note:"Hit full target at 410. Exited cleanly. No second guessing. Best trade of the week."
      }
    ]
  },
  insights: {
    completedCount: 15,
    winRateByTag: [
      { tag:"Confident", wins:7, total:9, rate:78, pnl:"+₹24,275", pearson:0.62 },
      { tag:"Calm", wins:4, total:5, rate:80, pnl:"+₹6,940", pearson:0.58 },
      { tag:"Breakout", wins:5, total:7, rate:71, pnl:"+₹21,275", pearson:0.54 },
      { tag:"Momentum", wins:2, total:3, rate:67, pnl:"+₹3,160", pearson:0.41 },
      { tag:"Anxious", wins:1, total:3, rate:33, pnl:"-₹1,265", pearson:-0.38 },
      { tag:"FOMO", wins:0, total:2, rate:22, pnl:"-₹3,325", pearson:-0.55 },
      { tag:"Impulsive", wins:0, total:2, rate:0, pnl:"-₹2,200", pearson:-0.62 },
      { tag:"Reversal", wins:1, total:3, rate:33, pnl:"-₹1,800", pearson:-0.41 }
    ],
    sliderCorrelations: [
      { dim:"Confidence", color:"#00c896", r: 0.62 },
      { dim:"Stress", color:"#e8455a", r:-0.58 },
      { dim:"Focus", color:"#3b8bfa", r: 0.51 },
      { dim:"Market Clarity", color:"#f09c38", r: 0.44 },
      { dim:"Patience", color:"#a07cfa", r: 0.38 }
    ],
    bestState:  { Confidence:8.4, Stress:2.2, Focus:8.8, "Market Clarity":7.6, Patience:8.1 },
    worstState: { Confidence:4.1, Stress:7.8, Focus:4.4, "Market Clarity":3.9, Patience:2.8 },
    insightAlerts: [
      { type:"profit", icon:"📈", title:"Breakout + High Confidence = 78% win rate", body:"Your Breakout trades win 78% when Confidence ≥ 7 and market opens above VWAP.", meta:"Based on 9 trades · last 60 days" },
      { type:"warning", icon:"⚠️", title:"Post 1PM reversals cost you 2.4×", body:"You lose 2.4× more on reversal setups entered after 1:00 PM. Consider avoiding them.", meta:"Based on 6 trades · last 60 days" },
      { type:"loss", icon:"🧠", title:"FOMO state → avg −₹1,662 per trade", body:"Every trade tagged FOMO has been a loss. This mental state is your biggest liability.", meta:"Based on 4 trades · last 60 days" }
    ]
  },
  kpis: {
    netPnlToday: "+₹8,240",
    netPnlSign: "profit",
    winRate: "67%",
    rrRatio: "1 : 2.4",
    maxDrawdown: "-₹4,100",
    pendingCount: 3
  }
};
