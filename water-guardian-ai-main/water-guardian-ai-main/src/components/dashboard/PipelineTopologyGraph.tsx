import { motion } from "framer-motion";
import { Network } from "lucide-react";
import { LeakLocation } from "@/services/api";

const SEGMENTS = [
    { id: "treatment", label: "Treatment\nIntake", x: 80, y: 60 },
    { id: "transmission", label: "Main\nTransmission", x: 280, y: 60 },
    { id: "dist_north", label: "Distribution\nNorth", x: 480, y: 30 },
    { id: "dist_south", label: "Distribution\nSouth", x: 480, y: 130 },
    { id: "service", label: "Service\nLines", x: 660, y: 80 },
    { id: "reservoir", label: "Pressure\nRegulation", x: 80, y: 150 },
];

const CONNECTIONS = [
    { from: "treatment", to: "transmission" },
    { from: "transmission", to: "dist_north" },
    { from: "transmission", to: "dist_south" },
    { from: "dist_north", to: "service" },
    { from: "dist_south", to: "service" },
    { from: "reservoir", to: "treatment" },
];

function getSegmentIndex(segName: string): number {
    const n = segName.toLowerCase();
    if (n.includes("treatment") || n.includes("intake")) return 0;
    if (n.includes("main") || n.includes("transmission")) return 1;
    if (n.includes("north")) return 2;
    if (n.includes("south")) return 3;
    if (n.includes("terminal") || n.includes("service")) return 4;
    if (n.includes("reservoir") || n.includes("regulation") || n.includes("pressure reg")) return 5;
    return -1;
}

function probColor(prob: number): string {
    if (prob >= 25) return "#ef4444"; // red
    if (prob >= 15) return "#f59e0b"; // amber
    if (prob >= 8) return "#22c55e"; // green
    return "#3b82f6";                 // blue (baseline)
}

function probGlow(prob: number): string {
    if (prob >= 25) return "0 0 18px rgba(239,68,68,0.5)";
    if (prob >= 15) return "0 0 14px rgba(245,158,11,0.4)";
    return "none";
}

const PipelineTopologyGraph = ({ data }: { data: LeakLocation }) => {
    // Build probability map from segments
    const probMap = new Map<number, number>();
    (data.segments || []).forEach((seg) => {
        const idx = getSegmentIndex(seg.segment);
        if (idx >= 0) probMap.set(idx, seg.probability);
    });

    const segCoords = SEGMENTS.map((s) => ({ ...s }));

    return (
        <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex items-center gap-3 mb-5">
                <Network className="w-5 h-5 text-primary" />
                <h3 className="font-display font-semibold text-lg">Pipeline Network Topology</h3>
            </div>

            <div className="w-full overflow-x-auto">
                <svg
                    viewBox="0 0 760 200"
                    className="w-full min-w-[500px]"
                    style={{ maxHeight: 280 }}
                >
                    {/* Connections */}
                    {CONNECTIONS.map((c) => {
                        const from = segCoords.find((s) => s.id === c.from)!;
                        const to = segCoords.find((s) => s.id === c.to)!;
                        return (
                            <line
                                key={`${c.from}-${c.to}`}
                                x1={from.x}
                                y1={from.y}
                                x2={to.x}
                                y2={to.y}
                                stroke="currentColor"
                                strokeOpacity={0.2}
                                strokeWidth={2.5}
                                strokeDasharray="6 4"
                            />
                        );
                    })}

                    {/* Flow arrows on connections */}
                    {CONNECTIONS.map((c) => {
                        const from = segCoords.find((s) => s.id === c.from)!;
                        const to = segCoords.find((s) => s.id === c.to)!;
                        const mx = (from.x + to.x) / 2;
                        const my = (from.y + to.y) / 2;
                        const angle = Math.atan2(to.y - from.y, to.x - from.x) * (180 / Math.PI);
                        return (
                            <polygon
                                key={`arrow-${c.from}-${c.to}`}
                                points="-5,-4 5,0 -5,4"
                                fill="currentColor"
                                fillOpacity={0.3}
                                transform={`translate(${mx},${my}) rotate(${angle})`}
                            />
                        );
                    })}

                    {/* Nodes */}
                    {segCoords.map((seg, i) => {
                        const prob = probMap.get(i) ?? 0;
                        const color = probColor(prob);
                        const glow = probGlow(prob);
                        const isProbable =
                            data.probableSegment &&
                            getSegmentIndex(data.probableSegment) === i;

                        return (
                            <g key={seg.id}>
                                {/* Outer ring for probable segment */}
                                {isProbable && (
                                    <circle
                                        cx={seg.x}
                                        cy={seg.y}
                                        r={32}
                                        fill="none"
                                        stroke={color}
                                        strokeWidth={2}
                                        strokeDasharray="4 3"
                                        opacity={0.6}
                                    >
                                        <animateTransform
                                            attributeName="transform"
                                            type="rotate"
                                            from={`0 ${seg.x} ${seg.y}`}
                                            to={`360 ${seg.x} ${seg.y}`}
                                            dur="8s"
                                            repeatCount="indefinite"
                                        />
                                    </circle>
                                )}

                                {/* Main circle */}
                                <circle
                                    cx={seg.x}
                                    cy={seg.y}
                                    r={26}
                                    fill={color}
                                    fillOpacity={0.15}
                                    stroke={color}
                                    strokeWidth={isProbable ? 2.5 : 1.5}
                                    style={{ filter: glow }}
                                />

                                {/* Probability text */}
                                <text
                                    x={seg.x}
                                    y={seg.y - 2}
                                    textAnchor="middle"
                                    dominantBaseline="central"
                                    fill={color}
                                    fontSize={11}
                                    fontWeight={700}
                                    fontFamily="monospace"
                                >
                                    {prob}%
                                </text>

                                {/* Label below */}
                                {seg.label.split("\n").map((line, li) => (
                                    <text
                                        key={li}
                                        x={seg.x}
                                        y={seg.y + 36 + li * 13}
                                        textAnchor="middle"
                                        fill="currentColor"
                                        fillOpacity={0.6}
                                        fontSize={9}
                                        fontWeight={500}
                                    >
                                        {line}
                                    </text>
                                ))}
                            </g>
                        );
                    })}
                </svg>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-4 text-xs text-muted-foreground justify-center">
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ background: "#3b82f6" }} /> Low (&lt;8%)
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ background: "#22c55e" }} /> Normal (8‑15%)
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ background: "#f59e0b" }} /> Elevated (15‑25%)
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ background: "#ef4444" }} /> Critical (&gt;25%)
                </span>
            </div>
        </motion.div>
    );
};

export default PipelineTopologyGraph;
