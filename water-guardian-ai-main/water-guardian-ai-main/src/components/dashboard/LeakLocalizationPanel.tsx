import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { LeakLocation } from "@/services/api";

const LeakLocalizationPanel = ({ data }: { data: LeakLocation }) => (
  <motion.div
    className="glass-card p-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.3 }}
  >
    <div className="flex items-center gap-3 mb-5">
      <MapPin className="w-5 h-5 text-primary" />
      <h3 className="font-display font-semibold text-lg">Leak Localization</h3>
    </div>

    {/* Probable segment highlight box */}
    <div
      className={`rounded-xl border-2 p-5 mb-6 text-center transition-all ${
        data.anomalyDetected
          ? "border-critical/60 bg-critical/5 pulse-critical"
          : "border-safe/40 bg-safe/5"
      }`}
    >
      <p className="text-xs text-muted-foreground mb-1">Probable Leak Segment</p>
      <p className="font-display text-2xl font-bold">{data.probableSegment}</p>
      <p className={`text-sm mt-1 font-medium ${data.anomalyDetected ? "text-critical" : "text-safe"}`}>
        {data.anomalyDetected ? "Anomaly Detected" : "Normal"}
      </p>
      <p className="text-xs text-muted-foreground mt-2">
        Global Confidence: <span className="font-semibold">{data.confidence}%</span>
      </p>
    </div>

    {/* Ranked segments */}
    <div className="space-y-2.5">
      {data.segments.map((seg, i) => (
        <div key={seg.segment} className="flex items-center justify-between text-sm p-2.5 rounded-lg bg-muted/40">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-xs flex items-center justify-center font-semibold">
              {i + 1}
            </span>
            <span className="font-medium">{seg.segment}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">{seg.status}</span>
            <span className="font-mono text-xs font-semibold">{seg.probability}%</span>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

export default LeakLocalizationPanel;
