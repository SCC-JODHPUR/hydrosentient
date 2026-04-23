import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { SensorParameter } from "@/services/api";

const statusColors: Record<string, string> = {
  NORMAL: "bg-safe/15 text-safe",
  HIGH: "bg-warning/15 text-warning",
  CRITICAL: "bg-critical/15 text-critical",
};

const MetricsTable = ({ data }: { data: SensorParameter[] }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-6 hover:bg-muted/30 transition-colors"
      >
        <h3 className="font-display font-semibold text-lg">Metrics Overview</h3>
        {expanded ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-t border-border/50 text-left text-xs text-muted-foreground">
                    <th className="px-6 py-3 font-medium">Parameter</th>
                    <th className="px-4 py-3 font-medium">Value</th>
                    <th className="px-4 py-3 font-medium">Baseline</th>
                    <th className="px-4 py-3 font-medium">Deviation</th>
                    <th className="px-4 py-3 font-medium">Z-Score</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((param, i) => (
                    <motion.tr
                      key={param.name}
                      className="border-t border-border/30 hover:bg-muted/20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <td className="px-6 py-3 font-medium">{param.name}</td>
                      <td className="px-4 py-3 font-mono text-xs">{param.value}</td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{param.baseline}</td>
                      <td className="px-4 py-3 font-mono text-xs">{param.deviation > 0 ? "+" : ""}{param.deviation}</td>
                      <td className="px-4 py-3 font-mono text-xs">{param.zScore}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${statusColors[param.status]}`}>
                          {param.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MetricsTable;
