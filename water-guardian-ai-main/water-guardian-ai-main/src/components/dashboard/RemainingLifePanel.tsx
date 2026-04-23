import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { Prediction } from "@/services/api";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

const RemainingLifePanel = ({ data }: { data: Prediction }) => {
  const hours = useAnimatedCounter(data.remainingUsefulLife, 1800, 0);
  const stability = useAnimatedCounter(data.stabilityPercent, 1400, 0);

  return (
    <motion.div
      className="glass-card p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="flex items-center gap-3 mb-5">
        <Clock className="w-5 h-5 text-primary" />
        <h3 className="font-display font-semibold text-lg">Remaining Useful Life</h3>
      </div>

      <div className="text-center mb-6">
        <p className="font-display text-5xl font-bold text-primary animate-counter">{hours}</p>
        <p className="text-sm text-muted-foreground mt-1">hours</p>
      </div>

      <div>
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span>Projected Operational Stability</span>
          <span className="font-semibold">{stability}%</span>
        </div>
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full gradient-primary"
            initial={{ width: 0 }}
            animate={{ width: `${data.stabilityPercent}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default RemainingLifePanel;
