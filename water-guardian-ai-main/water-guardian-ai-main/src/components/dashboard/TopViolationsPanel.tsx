import { motion } from "framer-motion";
import { Violation } from "@/services/api";

const severityColors: Record<string, string> = {
  NORMAL: "bg-safe/15 text-safe",
  HIGH: "bg-warning/15 text-warning",
  CRITICAL: "bg-critical/15 text-critical",
};

const TopViolationsPanel = ({ violations }: { violations: Violation[] }) => (
  <div className="glass-card p-6">
    <h3 className="font-display font-semibold text-lg mb-4">Top Violations</h3>
    <div className="space-y-3">
      {violations.map((v, i) => (
        <motion.div
          key={v.parameter}
          className="flex items-center justify-between p-3.5 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: i * 0.08 }}
        >
          <div className="flex-1">
            <p className="font-medium text-sm">{v.parameter}</p>
            <p className="text-xs text-muted-foreground">
              Deviation: {v.deviation > 0 ? "+" : ""}{v.deviation} · Z: {v.zScore}
            </p>
          </div>
          <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${severityColors[v.severity]}`}>
            {v.severity}
          </span>
        </motion.div>
      ))}
    </div>
  </div>
);

export default TopViolationsPanel;
