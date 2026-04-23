import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import { SensorParameter } from "@/services/api";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
    Cell,
} from "recharts";

function barColor(z: number): string {
    if (z >= 3.0) return "#ef4444"; // CRITICAL red
    if (z >= 1.5) return "#f59e0b"; // WARNING amber
    return "#22c55e";                // SAFE green
}

interface ChartItem {
    name: string;
    zScore: number;
    fill: string;
}

const ZScoreDeviationChart = ({ data }: { data: SensorParameter[] }) => {
    const chartData: ChartItem[] = data.map((s) => ({
        name: s.name,
        zScore: Math.round(s.zScore * 100) / 100,
        fill: barColor(s.zScore),
    }));

    // Sort by z-score descending for impact view
    chartData.sort((a, b) => b.zScore - a.zScore);

    return (
        <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
            <div className="flex items-center gap-3 mb-5">
                <BarChart3 className="w-5 h-5 text-primary" />
                <h3 className="font-display font-semibold text-lg">Z-Score Deviation Analysis</h3>
            </div>

            <div className="w-full" style={{ height: Math.max(280, chartData.length * 38) }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        layout="vertical"
                        margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} horizontal={false} />
                        <XAxis
                            type="number"
                            domain={[0, "auto"]}
                            tick={{ fontSize: 11, fill: "currentColor", fillOpacity: 0.6 }}
                            axisLine={{ strokeOpacity: 0.2 }}
                            tickLine={{ strokeOpacity: 0.2 }}
                        />
                        <YAxis
                            type="category"
                            dataKey="name"
                            width={110}
                            tick={{ fontSize: 11, fill: "currentColor", fillOpacity: 0.8 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: 12,
                                fontSize: 12,
                                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                            }}
                            labelStyle={{ fontWeight: 600 }}
                            formatter={(value: number) => [value.toFixed(2), "Z-Score"]}
                        />
                        <ReferenceLine
                            x={1.5}
                            stroke="#f59e0b"
                            strokeDasharray="5 3"
                            strokeWidth={1.5}
                            label={{
                                value: "WARNING",
                                position: "top",
                                fill: "#f59e0b",
                                fontSize: 9,
                                fontWeight: 600,
                            }}
                        />
                        <ReferenceLine
                            x={3.0}
                            stroke="#ef4444"
                            strokeDasharray="5 3"
                            strokeWidth={1.5}
                            label={{
                                value: "CRITICAL",
                                position: "top",
                                fill: "#ef4444",
                                fontSize: 9,
                                fontWeight: 600,
                            }}
                        />
                        <Bar dataKey="zScore" radius={[0, 6, 6, 0]} barSize={20}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} fillOpacity={0.85} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-4 text-xs text-muted-foreground justify-center">
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ background: "#22c55e" }} /> Normal (Z &lt; 1.5)
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ background: "#f59e0b" }} /> Warning (1.5 ≤ Z &lt; 3.0)
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ background: "#ef4444" }} /> Critical (Z ≥ 3.0)
                </span>
            </div>
        </motion.div>
    );
};

export default ZScoreDeviationChart;
