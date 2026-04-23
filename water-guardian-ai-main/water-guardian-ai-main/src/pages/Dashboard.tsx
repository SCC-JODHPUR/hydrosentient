import { useEffect, useState } from "react";
import DashboardLayout from "@/layout/DashboardLayout";
import SystemIntelligencePanel from "@/components/dashboard/SystemIntelligencePanel";
import TopViolationsPanel from "@/components/dashboard/TopViolationsPanel";
import MetricsTable from "@/components/dashboard/MetricsTable";
import RemainingLifePanel from "@/components/dashboard/RemainingLifePanel";
import LeakLocalizationPanel from "@/components/dashboard/LeakLocalizationPanel";
import AnalysisReportPanel from "@/components/dashboard/AnalysisReportPanel";
import PipelineTopologyGraph from "@/components/dashboard/PipelineTopologyGraph";
import ZScoreDeviationChart from "@/components/dashboard/ZScoreDeviationChart";
import {
  getSystemStatus, getSensorData, getViolations,
  getPredictions, getLeakLocation, getImpactReport,
  SystemStatus, SensorParameter, Violation, Prediction, LeakLocation, ImpactReport,
} from "@/services/api";

const Dashboard = () => {
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [sensors, setSensors] = useState<SensorParameter[]>([]);
  const [violations, setViolations] = useState<Violation[]>([]);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [leak, setLeak] = useState<LeakLocation | null>(null);
  const [report, setReport] = useState<ImpactReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getSystemStatus(), getSensorData(), getViolations(),
      getPredictions(), getLeakLocation(), getImpactReport(),
    ]).then(([s, se, v, p, l, r]) => {
      setStatus(s); setSensors(se); setViolations(v);
      setPrediction(p); setLeak(l); setReport(r);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground">Loading system data...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="mb-2">
          <h1 className="font-display text-2xl md:text-3xl font-bold">System Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time water infrastructure intelligence</p>
        </div>

        {status && <SystemIntelligencePanel data={status} />}

        <div className="grid lg:grid-cols-2 gap-6">
          <TopViolationsPanel violations={violations} />
          {prediction && <RemainingLifePanel data={prediction} />}
        </div>

        <MetricsTable data={sensors} />

        <div className="grid lg:grid-cols-2 gap-6">
          {leak && <LeakLocalizationPanel data={leak} />}
          {report && <AnalysisReportPanel data={report} />}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {leak && <PipelineTopologyGraph data={leak} />}
          {sensors.length > 0 && <ZScoreDeviationChart data={sensors} />}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
