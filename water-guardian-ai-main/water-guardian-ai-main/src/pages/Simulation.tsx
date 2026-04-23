import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Loader2, BarChart3 } from "lucide-react";
import DashboardLayout from "@/layout/DashboardLayout";
import SystemIntelligencePanel from "@/components/dashboard/SystemIntelligencePanel";
import TopViolationsPanel from "@/components/dashboard/TopViolationsPanel";
import RemainingLifePanel from "@/components/dashboard/RemainingLifePanel";
import LeakLocalizationPanel from "@/components/dashboard/LeakLocalizationPanel";
import AnalysisReportPanel from "@/components/dashboard/AnalysisReportPanel";
import { runAnalysis, AnalysisResult } from "@/services/api";

interface ParamConfig {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  default: number;
  unit: string;
  range: string;
  category: "chemistry" | "hydraulic";
}

const paramConfigs: ParamConfig[] = [
  { key: "pressure", label: "Pressure", min: 30, max: 80, step: 0.5, default: 55, unit: "PSI", range: "52–58 PSI (Normal)", category: "hydraulic" },
  { key: "ph", label: "pH", min: 4, max: 11, step: 0.1, default: 7.0, unit: "", range: "6.5–8.0 (Normal)", category: "chemistry" },
  { key: "hardness", label: "Hardness", min: 100, max: 350, step: 5, default: 200, unit: "mg/L", range: "170–230 mg/L (Normal)", category: "chemistry" },
  { key: "solids", label: "Solids", min: 10000, max: 35000, step: 500, default: 20000, unit: "ppm", range: "17k–23k ppm (Normal)", category: "chemistry" },
  { key: "chloramines", label: "Chloramines", min: 2, max: 13, step: 0.1, default: 7.0, unit: "ppm", range: "5.5–8.5 ppm (Normal)", category: "chemistry" },
  { key: "sulfate", label: "Sulfate", min: 200, max: 500, step: 5, default: 330, unit: "mg/L", range: "290–370 mg/L (Normal)", category: "chemistry" },
  { key: "conductivity", label: "Conductivity", min: 200, max: 700, step: 10, default: 420, unit: "µS/cm", range: "340–500 µS/cm (Normal)", category: "chemistry" },
  { key: "organic_carbon", label: "Organic Carbon", min: 5, max: 25, step: 0.5, default: 14, unit: "mg/L", range: "11–17 mg/L (Normal)", category: "chemistry" },
  { key: "trihalomethanes", label: "Trihalomethanes", min: 20, max: 120, step: 1, default: 66, unit: "µg/L", range: "50–82 µg/L (Normal)", category: "chemistry" },
  { key: "turbidity", label: "Turbidity", min: 1, max: 7, step: 0.1, default: 3.5, unit: "NTU", range: "3.2–4.6 NTU (Normal)", category: "chemistry" },
];

const Simulation = () => {
  const navigate = useNavigate();
  const [params, setParams] = useState<Record<string, number>>(
    Object.fromEntries(paramConfigs.map(p => [p.key, p.default]))
  );
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setResult(null);
    const res = await runAnalysis(params);
    setResult(res);
    setLoading(false);
  };

  const updateParam = (key: string, value: number) =>
    setParams(prev => ({ ...prev, [key]: value }));

  const chemParams = paramConfigs.filter(p => p.category === "chemistry");
  const hydParams = paramConfigs.filter(p => p.category === "hydraulic");

  const renderParamGroup = (title: string, items: ParamConfig[]) => (
    <div>
      <h3 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-4">{title}</h3>
      <div className="space-y-5">
        {items.map(p => {
          const deviation = Math.abs(params[p.key] - p.default);
          const maxDev = (p.max - p.min) * 0.3;
          const devLevel = deviation > maxDev ? "text-critical" : deviation > maxDev * 0.5 ? "text-warning" : "text-safe";

          return (
            <div key={p.key} className="space-y-2">
              <div className="flex justify-between items-baseline">
                <label className="text-sm font-medium">{p.label}</label>
                <span className={`font-mono text-sm font-semibold ${devLevel}`}>
                  {params[p.key]} {p.unit}
                </span>
              </div>
              <input
                type="range"
                min={p.min}
                max={p.max}
                step={p.step}
                value={params[p.key]}
                onChange={e => updateParam(p.key, parseFloat(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-muted accent-primary"
              />
              <p className="text-xs text-muted-foreground">Normal range: {p.range}</p>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="font-display text-2xl md:text-3xl font-bold">Simulation Engine</h1>
          <p className="text-sm text-muted-foreground mt-1">Adjust parameters and run predictive analysis</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Left: Controls */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-6 space-y-8">
              {renderParamGroup("Hydraulic Parameter", hydParams)}
              {renderParamGroup("Water Chemistry Parameters", chemParams)}
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl gradient-primary text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  Run Analysis
                </>
              )}
            </button>
          </div>

          {/* Right: Results */}
          <div className="lg:col-span-3 space-y-6">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  className="flex items-center justify-center min-h-[40vh]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-3 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-muted-foreground">Running AI analysis...</p>
                  </div>
                </motion.div>
              )}

              {!loading && !result && (
                <motion.div
                  key="empty"
                  className="flex items-center justify-center min-h-[40vh]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                      <Play className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">Adjust parameters and click <strong>Run Analysis</strong> to see predictions</p>
                  </div>
                </motion.div>
              )}

              {!loading && result && (
                <motion.div
                  key="results"
                  className="space-y-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <SystemIntelligencePanel data={result.systemStatus} />
                  <TopViolationsPanel violations={result.violations} />
                  <div className="grid md:grid-cols-2 gap-6">
                    <RemainingLifePanel data={result.prediction} />
                    <LeakLocalizationPanel data={result.leakLocation} />
                  </div>
                  <AnalysisReportPanel data={result.report} />

                  <button
                    onClick={() => navigate("/visualizations")}
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-card border border-border/50 font-semibold text-base shadow hover:shadow-lg transition-all duration-300 hover:scale-[1.02] hover:border-primary/40"
                  >
                    <BarChart3 className="w-5 h-5 text-primary" />
                    View Detailed Graphs
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Simulation;
