import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { Network, Activity, GitMerge } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, Tooltip as RechartsTooltip, ZAxis, ReferenceArea } from 'recharts';

// Data points for the Agglomerative Interactive Demo
const initialPoints = [
    { id: 1, x: 2, y: 3 },
    { id: 2, x: 3, y: 3 },
    { id: 3, x: 4, y: 7 },
    { id: 4, x: 5, y: 6 },
    { id: 5, x: 8, y: 3 },
    { id: 6, x: 9, y: 4 },
];

const COLORS = ['#6b7280', '#e11d48', '#2563eb', '#16a34a', '#d97706', '#9333ea', '#0d9488'];

const HierarchicalClustering = () => {
    // 0 = Start (6 clusters), up to 5 = End (1 cluster)
    const [step, setStep] = useState(0);

    // Hardcode the agglomerative steps for the exact data points above to make the UI simple and instantly responsive
    // Using Single Linkage (nearest neighbor)
    const mergeSteps = [
        // Step 0: Initial state (every point is its own cluster)
        {
            clusters: [
                { id: 'c1', points: [initialPoints[0]], colorKey: 1 },
                { id: 'c2', points: [initialPoints[1]], colorKey: 2 },
                { id: 'c3', points: [initialPoints[2]], colorKey: 3 },
                { id: 'c4', points: [initialPoints[3]], colorKey: 4 },
                { id: 'c5', points: [initialPoints[4]], colorKey: 5 },
                { id: 'c6', points: [initialPoints[5]], colorKey: 6 },
            ],
            description: "Initial State: Every data point is its own individual cluster (N = 6)."
        },
        // Step 1: Merge 1 and 2 (Distance = 1.0)
        {
            clusters: [
                { id: 'c1_2', points: [initialPoints[0], initialPoints[1]], colorKey: 1 },
                { id: 'c3', points: [initialPoints[2]], colorKey: 3 },
                { id: 'c4', points: [initialPoints[3]], colorKey: 4 },
                { id: 'c5', points: [initialPoints[4]], colorKey: 5 },
                { id: 'c6', points: [initialPoints[5]], colorKey: 6 },
            ],
            description: "Step 1: The closest two points (P1 and P2) are merged into a single cluster. (Distance: 1.0)"
        },
        // Step 2: Merge 3 and 4 (Distance = 1.41)
        {
            clusters: [
                { id: 'c1_2', points: [initialPoints[0], initialPoints[1]], colorKey: 1 },
                { id: 'c3_4', points: [initialPoints[2], initialPoints[3]], colorKey: 3 },
                { id: 'c5', points: [initialPoints[4]], colorKey: 5 },
                { id: 'c6', points: [initialPoints[5]], colorKey: 6 },
            ],
            description: "Step 2: The next closest pair (P3 and P4) are merged. Notice we now have 4 clusters left."
        },
        // Step 3: Merge 5 and 6 (Distance = 1.41)
        {
            clusters: [
                { id: 'c1_2', points: [initialPoints[0], initialPoints[1]], colorKey: 1 },
                { id: 'c3_4', points: [initialPoints[2], initialPoints[3]], colorKey: 3 },
                { id: 'c5_6', points: [initialPoints[4], initialPoints[5]], colorKey: 5 },
            ],
            description: "Step 3: P5 and P6 are merged. We now have 3 distinct, well-separated clusters."
        },
        // Step 4: Merge {1,2} and {3,4} (Distance = 3.16 using Single Linkage)
        {
            clusters: [
                { id: 'c1_2_3_4', points: [initialPoints[0], initialPoints[1], initialPoints[2], initialPoints[3]], colorKey: 1 },
                { id: 'c5_6', points: [initialPoints[4], initialPoints[5]], colorKey: 5 },
            ],
            description: "Step 4: The distance between Cluster (P1,P2) and Cluster (P3,P4) is the shortest remaining distance. They merge into a super-cluster."
        },
        // Step 5: Merge everything
        {
            clusters: [
                { id: 'c_all', points: [...initialPoints], colorKey: 1 },
            ],
            description: "Final Step: The remaining two clusters are merged. All points belong to a single giant cluster. The Dendrogram is complete!"
        }
    ];

    const currentData = useMemo(() => {
        const flatPoints = [];
        mergeSteps[step].clusters.forEach(cluster => {
            cluster.points.forEach(p => {
                flatPoints.push({
                    ...p,
                    clusterId: cluster.id,
                    color: COLORS[cluster.colorKey]
                });
            });
        });
        return flatPoints;
    }, [step]);

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    <strong>Hierarchical Clustering</strong> is an Unsupervised Learning algorithm that groups similar objects into groups called clusters. Unlike K-Means, you do not need to pre-specify the number of clusters ("K"). Instead, it builds a massive hierarchy (a tree) of clusters that you can slice at any level you desire.
                </p>
            </section>

            {/* Approaches */}
            <section id="approaches" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Two Main Approaches</h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col gap-4 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50 rounded-bl-full z-0"></div>
                        <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2 relative z-10">
                            <Activity className="text-rose-500" /> Agglomerative (Bottom-Up)
                        </h4>
                        <div className="space-y-3 relative z-10">
                            <p className="text-sm text-slate-600 leading-relaxed">
                                <strong>Start:</strong> Every single data point is its own cluster (N clusters).
                            </p>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                <strong>Process:</strong> Iteratively find the two closest clusters and merge them together. Repeat this until all points are merged into a single giant cluster.
                            </p>
                            <div className="mt-4 inline-block bg-rose-100 text-rose-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Most Common</div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col gap-4 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-sky-50 rounded-bl-full z-0"></div>
                        <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2 relative z-10">
                            <Network className="text-sky-500" /> Divisive (Top-Down)
                        </h4>
                        <div className="space-y-3 relative z-10">
                            <p className="text-sm text-slate-600 leading-relaxed">
                                <strong>Start:</strong> All data points belong to one giant, single cluster.
                            </p>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                <strong>Process:</strong> Iteratively split the most heterogeneous cluster into two smaller clusters until every point is its own cluster. (Much more computationally expensive).
                            </p>
                            <div className="mt-4 inline-block bg-slate-100 text-slate-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Rarely Used</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Linkage Criteria */}
            <section id="linkage" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">The Math: Linkage Criteria</h2>

                <p className="leading-relaxed text-slate-700">
                    How do we calculate the "distance" between two clusters if they each contain multiple points? We use a <strong>Linkage Criterion</strong>. The choice of linkage drastically changes the shape of the final clusters.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                        <h4 className="font-bold text-slate-800 mb-2 border-b border-slate-200 pb-2">Single Linkage</h4>
                        <p className="text-xs text-slate-600 mb-3">Distance between the two <strong>closest</strong> points of the clusters.</p>
                        <div className="bg-white p-2 text-center rounded text-sm border border-slate-200 overflow-x-auto">
                            <InlineMath math="\min \{ d(a,b) \}" />
                        </div>
                        <p className="text-[10px] text-slate-500 mt-2 italic">Prone to chaining (long, thin clusters).</p>
                    </div>

                    <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                        <h4 className="font-bold text-slate-800 mb-2 border-b border-slate-200 pb-2">Complete Linkage</h4>
                        <p className="text-xs text-slate-600 mb-3">Distance between the two <strong>furthest</strong> points of the clusters.</p>
                        <div className="bg-white p-2 text-center rounded text-sm border border-slate-200 overflow-x-auto">
                            <InlineMath math="\max \{ d(a,b) \}" />
                        </div>
                        <p className="text-[10px] text-slate-500 mt-2 italic">Tends to produce highly compact, spherical clusters.</p>
                    </div>

                    <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                        <h4 className="font-bold text-slate-800 mb-2 border-b border-slate-200 pb-2">Average Linkage</h4>
                        <p className="text-xs text-slate-600 mb-3">Average distance between <strong>all pairs</strong> of points across clusters.</p>
                        <div className="bg-white p-2 text-center rounded text-sm border border-slate-200 overflow-x-auto">
                            <InlineMath math="\frac{1}{|A||B|} \sum d(a,b)" />
                        </div>
                        <p className="text-[10px] text-slate-500 mt-2 italic">A good, robust middle ground.</p>
                    </div>
                </div>

                <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg mt-4">
                    <h4 className="font-bold text-amber-900 flex items-center gap-2">Ward's Method (Variance)</h4>
                    <p className="text-sm text-amber-800 mt-1">
                        Often the default in libraries like Scikit-Learn. Instead of measuring pure distance, Ward's method minimizes the total <strong>within-cluster variance</strong> when deciding which clusters to merge. It produces the most evenly-sized, K-Means-like spherical clusters.
                    </p>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    Agglomerative Merging Demo
                </h2>
                <p className="text-slate-600">
                    Watch Bottom-Up clustering in action using <strong>Single Linkage</strong>. Use the slider to progress through the merges. Notice how the closest pairs merge first, eventually creating a tree-like hierarchy over 5 steps.
                </p>

                <div className="bg-white p-6 flex flex-col xl:flex-row gap-8 rounded-2xl border border-stone-200 shadow-sm">

                    {/* Controls */}
                    <div className="w-full xl:w-80 flex flex-col space-y-6 bg-stone-50 p-6 rounded-xl border border-stone-200 shrink-0 relative">
                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-slate-700">Merge Step</label>
                                <span className="text-sm text-slate-700 font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200">{step} / 5</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="5"
                                step="1"
                                value={step}
                                onChange={(e) => setStep(parseInt(e.target.value))}
                                className="w-full accent-slate-800"
                            />
                        </div>

                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-sm text-slate-700 leading-relaxed font-medium min-h-[120px] flex items-center">
                            {mergeSteps[step].description}
                        </div>

                        <div className="pt-4 mt-auto">
                            <div className="flex justify-between text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">
                                <span>Current Clusters:</span>
                                <span>{mergeSteps[step].clusters.length}</span>
                            </div>
                            {/* Visual representation of cluster counts */}
                            <div className="flex gap-1">
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <div key={i} className={`h-2 flex-1 rounded-sm ${i < mergeSteps[step].clusters.length ? 'bg-indigo-500' : 'bg-slate-200'}`}></div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Chart Visualization */}
                    <div className="flex-1 min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis type="number" dataKey="x" domain={[0, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <YAxis type="number" dataKey="y" domain={[0, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <ZAxis type="number" range={[200, 200]} /> {/* Static dot size */}

                                {/* 
                                   To simulate the clusters visually without complex polygon math:
                                   If step > 0, we can draw ReferenceAreas highlighting the general zones of the clusters, 
                                   or just rely on the dot colors changing. Let's use dot colors for simplicity. 
                                */}

                                <RechartsTooltip
                                    cursor={{ strokeDasharray: '3 3' }}
                                    formatter={(value, name) => {
                                        if (name === 'clusterId') return;
                                        return [value, name];
                                    }}
                                />

                                <Scatter name="Data Points" data={currentData} isAnimationActive={false}>
                                    {currentData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={entry.color}
                                            stroke="#fff"
                                            strokeWidth={2}
                                        />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>

            {/* The Dendrogram */}
            <section id="dendrogram" className="space-y-6 pt-8 border-t border-stone-200 mt-12 mb-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 pb-2">The Dendrogram</h2>

                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1 space-y-4">
                        <p className="leading-relaxed text-slate-700">
                            The true power of Hierarchical Clustering is that it doesn't just output a single set of clusters. It outputs a <strong>Dendrogram</strong>—a tree-like diagram that records the <em>exact sequence of merges</em> and the <em>distance</em> at which they occurred.
                        </p>
                        <ul className="text-sm text-slate-600 space-y-3 list-disc list-inside">
                            <li>The Y-axis represents the distance (dissimilarity) between clusters.</li>
                            <li>The taller a vertical line before it merges, the further apart the two clusters were.</li>
                            <li><strong>Slicing:</strong> You can draw a horizontal line across the dendrogram at any height to instantly cut the tree into <InlineMath math="K" /> clusters. No need to retrain the algorithm!</li>
                        </ul>
                    </div>

                    {/* Conceptual CSS Dendrogram representation for the 6 points */}
                    <div className="w-full md:w-[350px] shrink-0 bg-white border border-slate-200 p-6 rounded-xl shadow-sm relative pt-10">
                        {/* Cut Line */}
                        <div className="absolute top-[80px] left-0 w-full border-t-2 border-dashed border-rose-500 z-0">
                            <span className="absolute -top-3 right-2 text-[10px] font-bold text-rose-600 bg-white px-1">Cut = 3 Clusters</span>
                        </div>

                        <div className="flex justify-between items-end h-[150px] relative z-10 w-[90%] mx-auto">
                            {/* P1 & P2 */}
                            <div className="flex flex-col items-center flex-1 h-full justify-end relative">
                                <span className="text-xs font-bold text-slate-500 mb-1">P1</span>
                                <div className="border-l-2 border-r-2 border-t-2 border-slate-800 w-12 h-4 relative"></div>
                                <div className="border-l-2 border-slate-800 h-[60px] absolute left-1/2 bottom-[16px]"></div>
                            </div>

                            {/* P3 & P4 */}
                            <div className="flex flex-col items-center flex-1 h-full justify-end relative">
                                <span className="text-xs font-bold text-slate-500 mb-1 inline-block -translate-x-[6px]">P3</span>
                                <span className="text-xs font-bold text-slate-500 mb-1 absolute right-[22px] bottom-[16px]">P4</span>
                                <div className="border-l-2 border-r-2 border-t-2 border-slate-800 w-12 h-6 relative left-[-6px]"></div>
                                {/* Merge P1,P2 and P3,P4 */}
                                <div className="border-l-2 border-slate-800 h-[40px] absolute left-1/2 bottom-[24px]"></div>
                            </div>

                            {/* P5 & P6 */}
                            <div className="flex flex-col items-center flex-1 h-full justify-end relative">
                                <span className="text-xs font-bold text-slate-500 mb-1 inline-block -translate-x-[6px]">P5</span>
                                <span className="text-xs font-bold text-slate-500 mb-1 absolute right-[22px] bottom-[16px]">P6</span>
                                <div className="border-l-2 border-r-2 border-t-2 border-slate-800 w-12 h-6 relative left-[-6px]"></div>
                                {/* Final Merge Line */}
                                <div className="border-l-2 border-slate-800 h-[100px] absolute left-1/2 bottom-[24px]"></div>
                            </div>

                            {/* Top level connectors connecting the sub-trees */}
                            <div className="absolute border-t-2 border-slate-800 w-[114px] top-[74px] left-[17px]"></div>
                            <div className="absolute border-t-2 border-slate-800 w-[114px] top-[26px] left-[74px]"></div>
                        </div>

                        {/* Y-Axis Label */}
                        <div className="absolute top-1/2 -left-6 -translate-y-1/2 -rotate-90 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            Distance
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default HierarchicalClustering;
