import React, { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import { Crosshair, Ruler, Type } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, ReferenceArea, ReferenceDot } from 'recharts';

const KNearestNeighbors = () => {
    // Interactive Demo State
    const [kValue, setKValue] = useState(3);
    const [targetX, setTargetX] = useState(5.0);
    const [targetY, setTargetY] = useState(5.0);

    // Hardcoded dataset (2 classes: Orange and Purple)
    const rawData = [
        // Class A (Orange) - Roughly bottom left
        { id: 1, x: 2, y: 3, class: 'Orange' },
        { id: 2, x: 3, y: 3.5, class: 'Orange' },
        { id: 3, x: 2.5, y: 2, class: 'Orange' },
        { id: 4, x: 4, y: 4, class: 'Orange' },
        { id: 5, x: 3.5, y: 2.5, class: 'Orange' },
        { id: 11, x: 1.5, y: 5, class: 'Orange' },
        { id: 12, x: 4.5, y: 3, class: 'Orange' },

        // Class B (Purple) - Roughly top right
        { id: 6, x: 6, y: 7, class: 'Purple' },
        { id: 7, x: 7, y: 6.5, class: 'Purple' },
        { id: 8, x: 8, y: 8, class: 'Purple' },
        { id: 9, x: 5.5, y: 8.5, class: 'Purple' },
        { id: 10, x: 7.5, y: 5.5, class: 'Purple' },
        { id: 13, x: 9, y: 6, class: 'Purple' },
        { id: 14, x: 6.5, y: 9, class: 'Purple' },

        // Mixed/Border points for interesting K results
        { id: 15, x: 4.5, y: 6.5, class: 'Purple' },
        { id: 16, x: 5.5, y: 4.5, class: 'Orange' }
    ];

    const getDistance = (p1X, p1Y, p2) => Math.sqrt(Math.pow(p1X - p2.x, 2) + Math.pow(p1Y - p2.y, 2));

    // Calculate nearest neighbors dynamically
    const calculateKNN = () => {
        // Calculate distances for all points
        let distances = rawData.map(point => ({
            ...point,
            dist: getDistance(targetX, targetY, point)
        }));

        // Sort by distance (ascending)
        distances.sort((a, b) => a.dist - b.dist);

        // Slice the top K
        const nearest = distances.slice(0, kValue);

        // Determine longest radius to draw the bounding circle
        const maxDist = nearest.length > 0 ? nearest[nearest.length - 1].dist : 0;

        // Perform majority vote
        let orangeCount = 0;
        let purpleCount = 0;
        nearest.forEach(p => {
            if (p.class === 'Orange') orangeCount++;
            else purpleCount++;
        });

        const predictedClass = orangeCount > purpleCount ? 'Orange' : (purpleCount > orangeCount ? 'Purple' : 'Tie');

        return { nearest, maxDist, orangeCount, purpleCount, predictedClass };
    };

    const result = calculateKNN();

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    <strong>K-Nearest Neighbors (KNN)</strong> is arguably the most intuitive algorithm in Machine Learning. Often described as a "lazy learner," KNN doesn't actually build a complex mathematical model during a training phase. Instead, it simply memorizes the entire training dataset. When asked to classify a new, unseen data point, it looks at the <InlineMath math="K" /> data points mathematically closest to it and takes a majority vote.
                </p>
                <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
                    <h4 className="font-bold text-amber-900">Instance-Based Learning</h4>
                    <p className="text-sm text-amber-800 mt-2">
                        Because KNN has no explicit training phase, adding new data is instant and effortless. However, it requires significant memory to store all the data, and classifying a new point can be computationally expensive since it has to calculate distances to <em>every single point</em> in the database.
                    </p>
                </div>
            </section>

            {/* Key Concepts */}
            <section id="concepts" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">How it works</h2>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <div className="flex gap-4 items-start bg-slate-50 p-5 rounded-xl border border-slate-200">
                            <Ruler className="text-sky-600 mt-1 shrink-0" />
                            <div>
                                <h4 className="font-bold text-slate-800 text-lg">1. Distance Metrics</h4>
                                <p className="text-sm text-slate-600 leading-relaxed mt-1">
                                    To find the "nearest" neighbors, we need a way to measure distance. The most common method is <strong>Euclidean Distance</strong> (straight-line distance), but Manhattan distance or Minkowski distance are also used depending on the data type.
                                </p>
                                <div className="mt-2 bg-white px-3 py-2 border border-slate-200 rounded text-center text-sm shadow-sm inline-block">
                                    <InlineMath math="d(p, q) = \sqrt{\sum (p_i - q_i)^2}" />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start bg-slate-50 p-5 rounded-xl border border-slate-200">
                            <Crosshair className="text-indigo-600 mt-1 shrink-0" />
                            <div>
                                <h4 className="font-bold text-slate-800 text-lg">2. Choosing K</h4>
                                <p className="text-sm text-slate-600 leading-relaxed mt-1">
                                    <InlineMath math="K" /> represents the number of neighbors to consider. <br /><br />
                                    <strong>Small K (e.g., K=1):</strong> Highly responsive to local anomalies resulting in complex decision boundaries (High Variance). Overfits easily.<br />
                                    <strong>Large K (e.g., K=20):</strong> Smoother decision boundaries (High Bias). May underfit by letting larger classes dominate.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 flex flex-col items-center justify-center text-center gap-4">
                        <h4 className="font-bold text-indigo-900 text-xl">3. The Majority Vote</h4>
                        <p className="text-indigo-800 text-sm leading-relaxed max-w-sm">
                            Once the algorithm has found the <InlineMath math="K" /> closest points, it simply counts how many belong to each class. The class with the highest representation wins the vote!
                            <br /><br />
                            <em>(Tip: It is common practice to select an odd number for <InlineMath math="K" /> when classifying between two classes to avoid absolute ties).</em>
                        </p>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8 pt-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    Interactive KNN Visualizer
                </h2>
                <p className="text-slate-600">
                    Below is a scatter plot containing two classes: <strong>Orange</strong> and <strong>Purple</strong>.
                    <br />
                    Drag the sliders to move the <strong>Black Target Point</strong> across the map. Adjust <strong><InlineMath math="K" /></strong> to see how changing the number of neighbors drastically alters the final prediction! Notice what happens near the borders.
                </p>

                <div className="bg-white p-6 flex flex-col xl:flex-row gap-8 rounded-2xl border border-stone-200 shadow-sm">

                    {/* Controls */}
                    <div className="w-full xl:w-80 flex flex-col space-y-8 bg-stone-50 p-6 rounded-xl border border-stone-200 shrink-0">
                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                    Target X Coordinate
                                </label>
                                <span className="text-sm text-slate-900 font-mono font-bold">{targetX.toFixed(1)}</span>
                            </div>
                            <input
                                type="range" min="1" max="9" step="0.5" value={targetX}
                                onChange={(e) => setTargetX(parseFloat(e.target.value))}
                                className="w-full accent-slate-800"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                    Target Y Coordinate
                                </label>
                                <span className="text-sm text-slate-900 font-mono font-bold">{targetY.toFixed(1)}</span>
                            </div>
                            <input
                                type="range" min="1" max="9" step="0.5" value={targetY}
                                onChange={(e) => setTargetY(parseFloat(e.target.value))}
                                className="w-full accent-slate-800"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-indigo-700 flex items-center gap-2">
                                    K Neighbors
                                </label>
                                <span className="text-sm text-indigo-900 font-mono font-bold">{kValue}</span>
                            </div>
                            <input
                                type="range" min="1" max="15" step="1" value={kValue}
                                onChange={(e) => setKValue(parseInt(e.target.value))}
                                className="w-full accent-indigo-600"
                            />
                        </div>

                        {/* Real-time Results Banner */}
                        <div className={`mt-auto p-5 rounded-xl border-2 transition-colors duration-300 ${result.predictedClass === 'Orange' ? 'bg-orange-50 border-orange-400' :
                                result.predictedClass === 'Purple' ? 'bg-purple-50 border-purple-400' :
                                    'bg-slate-100 border-slate-300'
                            }`}>
                            <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 border-b border-white/50 pb-2">
                                Final Prediction
                            </div>

                            <div className="flex justify-between items-center mb-4">
                                <span className={`text-2xl font-black ${result.predictedClass === 'Orange' ? 'text-orange-600' :
                                        result.predictedClass === 'Purple' ? 'text-purple-600' :
                                            'text-slate-600'
                                    }`}>
                                    {result.predictedClass.toUpperCase()}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm font-bold bg-white/60 p-2 rounded">
                                <span className="text-orange-600">Orange: {result.orangeCount}</span>
                                <span className="text-purple-600">Purple: {result.purpleCount}</span>
                            </div>
                        </div>
                    </div>

                    {/* Chart Visualization */}
                    <div className="flex-1 min-h-[400px] relative bg-slate-50 border border-slate-200 rounded-xl overflow-hidden p-4">

                        {/* Dynamic Custom Legend */}
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur border border-slate-200 p-2 rounded shadow-sm z-10 text-[10px] font-bold space-y-1">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500 mr-1 border border-orange-600"></div> Orange Class</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500 mr-1 border border-purple-600"></div> Purple Class</div>
                            <div className="flex items-center gap-2 mt-2 pt-1 border-t border-slate-200"><Crosshair size={12} className="text-slate-800 mr-1" /> Target Point</div>
                        </div>

                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e1e4e8" />
                                <XAxis type="number" dataKey="x" domain={[0, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <YAxis type="number" dataKey="y" domain={[0, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />

                                {/* Draw the radius encompassing exactly the Kth closest point */}
                                <ReferenceDot
                                    r={result.maxDist * 32} // Multiplier visual scaling
                                    x={targetX}
                                    y={targetY}
                                    fill={
                                        result.predictedClass === 'Orange' ? 'rgba(249, 115, 22, 0.1)' :
                                            result.predictedClass === 'Purple' ? 'rgba(168, 85, 247, 0.1)' :
                                                'rgba(148, 163, 184, 0.1)'
                                    }
                                    stroke={
                                        result.predictedClass === 'Orange' ? '#f97316' :
                                            result.predictedClass === 'Purple' ? '#a855f7' :
                                                '#94a3b8'
                                    }
                                    strokeOpacity={0.5}
                                    strokeDasharray="5 5"
                                    isFront={false}
                                />

                                {/* Interactive Target Point Crosshair */}
                                <ReferenceDot
                                    r={6}
                                    x={targetX}
                                    y={targetY}
                                    fill="#1e293b"
                                    stroke="#fff"
                                    strokeWidth={2}
                                    isFront={true}
                                />

                                {/* Render Raw Data Points */}
                                <Scatter name="Data Points" data={rawData} isAnimationActive={false}>
                                    {rawData.map((entry, index) => {
                                        const isNeighbor = result.nearest.find(n => n.id === entry.id);
                                        const color = entry.class === 'Orange' ? '#f97316' : '#a855f7';

                                        return (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={color}
                                                stroke={isNeighbor ? '#fff' : color}
                                                strokeWidth={isNeighbor ? 2 : 0}
                                                opacity={isNeighbor ? 1 : 0.6}
                                            />
                                        )
                                    })}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default KNearestNeighbors;
