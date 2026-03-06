import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

// Synthetic binary classification data (linearly separable)
const dataPoints = [
    { id: 1, x: 1, y: 1.5, class: 0 },
    { id: 2, x: 2, y: 2, class: 0 },
    { id: 3, x: 2.5, y: 1, class: 0 },
    { id: 4, x: 3, y: 2.5, class: 0 },
    { id: 5, x: 1.5, y: 2.8, class: 0 },

    { id: 6, x: 6, y: 5, class: 1 },
    { id: 7, x: 7, y: 6.5, class: 1 },
    { id: 8, x: 8, y: 5.5, class: 1 },
    { id: 9, x: 7.5, y: 4, class: 1 },
    { id: 10, x: 9, y: 7, class: 1 },
];

const COLORS = ['#e11d48', '#2563eb']; // 0: Rose, 1: Blue

const Perceptron = () => {
    // Perceptron state
    const [w1, setW1] = useState(0.5);   // weight for x
    const [w2, setW2] = useState(-0.8);  // weight for y
    const [bias, setBias] = useState(0); // bias (w0)
    const [learningRate] = useState(0.1);

    const [epoch, setEpoch] = useState(0);
    const [isConverged, setIsConverged] = useState(false);

    // Decision Boundary Line: w1*x + w2*y + b = 0 => y = -(w1/w2)*x - (b/w2)
    const boundaryLine = useMemo(() => {
        if (w2 === 0) return null; // Vertical line edge case

        const getPointAtX = (x) => -(w1 / w2) * x - (bias / w2);

        // We draw the line across the entire X axis of the chart (0 to 10)
        return [
            { x: -1, y: getPointAtX(-1) },
            { x: 11, y: getPointAtX(11) }
        ];
    }, [w1, w2, bias]);

    // Check classification accuracy
    const accuracyStats = useMemo(() => {
        let correct = 0;
        dataPoints.forEach(p => {
            const z = w1 * p.x + w2 * p.y + bias;
            const pred = z >= 0 ? 1 : 0;
            if (pred === p.class) correct++;
        });

        const isCurrentlyConverged = correct === dataPoints.length;
        if (isCurrentlyConverged && !isConverged) setIsConverged(true);
        if (!isCurrentlyConverged && isConverged) setIsConverged(false);

        return { correct, total: dataPoints.length };
    }, [w1, w2, bias, isConverged]);

    // Perform one step of Perceptron Learning Algorithm
    const handleStep = () => {
        if (isConverged) return;

        // Iterate through points and update on the first misclassified instance
        for (let i = 0; i < dataPoints.length; i++) {
            const p = dataPoints[i];
            const z = w1 * p.x + w2 * p.y + bias;
            const pred = z >= 0 ? 1 : 0;

            if (pred !== p.class) {
                // Error = Target - Prediction
                const error = p.class - pred;

                // Update rule: w = w + learningRate * error * input
                setW1(prev => prev + learningRate * error * p.x);
                setW2(prev => prev + learningRate * error * p.y);
                setBias(prev => prev + learningRate * error * 1); // input for bias is 1

                setEpoch(prev => prev + 1);
                return; // Break after one update to visualize step-by-step
            }
        }
    };

    const reset = () => {
        setW1(0.5);
        setW2(-0.8);
        setBias(0);
        setEpoch(0);
        setIsConverged(false);
    };

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed">
                    The Perceptron, invented in 1958 by Frank Rosenblatt, is the foundational building block of Artificial Neural Networks. It is a mathematical model of a biological neuron and serves as a simple, binary linear classifier.
                </p>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Intuition</h2>
                <div className="bg-amber-50 text-amber-900 p-6 rounded-2xl border border-amber-100 italic">
                    <p>
                        Imagine deciding whether to go for a run. You weigh different factors (inputs): Is it raining? (Weight: -5), Did you sleep well? (Weight: +3).
                        You multiply the inputs by their weights, sum them all up, and add a baseline threshold (bias).
                        If the final score is positive, the neuron "fires" (Outputs 1: You go for a run). Otherwise, it stays inactive (Outputs 0: You stay home).
                    </p>
                </div>
            </section>

            {/* Mathematical Formula */}
            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Mathematical Formulation</h2>

                <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center py-8">
                    <p className="text-sm text-slate-500 mb-4 uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
                        Forward Pass (Activation)
                    </p>
                    <BlockMath math='z = w_1 x_1 + w_2 x_2 + ... + w_n x_n + b = W^T X + b' />
                    <div className="mt-6 flex justify-center">
                        <div className="bg-slate-50 border border-slate-200 px-8 py-4 rounded-lg inline-block">
                            <BlockMath math="\hat{y} = \begin{cases} 1 & \text{if } z \ge 0 \\ 0 & \text{if } z < 0 \end{cases}" />
                            <p className="text-xs text-slate-500 mt-2">The Heaviside Step Function</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 mt-6">
                    <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl shadow-sm">
                        <h4 className="font-bold text-slate-800 mb-2">The Perceptron Learning Rule</h4>
                        <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                            How does it learn? It only updates weights when it makes a mistake. If it guesses Class 0 but the true label is Class 1, it adjusts its weights in the direction of the input data to correct the boundary.
                        </p>
                        <div className="text-center">
                            <BlockMath math="w_{new} = w_{old} + \alpha (y - \hat{y}) x" />
                        </div>
                        <p className="text-xs text-slate-500 text-center mt-2">— where <InlineMath math="\alpha" /> is the Learning Rate.</p>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Interactive Perceptron Training</h2>
                <p className="text-slate-600">
                    Click <strong>"Step"</strong> to apply the learning rule. The algorithm will find the first point it currently misclassifies and adjust its weights to fix the boundary. Notice how the line "swings" until separating all red and blue dots perfectly.
                </p>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col lg:flex-row gap-8">

                    {/* Left: Chart */}
                    <div className="flex-1 min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis type="number" dataKey="x" name="X1" domain={[0, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <YAxis type="number" dataKey="y" name="X2" domain={[0, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <RechartsTooltip cursor={{ strokeDasharray: '3 3' }} />

                                {/* Decision Boundary */}
                                {boundaryLine && (
                                    <ReferenceLine
                                        segment={[
                                            { x: boundaryLine[0].x, y: boundaryLine[0].y },
                                            { x: boundaryLine[1].x, y: boundaryLine[1].y }
                                        ]}
                                        stroke="#1e293b"
                                        strokeWidth={3}
                                        ifOverflow="hidden"
                                    />
                                )}

                                {/* Data Points */}
                                <Scatter name="Class 0" data={dataPoints.filter(p => p.class === 0)} fill={COLORS[0]} />
                                <Scatter name="Class 1" data={dataPoints.filter(p => p.class === 1)} fill={COLORS[1]} />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Right: Controls & Metrics */}
                    <div className="w-full lg:w-72 flex flex-col justify-center space-y-6 bg-stone-50 p-6 rounded-xl border border-stone-200">

                        <div className="text-center pb-4 border-b border-stone-200">
                            <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-2">Training Status</div>
                            <div className={`text-xl font-serif font-bold ${isConverged ? 'text-emerald-600' : 'text-amber-600'}`}>
                                {isConverged ? "Converged!" : "Learning..."}
                            </div>
                            <div className="text-xs text-slate-400 mt-1">Updates (Epochs): {epoch}</div>
                        </div>

                        <div className="space-y-3 bg-white p-4 rounded-lg border border-stone-200">
                            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Internal State</h4>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600"><InlineMath math="w_1" /> (X-weight):</span>
                                <span className="font-mono">{w1.toFixed(3)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600"><InlineMath math="w_2" /> (Y-weight):</span>
                                <span className="font-mono">{w2.toFixed(3)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600"><InlineMath math="b" /> (Bias):</span>
                                <span className="font-mono">{bias.toFixed(3)}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center text-sm font-bold text-slate-800">
                            <span>Accuracy:</span>
                            <span className={isConverged ? "text-emerald-600" : "text-amber-600"}>
                                {accuracyStats.correct} / {accuracyStats.total}
                            </span>
                        </div>

                        <button
                            onClick={handleStep}
                            disabled={isConverged}
                            className={`w-full py-3 px-4 rounded-xl font-bold text-white transition-all shadow-md ${isConverged ? 'bg-slate-300 cursor-not-allowed shadow-none' : 'bg-slate-900 hover:bg-slate-800 hover:-translate-y-0.5'}`}
                        >
                            {isConverged ? "Perfectly Separated" : "Train Step"}
                        </button>

                        <button
                            onClick={reset}
                            className="w-full py-3 px-4 rounded-xl font-bold text-slate-600 bg-white border border-stone-300 hover:bg-stone-100 transition-colors"
                        >
                            Reset Weights
                        </button>

                    </div>
                </div>
            </section>

            {/* Advanced Topics */}
            <section id="advanced" className="space-y-8 pt-8 border-t border-stone-200 mt-12">
                <h2 className="text-3xl font-serif font-bold text-slate-900 pb-2">Limitations: The XOR Problem</h2>
                <div className="bg-white p-6 rounded-2xl border border-rose-200 shadow-sm border-l-4">
                    <p className="text-slate-700 leading-relaxed">
                        In 1969, Marvin Minsky and Seymour Papert published a book detailing a major limitation of the single-layer Perceptron: it can only learn <strong>linearly separable</strong> patterns.
                        It cannot learn the XOR (Exclusive OR) function, where opposite corners of a square belong to one class and the other two corners belong to the other.
                        <br /><br />
                        This realization caused the first "AI Winter". The solution, discovered years later, was to stack multiple perceptrons together to form a <strong>Multi-Layer Perceptron (MLP)</strong> alongside non-linear activation functions (like the Sigmoid or ReLU), allowing the network to draw non-linear, curved decision boundaries.
                    </p>
                </div>
            </section>

        </div>
    );
};

export default Perceptron;
