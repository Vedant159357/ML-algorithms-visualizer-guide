import React, { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import { Activity, Minimize2, MoveDiagonal } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

const PCAComponent = () => {
    // Interactive Demo State
    const [rotation, setRotation] = useState(45); // Degrees of the projection line (Principal Component)

    // A dataset of highly correlated 2D points (e.g., Height vs Weight)
    // Centered around (0,0) for easiest mathematical visualization
    const rawData = [
        { id: 1, x: -4, y: -3.8 },
        { id: 2, x: -3, y: -2.5 },
        { id: 3, x: -2, y: -2.2 },
        { id: 4, x: -1, y: -0.5 },
        { id: 5, x: 0, y: 0.2 },
        { id: 6, x: 1, y: 0.8 },
        { id: 7, x: 2, y: 2.5 },
        { id: 8, x: 3, y: 2.9 },
        { id: 9, x: 4, y: 4.1 },
        { id: 10, x: -2.5, y: -3.5 },
        { id: 11, x: 2.5, y: 1.5 },
        { id: 12, x: 1.5, y: 2.2 },
        { id: 13, x: -1.5, y: -1.2 }
    ];

    // Mathematical projection logic
    // Convert angle to radians
    const rad = (rotation * Math.PI) / 180;

    // The unit vector of the projection line (the "Principal Component" we are testing)
    const unitVector = { x: Math.cos(rad), y: Math.sin(rad) };

    let totalVariance = 0; // Variance after projection onto our line
    let originalVariance = 0; // Total 2D variance of the raw points (constant)

    const projectedData = rawData.map(p => {
        // Original Variance (Sum of squared distances from origin since data is centered)
        originalVariance += (p.x * p.x) + (p.y * p.y);

        // Dot product to project the 2D point (x,y) onto the 1D line defined by the unit vector
        // This gives us the scalar magnitude along the line
        const scalarProjection = (p.x * unitVector.x) + (p.y * unitVector.y);

        // Variance calculation (sum of squared scalar distances since mean is 0)
        totalVariance += (scalarProjection * scalarProjection);

        // To draw the point *on* the chart's line, we multiply magnitude back against the unit vector
        return {
            ...p,
            projX: scalarProjection * unitVector.x,
            projY: scalarProjection * unitVector.y,
            scalar: scalarProjection // the actual 1D value
        };
    });

    // Normalize variances for the UI progress bar
    // The optimal line (PC1) will capture the mathematical maximum possible variance.
    const varianceRetained = (totalVariance / originalVariance) * 100;

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    <strong>Principal Component Analysis (PCA)</strong> is the undisputed king of Dimensionality Reduction. It is an unsupervised statistical technique used to simplify massive datasets by crushing hundreds of features down into just a few critical ones, all while attempting to preserve as much original information (variance) as mathematically possible.
                </p>
                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg">
                    <h4 className="font-bold text-emerald-900">The Curse of Dimensionality</h4>
                    <p className="text-sm text-emerald-800 mt-2">
                        Machine Learning models struggle when fed too many features (columns). Processing times explode, and models begin to memorize noise (overfitting). PCA elegantly solves this by replacing highly correlated features (like "Square Footage" and "Number of Bathrooms") with a single, composite feature ("House Size") that captures the underlying trend of the data.
                    </p>
                </div>
            </section>

            {/* Core Concepts */}
            <section id="concepts" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    How PCA Finds the "Best" Line
                </h2>

                <p className="leading-relaxed text-slate-700">
                    If you want to compress 2D points onto a 1D line, you can draw an infinite number of lines through the data. PCA seeks the single line that mathematically <strong>Maximizes the Variance</strong> of the projected points.
                </p>

                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-4">
                        <div className="bg-sky-100 p-3 rounded-full text-sky-700"><MoveDiagonal size={24} /></div>
                        <h4 className="font-bold text-slate-900">1. Decorrelation</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            PCA guarantees that the new "Principal Components" it creates are completely uncorrelated (orthogonal / at 90-degree angles to each other). If PC1 measures "Size", PC2 measures something entirely different, like "Age".
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-4">
                        <div className="bg-indigo-100 p-3 rounded-full text-indigo-700"><Activity size={24} /></div>
                        <h4 className="font-bold text-slate-900">2. Maximize Variance</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Information is Variance. If all projected points bunch up into a single dot, variance is 0, and all information is lost! PCA finds the rotation where the points are spread out as vastly as possible.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-4">
                        <div className="bg-rose-100 p-3 rounded-full text-rose-700"><Minimize2 size={24} /></div>
                        <h4 className="font-bold text-slate-900">3. Minimize Error</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Mathematically, maximizing the spread (variance) along the line is identically equal to minimizing the squared distances (error) from the original points to the new line.
                        </p>
                    </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 overflow-x-auto">
                    <h4 className="font-bold text-slate-900 text-sm mb-3 text-center uppercase tracking-widest">The Linear Algebra Behind It</h4>
                    <div className="text-center text-slate-700">
                        <BlockMath math="C = \frac{1}{n-1}X^T X" />
                        <p className="text-sm mt-3 text-slate-500">
                            The Principal Components are the <strong>Eigenvectors</strong> of the data's Covariance Matrix (<InlineMath math="C" />). The amount of variance they each capture is defined by their corresponding <strong>Eigenvalues</strong>.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8 pt-6 border-t border-stone-200">
                <div className="flex flex-col gap-2">
                    <h2 className="text-3xl font-serif font-bold text-slate-900">Interactive Projection Simulator</h2>
                    <p className="text-slate-600">
                        Below is a 2D dataset with high correlation (the dots form a diagonal shape). We want to compress it into 1 Dimension (a single line).
                        <br />
                        <strong>Drag the slider</strong> to rotate the dashed projection line. Notice how the blue dots cast a "shadow" onto the line resulting in the new maroon points. Watch the <strong>Variance Retained</strong> meter—your goal is to find the angle that maximizes it!
                    </p>
                </div>

                <div className="bg-white p-6 flex flex-col xl:flex-row gap-8 rounded-2xl border border-stone-200 shadow-sm">

                    {/* Controls */}
                    <div className="w-full xl:w-96 flex flex-col space-y-6 bg-slate-50 p-6 rounded-xl border border-slate-200 shrink-0">
                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                                    Rotate Line (Degrees)
                                </label>
                                <span className="text-sm text-indigo-700 font-mono font-bold">{rotation}°</span>
                            </div>
                            <input
                                type="range" min="0" max="180" step="1" value={rotation}
                                onChange={(e) => setRotation(parseInt(e.target.value))}
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                            />
                        </div>

                        {/* Real-time Stats Panel */}
                        <div className="mt-4 p-4 bg-white border border-slate-200 rounded-lg shadow-sm space-y-4">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center border-b border-slate-100 pb-2">Information Preservation</h4>

                            <div>
                                <div className="flex justify-between items-center text-xs font-bold mb-1">
                                    <span className={varianceRetained > 90 ? 'text-emerald-600' : 'text-slate-600'}>Variance Retained</span>
                                    <span className={`font-mono ${varianceRetained > 90 ? 'text-emerald-600' : 'text-slate-600'}`}>{varianceRetained.toFixed(1)}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-300 ${varianceRetained > 90 ? 'bg-emerald-500' :
                                                varianceRetained > 50 ? 'bg-amber-400' : 'bg-rose-500'
                                            }`}
                                        style={{ width: `${varianceRetained}%` }}
                                    ></div>
                                </div>
                                <p className="text-[10px] text-slate-500 mt-2 text-center">
                                    {varianceRetained > 95 ? "✨ Perfect! You found the 1st Principal Component!" :
                                        varianceRetained < 10 ? "⚠️ Terrible! All points are crushed together." :
                                            "Keep rotating to maximize the spread."}
                                </p>
                            </div>
                        </div>

                        <div className="text-[11px] text-slate-500 leading-relaxed bg-indigo-50/50 p-3 rounded border border-indigo-100 opacity-80 mt-auto">
                            <strong>Note:</strong> By projecting 2D data onto a 1D line, we permanently lose the geometric "distance" error. PCA ensures the least possible harm is done during compression.
                        </div>
                    </div>

                    {/* Chart Visualization */}
                    <div className="flex-1 w-full h-[400px] relative bg-white border border-slate-200 rounded-xl overflow-hidden p-4 shadow-inner">

                        {/* Dynamic Custom Legend */}
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur border border-slate-200 p-2 rounded shadow-sm z-10 text-[10px] font-bold space-y-2">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-300"></div> Original 2D Data</div>
                            <div className="flex items-center gap-2 mt-1"><div className="w-3 h-3 rounded-full bg-rose-600 shadow-[0_0_5px_rgba(225,29,72,0.8)]"></div> 1D Projected Point</div>
                            <div className="flex items-center gap-2 mt-2 pt-1 border-t border-slate-100/50"><div className="w-4 h-[2px] bg-slate-800"></div> Projection Vector</div>
                        </div>

                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis type="number" dataKey="x" domain={[-6, 6]} stroke="#cbd5e1" tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#cbd5e1' }} />
                                <YAxis type="number" dataKey="y" domain={[-6, 6]} stroke="#cbd5e1" tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#cbd5e1' }} />

                                {/* The rotating 1D Projection Line */}
                                {/* Need a very long line to act as the infinite axis. 20 * unit vector */}
                                <ReferenceLine
                                    segment={[
                                        { x: -20 * unitVector.x, y: -20 * unitVector.y },
                                        { x: 20 * unitVector.x, y: 20 * unitVector.y }
                                    ]}
                                    stroke="#1e293b"
                                    strokeWidth={1}
                                    strokeDasharray="4 4"
                                />

                                {/* Render Projection Error Lines (Shadows) */}
                                {projectedData.map((entry, index) => (
                                    <ReferenceLine
                                        key={`err-${index}`}
                                        segment={[
                                            { x: entry.x, y: entry.y },
                                            { x: entry.projX, y: entry.projY }
                                        ]}
                                        stroke="#94a3b8"
                                        strokeWidth={1}
                                        strokeDasharray="2 2"
                                        strokeOpacity={0.4}
                                        isFront={false}
                                    />
                                ))}

                                {/* Original 2D Data Points */}
                                <Scatter name="Original Data" data={rawData} isAnimationActive={false}>
                                    {rawData.map((entry, index) => (
                                        <Cell key={`orig-${index}`} fill="#cbd5e1" stroke="#94a3b8" />
                                    ))}
                                </Scatter>

                                {/* Projected 1D Data Points (lying exactly on the line) */}
                                <Scatter name="Projected Data" data={projectedData} isAnimationActive={false}>
                                    <XAxis type="number" dataKey="projX" xAxisId="proj" hide />
                                    <YAxis type="number" dataKey="projY" yAxisId="proj" hide />
                                    {projectedData.map((entry, index) => (
                                        <Cell key={`proj-${index}`} fill="#e11d48" stroke="#fff" strokeWidth={1} />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default PCAComponent;
