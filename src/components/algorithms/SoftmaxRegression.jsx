import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#e11d48', '#2563eb', '#16a34a']; // Rose, Blue, Green
const CLASSES = ['Cat', 'Dog', 'Bird'];

const SoftmaxRegression = () => {
    // State for raw scores (logits)
    const [logits, setLogits] = useState([2.0, 1.0, 0.1]);

    // Calculate probabilities using Softmax
    const probabilities = useMemo(() => {
        const maxLogit = Math.max(...logits); // For numerical stability
        const expValues = logits.map(logit => Math.exp(logit - maxLogit));
        const sumExp = expValues.reduce((a, b) => a + b, 0);
        return expValues.map(exp => exp / sumExp);
    }, [logits]);

    // Data for charts
    const chartData = useMemo(() => {
        return CLASSES.map((className, index) => ({
            name: className,
            logit: logits[index],
            probability: probabilities[index],
            percentage: (probabilities[index] * 100).toFixed(1)
        }));
    }, [logits, probabilities]);

    const handleLogitChange = (index, value) => {
        const newLogits = [...logits];
        newLogits[index] = parseFloat(value);
        setLogits(newLogits);
    };

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed">
                    Softmax Regression (also known as Multinomial Logistic Regression) is a generalization of Logistic Regression designed to handle <strong>multi-class classification</strong> problems. While Logistic Regression classifies into two categories (binary), Softmax can classify into three or more mutually exclusive categories.
                </p>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Intuition</h2>
                <div className="bg-sky-50 text-sky-900 p-6 rounded-2xl border border-sky-100 italic">
                    <p>
                        Imagine a neural network layer predicting what an image contains. It outputs raw, unbounded numbers called <strong>"logits"</strong> (e.g., Cat: 4.5, Dog: 1.2, Bird: -2.0).
                        It is hard to interpret these raw numbers. The Softmax function takes these logits and squashes them into a beautiful probability distribution: every value becomes positive, and <strong>they all sum up perfectly to 1.0 (100%)</strong>.
                    </p>
                </div>
            </section>

            {/* Mathematical Formula */}
            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Mathematical Formulation</h2>

                <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center py-8">
                    <p className="text-sm text-slate-500 mb-4 uppercase tracking-widest font-semibold">The Softmax Function</p>
                    <BlockMath math="\sigma(z)_i = \frac{e^{z_i}}{\sum_{j=1}^{K} e^{z_j}}" />
                    <p className="text-sm text-slate-500 mt-4 max-w-2xl mx-auto text-left">
                        — where <InlineMath math="z" /> is a vector of raw scores (logits), and <InlineMath math="\sigma(z)_i" /> is the predicted probability for class <InlineMath math="i" /> among <InlineMath math="K" /> total classes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h4 className="font-bold text-slate-800 mb-3 border-b border-slate-200 pb-2">Why Exponentiate? (<InlineMath math="e^z" />)</h4>
                        <ul className="space-y-3 text-sm text-slate-600 list-disc list-inside">
                            <li>It ensures all transformed values are strictly <strong>positive</strong>. You cannot have a negative probability.</li>
                            <li>It <strong>amplifies the maximum value</strong>. If one logit is slightly larger than the others, exponentiating makes it significantly larger, pushing its probability towards 100% (hence "soft-max").</li>
                        </ul>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
                        <h4 className="font-bold text-slate-800 mb-3 border-b border-stone-100 pb-2">Cross-Entropy Loss</h4>
                        <p className="text-xs text-slate-600 mb-3 leading-relaxed">The cost function used to train Softmax models. It penalizes the model based on how far the predicted probability is from the actual truth label (which is 1 for the correct class, 0 for the others).</p>
                        <BlockMath math='J(\Theta) = - \frac{1}{m} \sum_{i=1}^{m} \sum_{k=1}^{K} y_k^{(i)} \log(\hat{p}_k^{(i)})' />
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Interactive Softmax Visualizer</h2>
                <p className="text-slate-600">
                    Adjust the raw logic scores (Logits) below. Notice how the Softmax function gracefully redistributes the probabilities so that they always sum to 1.0 (100%).
                </p>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col lg:flex-row gap-8">

                    {/* Left: Interactive Controls */}
                    <div className="w-full lg:w-80 flex flex-col space-y-6 bg-stone-50 p-6 rounded-xl border border-stone-200">
                        <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest border-b border-stone-200 pb-2">
                            Raw Scores (Logits)
                        </div>

                        {CLASSES.map((className, index) => (
                            <div key={className} className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                                        {className} <InlineMath math={`z_${index + 1}`} />
                                    </label>
                                    <span className="font-mono font-bold text-slate-600">{logits[index].toFixed(1)}</span>
                                </div>
                                <input
                                    type="range"
                                    min="-5"
                                    max="10"
                                    step="0.1"
                                    value={logits[index]}
                                    onChange={(e) => handleLogitChange(index, e.target.value)}
                                    className="w-full"
                                    style={{ accentColor: COLORS[index] }}
                                />
                            </div>
                        ))}

                        <div className="mt-4 pt-4 border-t border-stone-200">
                            <h4 className="font-semibold text-slate-700 text-sm mb-3">Calculated Output:</h4>
                            <div className="space-y-2">
                                {CLASSES.map((className, index) => (
                                    <div key={`calc-${className}`} className="flex justify-between text-sm">
                                        <span className="text-slate-600">P({className}):</span>
                                        <span className="font-mono font-bold" style={{ color: COLORS[index] }}>
                                            {(probabilities[index] * 100).toFixed(1)}%
                                        </span>
                                    </div>
                                ))}
                                <div className="flex justify-between text-sm border-t border-stone-200 pt-2 font-bold text-slate-900">
                                    <span>Sum:</span>
                                    <span className="font-mono">100.0%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Charts */}
                    <div className="flex-1 flex flex-col gap-8">
                        <div className="h-64 basis-1/2 flex flex-col">
                            <h4 className="text-center font-serif font-bold text-slate-700 mb-2">Raw Logits (Input)</h4>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                    <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 13, fontWeight: 'bold' }} />
                                    <YAxis domain={[-5, 10]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                    <RechartsTooltip cursor={{ fill: '#f8fafc' }} formatter={(value) => value.toFixed(2)} />
                                    <Bar dataKey="logit" radius={[4, 4, 0, 0]}>
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="h-64 basis-1/2 flex flex-col">
                            <h4 className="text-center font-serif font-bold text-slate-700 mb-2">Softmax Probabilities (Output)</h4>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                    <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 13, fontWeight: 'bold' }} />
                                    <YAxis domain={[0, 1]} tickFormatter={(val) => `${(val * 100).toFixed(0)}%`} stroke="#9ca3af" />
                                    <RechartsTooltip cursor={{ fill: '#f8fafc' }} formatter={(value) => `${(value * 100).toFixed(1)}%`} />
                                    <Bar dataKey="probability" radius={[4, 4, 0, 0]}>
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-prob-${index}`} fill={COLORS[index]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                </div>
            </section>

            {/* Advanced Topics */}
            <section id="advanced" className="space-y-8 pt-8 border-t border-stone-200 mt-12">
                <h2 className="text-3xl font-serif font-bold text-slate-900 pb-2">Properties of Softmax</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg">Translation Invariance</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            A fascinating mathematical property of Softmax is that if you add or subtract the exact same constant <InlineMath math="c" /> to all input logits, the resulting probabilities <strong>do not change at all</strong>.
                        </p>
                        <div className="bg-slate-50 p-4 rounded-lg font-mono text-xs text-slate-700 overflow-x-auto text-center">
                            Softmax([100, 101, 102]) === Softmax([0, 1, 2])
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            This is why, in practice, we usually subtract the maximum logit before computing the exponentials to prevent numerical overflow (e.g., trying to calculate <InlineMath math="e^{1000}" /> which results in Infinity in computers).
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg">Relationship to Neural Networks</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Softmax Regression is exactly equivalent to a Neural Network with zero hidden layers and a Softmax output layer. In Deep Learning, almost every classification network (like CNNs identifying objects or LLMs predicting the next word) uses a Softmax function as its very last layer to generate the final probability distribution.
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default SoftmaxRegression;
