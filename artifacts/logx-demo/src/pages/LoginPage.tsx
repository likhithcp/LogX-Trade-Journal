import { Link, useLocation } from "wouter";
import { Eye, EyeOff } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { useState, useRef, useEffect } from "react";
import { SEED } from "@/data/seed";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;
    let start = Date.now();

    const draw = () => {
      const now = Date.now();
      const t = (now - start) / 6000; // 6s loop
      // Map t to a ping-pong value between 0 and 1
      const progress = (Math.sin(t * Math.PI * 2) + 1) / 2;

      ctx.clearRect(0, 0, 200, 200);
      const center = 100;
      const radius = 80;
      const axes = 5;

      // Grid
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      [0.3, 0.6, 1].forEach(scale => {
        ctx.beginPath();
        for(let i=0; i<axes; i++){
          const angle = (Math.PI*2/axes)*i - Math.PI/2;
          const x = center + radius*scale*Math.cos(angle);
          const y = center + radius*scale*Math.sin(angle);
          if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
        }
        ctx.closePath();
        ctx.stroke();
      });

      // Axes lines
      ctx.beginPath();
      for(let i=0; i<axes; i++){
        const angle = (Math.PI*2/axes)*i - Math.PI/2;
        ctx.moveTo(center, center);
        ctx.lineTo(center + radius*Math.cos(angle), center + radius*Math.sin(angle));
      }
      ctx.stroke();

      // Interpolate values
      const bVals = Object.values(SEED.insights.bestState);
      const wVals = Object.values(SEED.insights.worstState);
      
      ctx.beginPath();
      for(let i=0; i<axes; i++){
        const angle = (Math.PI*2/axes)*i - Math.PI/2;
        const val = bVals[i]*progress + wVals[i]*(1-progress);
        const r = radius * (val/10);
        const x = center + r*Math.cos(angle);
        const y = center + r*Math.sin(angle);
        if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.closePath();
      
      ctx.fillStyle = 'rgba(0,200,150,0.15)';
      ctx.fill();
      ctx.strokeStyle = '#00c896';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      frameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/dashboard");
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans">
      {/* Left Panel */}
      <div className="hidden lg:flex w-[40%] bg-card border-r border-white/5 flex-col justify-between p-12">
        <div>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center font-mono font-bold text-white text-xl mb-12">
            LX
          </div>
          <h1 className="text-4xl font-serif mb-2">Welcome back.</h1>
          <p className="text-muted-foreground text-lg">Your edge is waiting.</p>
        </div>

        <div className="flex justify-center">
          <canvas ref={canvasRef} width={200} height={200} className="opacity-80" />
        </div>

        <div>
          <p className="font-serif italic text-muted-foreground text-lg">
            "Track the trade. Understand yourself."
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-8">
          <div className="text-center lg:hidden mb-12">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center font-mono font-bold text-white text-xl mx-auto mb-4">
              LX
            </div>
            <h1 className="text-2xl font-serif">Welcome back</h1>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6">Sign in to LogX</h2>
            <button 
              type="button"
              className="w-full flex items-center justify-center gap-3 bg-card border border-white/10 hover:bg-white/5 transition-colors py-2.5 rounded-md font-medium text-sm"
              onClick={() => setLocation("/dashboard")}
            >
              <SiGoogle className="w-4 h-4" /> Continue with Google
            </button>
          </div>

          <div className="relative text-center">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
            <span className="relative px-4 bg-background text-xs text-muted-foreground uppercase tracking-widest">— or sign in with email —</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <input 
                type="email" 
                defaultValue="trader@zerodha.demo"
                className="w-full bg-card border border-white/10 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                required
              />
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-muted-foreground">Password</label>
                <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  defaultValue="password123"
                  className="w-full bg-card border border-white/10 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm pr-10"
                  required
                />
                <button 
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full bg-primary text-primary-foreground font-medium rounded-md py-2.5 hover:bg-primary/90 transition-colors mt-4">
              Sign In
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account? <Link href="#" className="text-primary hover:underline">Start free →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
