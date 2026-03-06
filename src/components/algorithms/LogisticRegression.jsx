import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Scatter, ResponsiveContainer, ReferenceLine } from 'recharts';

// Synthetic classification data (1D feature mapped to 0 or 1)
const classificationData = [
    { x: 1, y: 0 },
    { x: 2, y: 0 },
    { x: 3, y: 0 },
    { x: 4, y: 0 },
    { x: 5, y: 0.1 }, // Slight noise
    { x: 6, y: 1 },
    { x: 7, y: 1 },
    { x: 8, y: 0.9 }, // Slight noise
    { x: 9, y: 1 },
    { x: 10, y: 1 }
];

const LogisticRegression = () => {
    const [weight, setWeight] = useState(1.5);
    const [bias, setBias] = useState(-8.0);

    // Generate the Sigmoid curve based on current Weight and Bias
    const sigmoidCurve = useMemo(() => {
        const points = [];
        for (let x = 0; x <= 11; x += 0.2) {
            const z = weight * x + bias;
            const probability = 1 / (1 + Math.exp(-z));
            points.push({ x: Number(x.toFixed(1)), y: probability });
        }
        return points;
    }, [weight, bias]);

    // Calculate Log Loss (Cross-Entropy)
    const logLoss = useMemo(() => {
        let loss = 0;
        classificationData.forEach(point => {
            // clip actual y to strictly 0 or 1 for loss calculation
            const actualY = point.y > 0.5 ? 1 : 0;
            const z = weight * point.x + bias;
            const predY = 1 / (1 + Math.exp(-z));

            // Prevent log(0)
            const epsilon = 1e-15;
            const p = Math.max(epsilon, Math.min(1 - epsilon, predY));

            loss += -(actualY * Math.log(p) + (1 - actualY) * Math.log(1 - p));
        });
        return (loss / classificationData.length).toFixed(3);
    }, [weight, bias]);

    // Calculate Decision Boundary (where probability = 0.5)
    // 0.5 = 1 / (1 + exp(-(wx + b)))  => 0 = wx + b => x = -b/w
    const decisionBoundary = useMemo(() => {
        if (weight === 0) return null;
        const boundary = -bias / weight;
        return boundary >= 0 && boundary <= 11 ? boundary : null;
    }, [weight, bias]);

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed">
                    Despite its name, Logistic Regression is a <strong className="font-semibold text-rose-800">classification</strong> algorithm, not a regression algorithm.
                    It is used to predict the probability that an instance belongs to a given class (e.g., Spam vs. Not Spam, Malignant vs. Benign).
                </p>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Intuition</h2>
                <div className="bg-rose-50 text-rose-900 p-6 rounded-2xl border border-rose-100 italic">
                    <p>
                        If we use standard Linear Regression for classification, our predictions can go below 0 or above 1, which makes no sense for probabilities.
                        Logistic Regression solves this by taking the linear output and squashing it into an S-shaped curve (the Sigmoid function) that is perfectly bounded between 0 and 1.
                    </p>
                </div>
                <div className="mt-6 md:w-3/4">
                    <h3 className="text-xl font-bold font-serif text-slate-800 mb-2">From Odds to Probabilities</h3>
                    <p className="text-slate-700 leading-relaxed text-sm">
                        Instead of predicting the probability directly, Logistic Regression actually models the <strong>Log-Odds</strong> (the natural logarithm of the odds ratio).
                        If the probability of an event is <InlineMath math="p" />, the odds are <InlineMath math="\frac{p}{1-p}" />. By mapping the linear equation <InlineMath math="\theta^T X" /> to the log-odds, we can mathematically link a straight unbounded line to a perfectly bounded probability curve.
                    </p>
                    <div className="bg-slate-50 p-4 rounded-lg mt-3 text-center border border-slate-200">
                        <BlockMath math="\ln\left(\frac{p}{1-p}\right) = \theta_0 + \theta_1 X_1 + \dots" />
                    </div>
                </div>
            </section>

            {/* Mathematical Formula */}
            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Mathematical Formula</h2>

                <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center py-8">
                    <p className="text-sm text-slate-500 mb-4 uppercase tracking-widest font-semibold">The Sigmoid Function</p>
                    <BlockMath math="\sigma(z) = \frac{1}{1 + e^{-z}}" />
                    <p className="text-sm text-slate-500 mt-4">— where <InlineMath math="z = \theta^T X" /> (our linear equation)</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl shadow-sm">
                        <h4 className="font-bold text-slate-800 mb-2">Cost Function: Log Loss</h4>
                        <p className="text-xs text-slate-600 mb-3 leading-relaxed">Instead of Mean Squared Error, we use Binary Cross-Entropy. It heavily penalizes models that are extremely confident but completely wrong.</p>
                        <BlockMath math='J(\theta) = -\frac{1}{m} \sum [y \log(\hat{y}) + (1-y) \log(1-\hat{y})]' />
                    </div>
                    <div className="p-5 bg-stone-50 border border-stone-200 rounded-xl shadow-sm">
                        <h4 className="font-bold text-slate-800 mb-2">Maximum Likelihood Estimation</h4>
                        <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                            Under the hood, optimizing Log Loss is mathematically equivalent to <strong>Maximum Likelihood Estimation (MLE)</strong>. We are finding the parameters <InlineMath math="\theta" /> that make our observed data the most statistically likely to have occurred.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Interactive Sigmoid Curve</h2>
                <p className="text-slate-600">
                    Adjust the weight and bias to manipulate the S-curve. Notice how the <strong className="font-semibold text-rose-800">Decision Boundary</strong> (the vertical red line where probability is exactly 50%) shifts to separate the two classes (points at Y=0 vs Y=1).
                </p>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col lg:flex-row gap-8">

                    <div className="flex-1 min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis type="number" dataKey="x" name="X" domain={[0, 11]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <YAxis type="number" dataKey="y" name="Probability" domain={[0, 1]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} />

                                {/* 0.5 Probability Threshold Line */}
                                <ReferenceLine y={0.5} stroke="#9ca3af" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: '50% Threshold', fill: '#9ca3af', fontSize: 12 }} />

                                {/* Decision Boundary vertical line */}
                                {decisionBoundary && (
                                    <ReferenceLine x={decisionBoundary} stroke="#e11d48" strokeWidth={2} label={{ position: 'top', value: 'Decision Boundary', fill: '#e11d48', fontSize: 12 }} />
                                )}

                                {/* Actual Classification Data (0 or 1) */}
                                <Scatter name="Actual Class" data={classificationData} fill="#1e293b" />

                                {/* Sigmoid Curve */}
                                <Line
                                    name="Sigmoid Probability"
                                    data={sigmoidCurve}
                                    type="monotone"
                                    dataKey="y"
                                    stroke="#8b5cf6"
                                    strokeWidth={4}
                                    dot={false}
                                    activeDot={false}
                                    isAnimationActive={false}
                                />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="w-full lg:w-72 flex flex-col justify-center space-y-8 bg-stone-50 p-6 rounded-xl border border-stone-200">

                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-semibold text-slate-700">Weight (<InlineMath math="w" />)</label>
                                <span className="text-sm text-violet-700 font-mono font-bold">{weight.toFixed(1)}</span>
                            </div>
                            <input
                                type="range"
                                min="-5"
                                max="5"
                                step="0.1"
                                value={weight}
                                onChange={(e) => setWeight(parseFloat(e.target.value))}
                                className="w-full accent-violet-600"
                            />
                            <p className="text-xs text-slate-400 mt-1 px-1">Controls the steepness of the curve.</p>
                        </div>

                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-semibold text-slate-700">Bias (<InlineMath math="b" />)</label>
                                <span className="text-sm text-violet-700 font-mono font-bold">{bias.toFixed(1)}</span>
                            </div>
                            <input
                                type="range"
                                min="-20"
                                max="20"
                                step="0.5"
                                value={bias}
                                onChange={(e) => setBias(parseFloat(e.target.value))}
                                className="w-full accent-violet-600"
                            />
                            <p className="text-xs text-slate-400 mt-1 px-1">Shifts the curve left or right.</p>
                        </div>

                        <div className="mt-8 p-4 bg-white border border-stone-200 rounded-lg">
                            <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-1">Log Loss</div>
                            <div className="text-3xl font-serif text-rose-800 flex items-baseline gap-1">
                                {logLoss}
                            </div>
                            <p className="text-xs text-slate-400 mt-2">Minimize this loss to optimize the classification.</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Confusion Matrix & Thresholds Deep Dive */}
            <section id="advanced" className="space-y-8 pt-8 border-t border-stone-200 mt-12">
                <h2 className="text-3xl font-serif font-bold text-slate-900 pb-2">Beyond the Curve: Evaluation</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg">The 50% Threshold is not a hard rule</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            The visualizer above uses <InlineMath math="p = 0.5" /> as the decision boundary. If probability is greater than 50%, predict Class 1.
                            However, in the real world, you might change this threshold based on the cost of being wrong.
                        </p>
                        <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                            <li><strong>Spam Filter:</strong> You might set threshold to <InlineMath math="0.8" />. You only want to strictly block emails if you are 80% sure they are spam (to avoid missing real emails).</li>
                            <li><strong>Cancer Detection:</strong> You might set threshold to <InlineMath math="0.1" />. If the model is even 10% suspicious of cancer, flag it for a doctor's review.</li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg">Metrics</h4>
                        <p className="text-sm text-slate-600 leading-relaxed bg-rose-50 p-4 border border-rose-100 rounded-lg">
                            Because classes might be imbalanced (e.g. 99% normal, 1% fraud), "Accuracy" is a terrible metric. Instead, Logistic Regression models are evaluated using:
                            <br /><br />
                            <strong>Precision:</strong> Out of all predicted frauds, how many were actually fraud? <br />
                            <strong>Recall:</strong> Out of all actual frauds, how many did we successfully detect? <br />
                            <strong>F1-Score:</strong> The harmonic mean of Precision and Recall.
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default LogisticRegression;
