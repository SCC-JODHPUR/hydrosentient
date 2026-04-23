import { useEffect, useState } from "react";
import DashboardLayout from "@/layout/DashboardLayout";
import PipelineTopologyGraph from "@/components/dashboard/PipelineTopologyGraph";
import ZScoreDeviationChart from "@/components/dashboard/ZScoreDeviationChart";
import { getSensorData, getLeakLocation, SensorParameter, LeakLocation } from "@/services/api";

const Visualizations = () => {
    const [sensors, setSensors] = useState<SensorParameter[]>([]);
    const [leak, setLeak] = useState<LeakLocation | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        Promise.all([getSensorData(), getLeakLocation()])
            .then(([s, l]) => {
                setSensors(s);
                setLeak(l);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message || "Failed to load data. Run a simulation first.");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <DashboardLayout>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
                        <p className="text-sm text-muted-foreground">Loading visualization data...</p>
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    if (error) {
        return (
            <DashboardLayout>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="text-center">
                        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl">📊</span>
                        </div>
                        <p className="text-muted-foreground">{error}</p>
                        <p className="text-sm text-muted-foreground mt-2">Go to <strong>Simulation</strong> and run an analysis first.</p>
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="mb-2">
                    <h1 className="font-display text-2xl md:text-3xl font-bold">Visualizations</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Pipeline network topology and sensor deviation analysis
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {leak && <PipelineTopologyGraph data={leak} />}
                    {sensors.length > 0 && <ZScoreDeviationChart data={sensors} />}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Visualizations;
