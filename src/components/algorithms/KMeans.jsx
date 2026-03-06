import React, { useState, useEffect } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ZAxis } from 'recharts';

// Synthetic data with 3 distinct clusters
const initialDataPoints = [
    // Cluster 1 (Bottom Left)
    { id: 1, x: 2, y: 2 }, { id: 2, x: 2.5, y: 1.5 }, { id: 3, x: 1.5, y: 2.5 },
    { id: 4, x: 3, y: 2 }, { id: 5, x: 2, y: 3 }, { id: 6, x: 1.5, y: 1.5 },
    // Cluster 2 (Top Middle)
    { id: 7, x: 5, y: 8 }, { id: 8, x: 6, y: 7 }, { id: 9, x: 5.5, y: 8.5 },
    { id: 10, x: 6.5, y: 8 }, { id: 11, x: 5, y: 7 }, { id: 12, x: 6, y: 9 },
    // Cluster 3 (Bottom Right)
    { id: 13, x: 8, y: 3 }, { id: 14, x: 9, y: 2.5 }, { id: 15, x: 8.5, y: 3.5 },
    { id: 16, x: 7.5, y: 2 }, { id: 17, x: 9.5, y: 3 }, { id: 18, x: 8, y: 4 }
];

// Initial random centroid positions
const initialCentroids = [
    { id: 'c1', x: 2, y: 8, color: '#e11d48' }, // Rose
    { id: 'c2', x: 8, y: 8, color: '#2563eb' }, // Blue
    { id: 'c3', x: 5, y: 2, color: '#16a34a' }  // Green
];

const COLORS = ['#e11d48', '#2563eb', '#16a34a'];

const KMeans = () => {
    const [points, setPoints] = useState(initialDataPoints.map(p => ({ ...p, clusterId: null, color: '#94a3b8' })));
    const [centroids, setCentroids] = useState(initialCentroids);
    const [step, setStep] = useState(0); // 0 = start, odd = assign, even = update
    const [isDone, setIsDone] = useState(false);

    // Euclidean distance helper
    const getDistance = (p1, p2) => Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

    const handleNextStep = () => {
        if (isDone) return;

        if (step % 2 === 0) {
            // Step A: Assign points to nearest centroid
            let changed = false;
            const newPoints = points.map(p => {
                let nearestDist = Infinity;
                let nearestCentroid = null;

                centroids.forEach(c => {
                    const d = getDistance(p, c);
                    if (d < nearestDist) {
                        nearestDist = d;
                        nearestCentroid = c;
                    }
                });

                if (p.clusterId !== nearestCentroid.id) changed = true;

                return { ...p, clusterId: nearestCentroid.id, color: nearestCentroid.color };
            });

            setPoints(newPoints);

            // If assignments didn't change, algorithm has converged
            if (!changed && step > 0) {
                setIsDone(true);
            } else {
                setStep(s => s + 1);
            }

        } else {
            // Step B: Update centroid positions to mean of clustered points
            const newCentroids = centroids.map(c => {
                const clusterPoints = points.filter(p => p.clusterId === c.id);
                if (clusterPoints.length === 0) return c; // Handle empty cluster edge case

                const sumX = clusterPoints.reduce((sum, p) => sum + p.x, 0);
                const sumY = clusterPoints.reduce((sum, p) => sum + p.y, 0);

                return {
                    ...c,
                    x: sumX / clusterPoints.length,
                    y: sumY / clusterPoints.length
                };
            });

            setCentroids(newCentroids);
            setStep(s => s + 1);
        }
    };

    const reset = () => {
        setPoints(initialDataPoints.map(p => ({ ...p, clusterId: null, color: '#94a3b8' })));
        setCentroids(initialCentroids);
        setStep(0);
        setIsDone(false);
    };

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed">
                    K-Means is an <strong>unsupervised learning</strong> algorithm. Unlike Regression or Classification where you have labels (answers), K-Means takes a dataset without labels and tries to group similar data points together into <InlineMath math="K" /> distinct clusters.
                </p>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Intuition</h2>
                <div className="bg-purple-50 text-purple-900 p-6 rounded-2xl border border-purple-100 italic">
                    <p>
                        Imagine scattering pins on a map for different store locations, and you want to build exactly <InlineMath math="K=3" /> warehouses to serve them efficiently.
                        You guess 3 random spots, assign each store to the closest warehouse, and then move the warehouse to the center of all stores assigned to it. You repeat this until nothing moves. That is K-Means!
                    </p>
                </div>
            </section>

            {/* Algorithm Logic */}
            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Step-by-Step Logic</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-white border border-stone-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-slate-200 text-xs flex items-center justify-center font-mono">1</span>
                            Assignment Step
                        </h4>
                        <p className="text-sm text-slate-600 mb-4">Assign each data point <InlineMath math="x^{(i)}" /> to the nearest cluster centroid <InlineMath math="\mu_k" />.</p>
                        <BlockMath math="c^{(i)} := \argmin_k ||x^{(i)} - \mu_k||^2" />
                    </div>
                    <div className="p-6 bg-white border border-stone-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-slate-200 text-xs flex items-center justify-center font-mono">2</span>
                            Update Step
                        </h4>
                        <p className="text-sm text-slate-600 mb-4">Move each centroid to the mean (average) of the points assigned to it.</p>
                        <BlockMath math="\mu_k := \frac{1}{|C_k|} \sum_{i \in C_k} x^{(i)}" />
                    </div>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mt-6 shadow-sm">
                    <h4 className="font-bold text-slate-800 mb-2">The Objective Function: WCSS</h4>
                    <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                        What is K-Means actually trying to minimize? It minimizes the <strong>Within-Cluster Sum of Squares (WCSS)</strong>, which is the sum of squared distances between each point and its assigned centroid.
                    </p>
                    <div className="text-center overflow-x-auto">
                        <BlockMath math="WCSS = \sum_{k=1}^{K} \sum_{i \in C_k} ||x^{(i)} - \mu_k||^2" />
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Interactive Simulation</h2>
                <p className="text-slate-600">
                    Watch the algorithm converge. Click <strong>"Next Step"</strong> to alternate between assigning points to the closest <span className="text-2xl leading-none">★</span> centroid, and moving the centroid to the center of its new points.
                </p>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col lg:flex-row gap-8">

                    <div className="flex-1 min-h-[400px]">
                        {/* Note: We use ScatterChart and treat centroids as a separate dataset with different shapes */}
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis type="number" dataKey="x" name="X" domain={[0, 11]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <YAxis type="number" dataKey="y" name="Y" domain={[0, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <ZAxis type="number" range={[100, 400]} />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} />

                                {/* Data Points */}
                                <Scatter name="Data Points" data={points} isAnimationActive={true}>
                                    {points.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Scatter>

                                {/* Centroids drawn as larger stars */}
                                <Scatter name="Centroids" data={centroids} shape="star" isAnimationActive={true}>
                                    {centroids.map((entry, index) => (
                                        <Cell key={`centroid-cell-${index}`} fill={entry.color} />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="w-full lg:w-72 flex flex-col justify-center space-y-6 bg-stone-50 p-6 rounded-xl border border-stone-200">

                        <div className="text-center pb-4 border-b border-stone-200">
                            <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-2">Algorithm Status</div>
                            <div className={`text-xl font-serif font-bold ${isDone ? 'text-emerald-600' : 'text-slate-800'}`}>
                                {isDone ? "Converged!" : (
                                    step === 0 ? "Initial State" :
                                        step % 2 === 1 ? "Points Assigned" : "Centroids Updated"
                                )}
                            </div>
                            <div className="text-xs text-slate-400 mt-1">Iteration {(Math.floor(step / 2))}</div>
                        </div>

                        <button
                            onClick={handleNextStep}
                            disabled={isDone}
                            className={`w-full py-3 px-4 rounded-xl font-bold text-white transition-all shadow-md ${isDone ? 'bg-slate-300 cursor-not-allowed shadow-none' : 'bg-slate-900 hover:bg-slate-800 hover:-translate-y-0.5'}`}
                        >
                            {isDone ? "Algorithm Finished" : "Next Step"}
                        </button>

                        <button
                            onClick={reset}
                            className="w-full py-3 px-4 rounded-xl font-bold text-slate-600 bg-white border border-stone-300 hover:bg-stone-100 transition-colors"
                        >
                            Reset Simulation
                        </button>

                    </div>
                </div>
            </section>

            {/* Advanced Topics */}
            <section id="advanced" className="space-y-8 pt-8 border-t border-stone-200 mt-12">
                <h2 className="text-3xl font-serif font-bold text-slate-900 pb-2">Choosing K & Initialization</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg">The Elbow Method</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            How do you know what <InlineMath math="K" /> should be? If you plot the WCSS against different values of <InlineMath math="K" />, the WCSS will always decrease as <InlineMath math="K" /> increases.
                            However, there is usually a point where the curve violently flattens out, looking like an "elbow". This point represents the optimal number of clusters where adding more clusters doesn't provide much better modeling of the data.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg">K-Means++ Initialization</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Standard K-Means picks the initial centroids completely at random. If it picks badly (e.g., all 3 centroids in the same corner), it might converge to a terrible "local minimum".
                            <br /><br />
                            <strong>K-Means++</strong> solves this by forcing the initial centroids to be placed far away from each other. It picks the first one randomly, and then picks subsequent centroids with a probability proportional to their squared distance from the closest existing centroid.
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default KMeans;
