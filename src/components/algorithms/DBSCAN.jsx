import React, { useState } from 'react';
import { InlineMath } from 'react-katex';
import { AlertTriangle, Focus, LayoutGrid } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, ReferenceArea, ReferenceDot } from 'recharts';

const DBSCANComponent = () => {
    // Interactive Demo State
    const [epsilon, setEpsilon] = useState(2.0);
    const [minPts, setMinPts] = useState(3);

    // Hardcoded simple dataset to demonstrate DBSCAN perfectly
    // We'll create a dense cluster on the left, a sparse cluster on the right, and some noise.
    const rawData = [
        // Dense Cluster 1 (Left)
        { id: 1, x: 2, y: 5 }, { id: 2, x: 2.5, y: 5.5 }, { id: 3, x: 2.2, y: 4.5 },
        { id: 4, x: 1.5, y: 5.2 }, { id: 5, x: 2.8, y: 4.8 },

        // Slightly sparser Cluster 2 (Right)
        { id: 6, x: 7, y: 4 }, { id: 7, x: 8.5, y: 4.5 }, { id: 8, x: 8, y: 3 },
        { id: 9, x: 9, y: 5 }, { id: 10, x: 6.5, y: 5 },

        // Noise Points
        { id: 11, x: 5, y: 8 }, { id: 12, x: 1, y: 1 }, { id: 13, x: 9.5, y: 1.5 }
    ];

    // Helper to calculate Euclidean distance
    const getDistance = (p1, p2) => Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

    // Dynamic DBSCAN Algorithm for the demo
    const calculateClusters = () => {
        const points = rawData.map(p => ({ ...p, label: 'unvisited', cluster: -1, type: 'noise' }));
        let clusterId = 0;

        for (let i = 0; i < points.length; i++) {
            const p = points[i];
            if (p.label !== 'unvisited') continue;

            p.label = 'visited';

            // Find neighbors
            const neighbors = points.filter(otherP => getDistance(p, otherP) <= epsilon);

            if (neighbors.length >= minPts) {
                // It's a Core Point! Start a new cluster.
                clusterId++;
                p.cluster = clusterId;
                p.type = 'core';

                // Expand cluster
                let j = 0;
                while (j < neighbors.length) {
                    const nPoint = neighbors[j];

                    if (nPoint.label === 'unvisited') {
                        nPoint.label = 'visited';
                        const nNeighbors = points.filter(op => getDistance(nPoint, op) <= epsilon);

                        if (nNeighbors.length >= minPts) {
                            nPoint.type = 'core';
                            // Add new neighbors to the existing neighbor array to continue expansion
                            // Ensure we don't add duplicates to avoid infinite loops in this simplified sim
                            nNeighbors.forEach(nn => {
                                if (!neighbors.some(existing => existing.id === nn.id)) {
                                    neighbors.push(nn);
                                }
                            });
                        } else {
                            if (nPoint.type !== 'core') nPoint.type = 'border'; // It's reachable but not core
                        }
                    }

                    if (nPoint.cluster === -1) {
                        nPoint.cluster = clusterId;
                        // If it doesn't have minPts but belongs to a cluster, it must be a border point
                        if (nPoint.type === 'noise') nPoint.type = 'border';
                    }
                    j++;
                }
            } else {
                p.type = 'noise'; // Mark as noise (could be changed to border later if a core point reaches it)
            }
        }
        return points;
    };

    const clusteredData = calculateClusters();

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    <strong>DBSCAN</strong> (Density-Based Spatial Clustering of Applications with Noise) is a brilliant algorithm that groups tightly packed data points together while marking points in low-density regions as outliers (noise).
                </p>
                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg">
                    <h4 className="font-bold text-emerald-900">Why use DBSCAN over K-Means?</h4>
                    <ul className="text-sm text-emerald-800 mt-2 space-y-2 list-disc list-inside">
                        <li>You <strong>don't</strong> need to specify the number of clusters (<InlineMath math="K" />) in advance.</li>
                        <li>It can find arbitrarily shaped clusters (like moons or concentric circles), whereas K-Means assumes clusters are perfectly spherical.</li>
                        <li>It has a built-in concept of "Noise", meaning it won't force extreme outliers into a cluster just because they have to belong somewhere.</li>
                    </ul>
                </div>
            </section>

            {/* Key Concepts */}
            <section id="concepts" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Two Parameters, Three Point Types</h2>

                <p className="leading-relaxed text-slate-700">
                    DBSCAN is driven by purely two hyperparameters. Based on these parameters, every point in your dataset is classified into one of three distinct categories.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mt-6">
                    {/* Parameters */}
                    <div className="space-y-4">
                        <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100 flex gap-4">
                            <div className="bg-indigo-200 text-indigo-700 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl shrink-0">ε</div>
                            <div>
                                <h4 className="font-bold text-indigo-900">Epsilon (<InlineMath math="\epsilon" />)</h4>
                                <p className="text-sm text-indigo-800 mt-1 leading-relaxed">The radius of a circle drawn around a specific data point. It defines what it means for points to be "close" to each other.</p>
                            </div>
                        </div>

                        <div className="bg-sky-50 p-5 rounded-xl border border-sky-100 flex gap-4">
                            <div className="bg-sky-200 text-sky-700 w-10 h-10 rounded-lg flex items-center justify-center shrink-0"><LayoutGrid size={20} /></div>
                            <div>
                                <h4 className="font-bold text-sky-900">MinPts</h4>
                                <p className="text-sm text-sky-800 mt-1 leading-relaxed">The minimum number of points required inside the Epsilon radius to be considered a dense region (a cluster). This <em>includes</em> the point itself.</p>
                            </div>
                        </div>
                    </div>

                    {/* Point Types */}
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-5">
                        <h4 className="font-bold text-slate-800 border-b pb-2 uppercase text-sm tracking-widest">Point Classifications</h4>

                        <div className="flex items-start gap-3">
                            <div className="w-4 h-4 rounded-full bg-emerald-500 mt-1 shrink-0"></div>
                            <div>
                                <h5 className="font-bold text-slate-800 text-sm">Core Point</h5>
                                <p className="text-xs text-slate-600">Has at least <code>MinPts</code> within its <code>Epsilon</code> radius. These form the thick interior of a cluster.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-4 h-4 rounded-full bg-amber-400 mt-1 shrink-0"></div>
                            <div>
                                <h5 className="font-bold text-slate-800 text-sm">Border Point</h5>
                                <p className="text-xs text-slate-600">Has fewer than <code>MinPts</code> around it, BUT it exists inside the radius of a Core Point. It forms the "edge" of a cluster.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-4 h-4 rounded bg-slate-200 mt-1 shrink-0 rotate-45 flex items-center justify-center border border-slate-400"></div>
                            <div>
                                <h5 className="font-bold text-slate-800 text-sm">Noise (Outlier)</h5>
                                <p className="text-xs text-slate-600">Neither a Core point nor a Border point. It is completely isolated.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    Interactive Density Expansion Simulator
                </h2>
                <p className="text-slate-600">
                    Adjust the <InlineMath math="\epsilon" /> (Radius) and <strong>MinPts</strong> below. Watch how the algorithm dynamically re-classifies points as Core, Border, or Noise.
                    <br />
                    <em>Notice: If you make <InlineMath math="\epsilon" /> too large, everything merges into one cluster. If you make it too small, everything becomes noise!</em>
                </p>

                <div className="bg-white p-6 flex flex-col xl:flex-row gap-8 rounded-2xl border border-stone-200 shadow-sm">

                    {/* Controls */}
                    <div className="w-full xl:w-80 flex flex-col space-y-8 bg-stone-50 p-6 rounded-xl border border-stone-200 shrink-0">
                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                    Epsilon Radius <InlineMath math="\epsilon" />
                                </label>
                                <span className="text-sm text-indigo-700 font-mono font-bold">{epsilon.toFixed(1)}</span>
                            </div>
                            <input
                                type="range"
                                min="0.5"
                                max="5.0"
                                step="0.5"
                                value={epsilon}
                                onChange={(e) => setEpsilon(parseFloat(e.target.value))}
                                className="w-full accent-indigo-600"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-slate-700">
                                    Minimum Points (MinPts)
                                </label>
                                <span className="text-sm text-sky-700 font-mono font-bold">{minPts}</span>
                            </div>
                            <input
                                type="range"
                                min="2"
                                max="6"
                                step="1"
                                value={minPts}
                                onChange={(e) => setMinPts(parseInt(e.target.value))}
                                className="w-full accent-sky-500"
                            />
                        </div>

                        {/* Stats Panel */}
                        <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm space-y-4 text-sm mt-auto">
                            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest text-center border-b border-slate-100 pb-2">Live Classification</h4>

                            <div className="flex justify-between items-center">
                                <span className="text-slate-600">Total Clusters Found:</span>
                                <span className="font-mono font-bold text-slate-900 text-lg">
                                    {Math.max(0, ...clusteredData.map(d => d.cluster))}
                                </span>
                            </div>

                            <div className="space-y-2 pt-2 border-t border-slate-100">
                                <div className="flex justify-between items-center text-xs">
                                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Core Points</span>
                                    <span className="font-mono font-bold text-emerald-600">{clusteredData.filter(d => d.type === 'core').length}</span>
                                </div>
                                <div className="flex justify-between items-center text-xs">
                                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span> Border Points</span>
                                    <span className="font-mono font-bold text-amber-600">{clusteredData.filter(d => d.type === 'border').length}</span>
                                </div>
                                <div className="flex justify-between items-center text-xs">
                                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-slate-300 inline-block rotate-45"></span> Noise Points</span>
                                    <span className="font-mono font-bold text-slate-500">{clusteredData.filter(d => d.type === 'noise').length}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Chart Visualization */}
                    <div className="flex-1 min-h-[400px] relative bg-slate-50 border border-slate-200 rounded-xl overflow-hidden p-4">

                        {/* Dynamic custom legend over the chart */}
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur border border-slate-200 p-2 rounded shadow-sm z-10 text-[10px] font-bold space-y-1">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500 mr-1"></div> Core (Radius Shown)</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-400 mr-1"></div> Border</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-300 rotate-45 mr-1 ms-0.5 border border-slate-400"></div> Noise</div>
                        </div>

                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e1e4e8" />
                                <XAxis type="number" dataKey="x" domain={[0, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <YAxis type="number" dataKey="y" domain={[0, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />

                                {/* Draw eps radius around CORE points to visualize the reach */}
                                {clusteredData.filter(p => p.type === 'core').map(p => (
                                    <ReferenceDot
                                        key={`rad-${p.id}`}
                                        r={epsilon * 30} // rough scaling for recharts reference dot radius visual
                                        x={p.x}
                                        y={p.y}
                                        fill="#10b981"
                                        fillOpacity={0.05}
                                        stroke="#10b981"
                                        strokeOpacity={0.3}
                                        strokeDasharray="3 3"
                                        isFront={false}
                                    />
                                ))}

                                {/* Custom scatter shape rendering based on type */}
                                <Scatter name="Data Points" data={clusteredData} isAnimationActive={false}>
                                    {clusteredData.map((entry, index) => {
                                        // Colors based on cluster ID for assigned points
                                        const clusterColors = ['#10b981', '#3b82f6', '#8b5cf6', '#f43f5e', '#f59e0b'];

                                        if (entry.type === 'noise') {
                                            return <Cell key={`n-${index}`} fill="#cbd5e1" stroke="#94a3b8" /> // Gray diamond logically, drawn as circle natively but styled
                                        } else if (entry.type === 'core') {
                                            const color = clusterColors[(entry.cluster - 1) % clusterColors.length];
                                            return <Cell key={`c-${index}`} fill={color} stroke="#fff" strokeWidth={1.5} />
                                        } else {
                                            // Border
                                            const color = clusterColors[(entry.cluster - 1) % clusterColors.length];
                                            return <Cell key={`b-${index}`} fill="#fcd34d" stroke={color} strokeWidth={2} /> // Yellow with cluster color border
                                        }
                                    })}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>

            {/* The Algorithm Walkthrough */}
            <section id="algorithm" className="space-y-6 pt-8 border-t border-stone-200 mt-12 mb-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 pb-2">How it expands: Step-by-Step</h2>

                <ol className="relative border-l border-indigo-200 ml-3 space-y-8">
                    <li className="mb-10 ml-6">
                        <span className="absolute flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-full -left-4 ring-4 ring-white text-indigo-800 font-bold font-mono text-sm">
                            1
                        </span>
                        <h3 className="font-bold text-slate-900 text-lg mb-1">Pick an unvisited point</h3>
                        <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                            The algorithm grabs a random data point that hasn't been looked at yet.
                        </p>
                    </li>
                    <li className="mb-10 ml-6">
                        <span className="absolute flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-full -left-4 ring-4 ring-white text-indigo-800 font-bold font-mono text-sm">
                            2
                        </span>
                        <h3 className="font-bold text-slate-900 text-lg mb-1">Count its neighbors</h3>
                        <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                            It draws a circle of radius <InlineMath math="\epsilon" /> around the point. If the number of points inside the circle is less than <code>MinPts</code>, the point is temporarily labeled as <strong>Noise</strong>.
                        </p>
                    </li>
                    <li className="mb-10 ml-6">
                        <span className="absolute flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-full -left-4 ring-4 ring-white text-indigo-800 font-bold font-mono text-sm">
                            3
                        </span>
                        <h3 className="font-bold text-slate-900 text-lg mb-1">Start a Cluster (Core Point)</h3>
                        <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                            If there ARE at least <code>MinPts</code> inside the circle, congratulations! We have found a dense region. The point is marked as a <strong>Core Point</strong> and a new Cluster ID is created.
                        </p>
                    </li>
                    <li className="ml-6">
                        <span className="absolute flex items-center justify-center w-8 h-8 bg-indigo-500 rounded-full -left-4 ring-4 ring-white text-white font-bold font-mono text-sm">
                            4
                        </span>
                        <h3 className="font-bold text-slate-900 text-lg mb-1">Expand the borders</h3>
                        <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                            Now, look at all the neighbors we just found inside the circle. If any of <em>them</em> are also Core Points (they have their own dense neighbors), we merge their neighbors into the current cluster. This chain reaction continues outward like a spreading puddle until it hits thin borders where points have fewer than <code>MinPts</code> around them. These edge points become <strong>Border Points</strong>, and the cluster is officially finished growing.
                        </p>
                    </li>
                </ol>
            </section>

        </div>
    );
};

export default DBSCANComponent;
