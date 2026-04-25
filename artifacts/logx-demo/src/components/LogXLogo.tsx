import { motion } from "framer-motion";

interface LogXLogoProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

export default function LogXLogo({ size = 80, className = "", glow = true }: LogXLogoProps) {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      style={glow ? { filter: "drop-shadow(0 0 8px #00ffae)" } : undefined}
      whileHover={glow ? { scale: 1.08, filter: "drop-shadow(0 0 20px #00ffae)" } : undefined}
      transition={{ duration: 0.3 }}
    >
      <defs>
        <filter id="logx-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <motion.circle
        cx="100"
        cy="100"
        r="85"
        stroke="#00FFAE"
        strokeWidth="2"
        fill="black"
        filter="url(#logx-glow)"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          scale: { duration: 0.5, ease: "easeOut" },
          opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      <motion.path
        d="M65 60 L65 140 L95 140"
        stroke="white"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        filter="url(#logx-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
      />

      <motion.path
        d="M95 80 L135 140"
        stroke="#00FFAE"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        filter="url(#logx-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
      />
      <motion.path
        d="M135 80 L95 140"
        stroke="#00FFAE"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        filter="url(#logx-glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
      />
    </motion.svg>
  );
}
