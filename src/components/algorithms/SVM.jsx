import React, { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import { Scissors, Minimize, Layers } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

const SVM = () => {
    // Kernel Trick Demo State
    const [kernelDegree, setKernelDegree] = useState(0); // 0 to 1

    // 1D non-linearly separable data
    const rawData = [
        // Class A (Blue - Edges)
        { id: 1, x: -4, class: 'Blue' },
        { id: 2, x: -3.5, class: 'Blue' },
        { id: 3, x: -3, class: 'Blue' },
        { id: 4, x: 3, class: 'Blue' },
        { id: 5, x: 3.5, class: 'Blue' },
        { id: 6, x: 4, class: 'Blue' },

        // Class B (Red - Center)
        { id: 7, x: -1.5, class: 'Red' },
        { id: 8, x: -1, class: 'Red' },
        { id: 9, x: -0.5, class: 'Red' },
        { id: 10, x: 0, class: 'Red' },
        { id: 11, x: 0.5, class: 'Red' },
        { id: 12, x: 1, class: 'Red' },
        { id: 13, x: 1.5, class: 'Red' }
    ];

    // Transform data based on the kernel slider
    const transformedData = rawData.map(p => ({
        ...p,
        y: kernelDegree * (p.x * p.x) // At 0, y=0. At 1, y = x^2
    }));

    // The separating hyperplane (a line in 2D) that gradually appears in the correct place
    const hyperplaneY = 4 * kernelDegree;

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    <strong>Support Vector Machines (SVM)</strong> are powerful, highly versatile models capable of performing linear or nonlinear classification, regression, and even outlier detection. Unlike algorithms that simply try to find <em>any</em> line that separates classes, SVM tries to find the <strong>optimal</strong> line—the one that leaves the widest possible "street" (margin) between the distinct classes.
                </p>
                <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-lg">
                    <h4 className="font-bold text-rose-900">The "Support Vectors"</h4>
                    <p className="text-sm text-rose-800 mt-2">
                        The physical street is defined by the data points located right on the edge of the margins. These specific points are called <strong>Support Vectors</strong>. Astonishingly, if you deleted all the rest of the dataset and kept only the Support Vectors, the SVM's decision boundary would not change at all! The model is entirely supported by these boundary cases.
                    </p>
                </div>
            </section>

            {/* Core Concepts */}
            <section id="concepts" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Hard vs. Soft Margins</h2>

                <p className="leading-relaxed text-slate-700">
                    If our data is perfectly separable, we can enforce a <strong>Hard Margin</strong> where absolutely no data points are allowed inside the "street." However, real-world data is messy and contains outliers.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 flex flex-col items-center text-center gap-4">
                        <div className="bg-white p-3 rounded-full shadow-sm"><Minimize className="text-slate-600" size={32} /></div>
                        <h4 className="font-bold text-slate-900 text-xl">The Regularization Parameter (<InlineMath math="C" />)</h4>
                        <p className="text-sm text-slate-600 leading-relaxed text-left">
                            SVM introduces a hyperparameter called <InlineMath math="C" /> to create a <strong>Soft Margin</strong>. It controls a trade-off:
                            <br /><br />
                            <strong>Small <InlineMath math="C" />:</strong> Creates a <em>wider</em> street, but allows more margin violations (outliers inside the street). Prioritizes a generalized model (Higher Bias, Lower Variance).<br /><br />
                            <strong>Large <InlineMath math="C" />:</strong> Creates a <em>narrower</em> street with very few violations. Prioritizes separating the training data perfectly (Lower Bias, Higher Variance).
                        </p>
                    </div>

                    <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 flex flex-col text-left gap-4">
                        <h4 className="font-bold text-indigo-900 text-xl border-b border-indigo-200 pb-2">The Mathematical Objective</h4>
                        <p className="text-sm text-indigo-800 leading-relaxed">
                            SVM formulates classification as an optimization problem. We want to maximize the margin, which mathematically equates to minimizing the length of the weight vector, <InlineMath math="||w||" />, subject to the constraint that all points are classified correctly (with a buffer zone).
                        </p>
                        <div className="bg-white p-4 rounded text-center border border-indigo-100 overflow-x-auto">
                            <BlockMath math="\min_{w, b} \frac{1}{2} ||w||^2" />
                            <p className="text-xs text-indigo-400 mt-2 font-mono">Subject to: <InlineMath math="y_i(w \cdot x_i + b) \ge 1" /></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Kernel Trick */}
            <section id="visual" className="space-y-8 pt-6 border-t border-stone-200">
                <div className="flex items-center gap-3 mb-2">
                    <Layers className="text-amber-500" size={32} />
                    <h2 className="text-3xl font-serif font-bold text-slate-900">The Magic of the "Kernel Trick"</h2>
                </div>
                <p className="text-slate-700 leading-relaxed">
                    What happens if your data is physically impossible to separate with a straight line? Look at the points below when the slider is at 0%. Red is trapped in the middle of Blue. A 1D line cannot split them.
                    <br /><br />
                    Instead of struggling to draw a curved line, SVM uses a <strong>Kernel Function</strong> to temporarily project the data into a higher-dimensional space (e.g., 2D) where a straight hyperplane <em>can</em> easily slice them apart!
                </p>

                <div className="bg-white p-6 flex flex-col xl:flex-row gap-8 rounded-2xl border border-stone-200 shadow-sm items-center">

                    {/* Controls */}
                    <div className="w-full xl:w-96 flex flex-col space-y-8 bg-amber-50 p-6 rounded-xl border border-amber-200 shrink-0">
                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-bold text-amber-900 uppercase tracking-wider">
                                    Apply Polynomial Kernel
                                </label>
                                <span className="text-sm text-amber-700 font-mono font-bold">{(kernelDegree * 100).toFixed(0)}%</span>
                            </div>
                            <input
                                type="range" min="0" max="1" step="0.01" value={kernelDegree}
                                onChange={(e) => setKernelDegree(parseFloat(e.target.value))}
                                className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                            />
                        </div>

                        <div className="bg-white p-4 rounded-lg shadow-sm font-mono text-sm text-center">
                            <strong>Transformation:</strong><br />
                            <InlineMath math={`(x) \\rightarrow (x,\\ ${kernelDegree > 0 ? (kernelDegree === 1 ? 'x^2' : `${kernelDegree.toFixed(2)}x^2`) : '0'})`} />
                        </div>

                        <div className="text-sm text-amber-800 leading-relaxed bg-amber-100/50 p-4 rounded border border-amber-200">
                            {kernelDegree === 0 && <span><strong>1D Space:</strong> Data is stuck on a flat line. Not linearly separable.</span>}
                            {kernelDegree > 0 && kernelDegree < 1 && <span><strong>Lifting...</strong> Projection into 2-Dimensions is underway.</span>}
                            {kernelDegree === 1 && <span><strong>2D Space:</strong> Data forms a parabola. The green hyper-plane easily separates them!</span>}
                        </div>
                    </div>

                    {/* Chart Visualization */}
                    <div className="flex-1 w-full h-[400px] relative bg-slate-50 border border-slate-200 rounded-xl overflow-hidden p-4">

                        {/* Dynamic Custom Legend */}
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur border border-slate-200 p-3 rounded shadow-sm z-10 text-[10px] font-bold space-y-2">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-blue-500"></div> Class 1</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-red-500"></div> Class -1</div>
                            {kernelDegree > 0.1 && <div className="flex items-center gap-2 mt-2 pt-1 border-t border-slate-200"><div className="w-4 h-1 bg-emerald-500 rounded"></div> Hyperplane</div>}
                        </div>

                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e1e4e8" vertical={false} />
                                <XAxis type="number" dataKey="x" domain={[-5, 5]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                {/* Dynamic YAxis based on kernel */}
                                <YAxis type="number" dataKey="y" domain={[-1, 16]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />

                                {/* The separating Hyperplane (Line) in 2D Space */}
                                {kernelDegree > 0.1 && (
                                    <ReferenceLine
                                        y={hyperplaneY}
                                        stroke="#10b981"
                                        strokeWidth={3}
                                        strokeDasharray="5 5"
                                        label={{ position: 'top', value: 'Decision Boundary', fill: '#059669', fontSize: 12, fontWeight: 'bold' }}
                                    />
                                )}

                                {/* Render Raw Data Points */}
                                <Scatter name="Data Points" data={transformedData} isAnimationActive={false}>
                                    {transformedData.map((entry, index) => {
                                        const color = entry.class === 'Red' ? '#ef4444' : '#3b82f6';
                                        return (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={color}
                                                stroke="#fff"
                                                strokeWidth={1}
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

export default SVM;
