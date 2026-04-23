import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck, ShieldAlert } from "lucide-react";
import { SystemStatus } from "@/services/api";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

const riskConfig = {
  SAFE: { gradient: "gradient-safe", Icon: ShieldCheck, label: "System Safe" },
  WARNING: { gradient: "gradient-warning", Icon: AlertTriangle, label: "Warning Detected" },
  CRITICAL: { gradient: "gradient-critical", Icon: ShieldAlert, label: "Critical Alert" },
};

const SystemIntelligencePanel = ({ data }: { data: SystemStatus }) => {
  const { gradient, Icon, label } = riskConfig[data.riskLevel];
  const confidence = useAnimatedCounter(data.confidenceScore, 1500);
  const zScore = useAnimatedCounter(data.globalZScore, 1200, 2);
  const isCritical = data.riskLevel === "CRITICAL";

  return (
    <motion.div
      className={`${gradient} rounded-2xl p-6 md:p-8 text-primary-foreground ${isCritical ? "pulse-critical" : ""}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
            <Icon className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium opacity-80">{label}</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold">{data.riskLevel}</h2>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 md:gap-10">
          <div className="text-center">
            <p className="text-xs opacity-70 mb-1">Anomaly</p>
            <p className="font-display text-xl font-bold">{data.anomalyDetected ? "YES" : "NO"}</p>
          </div>
          <div className="text-center">
            <p className="text-xs opacity-70 mb-1">Z-Score</p>
            <p className="font-display text-xl font-bold animate-counter">{zScore}</p>
          </div>
          <div className="text-center">
            <p className="text-xs opacity-70 mb-1">Confidence</p>
            <p className="font-display text-xl font-bold animate-counter">{confidence}%</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SystemIntelligencePanel;
