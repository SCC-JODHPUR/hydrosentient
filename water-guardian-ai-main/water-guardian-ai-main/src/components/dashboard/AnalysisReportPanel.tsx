import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, ChevronDown, ChevronUp } from "lucide-react";
import { ImpactReport } from "@/services/api";

const AnalysisReportPanel = ({ data }: { data: ImpactReport }) => {
  const [expanded, setExpanded] = useState(true);

  // Simple markdown-ish rendering
  const renderAnalysis = (text: string) =>
    text.split("\n").map((line, i) => {
      if (line.startsWith("## ")) return <h2 key={i} className="font-display text-lg font-bold mt-4 mb-2">{line.slice(3)}</h2>;
      if (line.startsWith("### ")) return <h3 key={i} className="font-display text-base font-semibold mt-3 mb-1.5 text-primary">{line.slice(4)}</h3>;
      if (line.match(/^\d+\./)) return <p key={i} className="ml-4 text-sm leading-relaxed text-muted-foreground">{line}</p>;
      if (line.trim() === "") return <br key={i} />;
      return <p key={i} className="text-sm leading-relaxed text-muted-foreground">{line}</p>;
    });

  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-6 hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-primary" />
          <h3 className="font-display font-semibold text-lg">AI Analysis Report</h3>
        </div>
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
            <div className="px-6 pb-6 max-h-96 overflow-y-auto">
              {renderAnalysis(data.analysis)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AnalysisReportPanel;
