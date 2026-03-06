import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { RefreshCcw, Plus } from 'lucide-react';

const TARGET_VALUE = 100; // An arbitrary target value we are trying to predict
const LEARNING_RATE = 0.2; // Eta
const INITIAL_PREDICTION = 10; // F_0(x)

const GradientBoosting = () => {
    // Stage tracks how many trees we have added
    const [trees, setTrees] = useState([]);

    // Calculate the current state of the boosting ensemble
    const ensembleState = useMemo(() => {
        let currentPrediction = INITIAL_PREDICTION;
        let chartData = [];

        // Add initial state to chart
        chartData.push({
            step: 'Start',
            prediction: currentPrediction,
            target: TARGET_VALUE,
            residual: TARGET_VALUE - currentPrediction,
        });

        // Add subsequent trees
        trees.forEach((treeVal, idx) => {
            currentPrediction += LEARNING_RATE * treeVal;
            chartData.push({
                step: `Tree ${idx + 1}`,
                prediction: parseFloat(currentPrediction.toFixed(1)),
                target: TARGET_VALUE,
                residual: parseFloat((TARGET_VALUE - currentPrediction).toFixed(1)),
            });
        });

        return {
            currentPrediction: parseFloat(currentPrediction.toFixed(1)),
            residual: parseFloat((TARGET_VALUE - currentPrediction).toFixed(1)),
            chartData,
        };
    }, [trees]);

    const handleAddTree = () => {
        if (trees.length >= 15) return; // Prevent infinite clicking

        // A weak learner tries to predict the *current residual*
        // It's not perfect, so we add some random noise (error)
        const currentResidual = TARGET_VALUE - ensembleState.currentPrediction;

        // The tree predicts the residual with, say, 70-90% accuracy
        const treePrediction = currentResidual * (0.7 + Math.random() * 0.2);

        setTrees([...trees, treePrediction]);
    };

    const handleReset = () => {
        setTrees([]);
    };

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    While Random Forest builds many independent trees simultaneously (Bagging), <strong>Gradient Boosting</strong> builds trees <em>sequentially</em>. Every new tree in the sequence is specifically trained to correct the mistakes (errors) made by all the previous trees combined.
                </p>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">The Intuition: Golfing</h2>
                <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex flex-col md:flex-row gap-6 italic text-amber-900">
                    <p>
                        Imagine playing golf. Your first shot (the initial model) gets you close to the hole, but you miss by 20 yards to the right.
                        <br /><br />
                        Your second shot doesn't aim for the hole from the beginning; it aims specifically to correct that 20-yard error. You swing gently, but you overhit by 5 yards.
                        <br /><br />
                        Your third shot specifically aims to correct that 5-yard overhit. You keep taking small, corrective shots (adding weak trees) until the ball lands perfectly in the hole.
                    </p>
                </div>
            </section>

            {/* Mathematical Formula */}
            <section id="math" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">The Math: Fitting Residuals</h2>

                <p className="leading-relaxed text-slate-700">
                    In Gradient Boosting, we aren't trying to fit the target <InlineMath math="y" /> directly after the first step. Instead, we calculate the <strong>residual</strong> (the error), which is literally the negative gradient of the Mean Squared Error loss function. We then train a new Decision Tree to predict those residuals.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto">
                        <h4 className="font-bold text-slate-800 mb-4 border-b border-stone-100 pb-2 text-sm uppercase tracking-widest">1. The Residual</h4>
                        <p className="text-sm text-slate-600 mb-3">The error at step <InlineMath math="m" /> is the difference between the true target and our current prediction sum.</p>
                        <div className="text-center py-4 bg-slate-50 rounded border border-slate-200">
                            <BlockMath math="r_{im} = y_i - F_{m-1}(x_i)" />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto">
                        <h4 className="font-bold text-slate-800 mb-4 border-b border-stone-100 pb-2 text-sm uppercase tracking-widest">2. The Additive Update</h4>
                        <p className="text-sm text-slate-600 mb-3">We train a tree <InlineMath math="h_m(x)" /> to predict <InlineMath math="r_{im}" />, scale it by the Learning Rate <InlineMath math="\nu" />, and add it.</p>
                        <div className="text-center py-4 bg-slate-50 rounded border border-slate-200">
                            <BlockMath math="F_m(x) = F_{m-1}(x) + \nu \cdot h_m(x)" />
                        </div>
                    </div>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                    <h4 className="font-bold text-blue-900 flex items-center gap-2">The Shrinkage Parameter (Learning Rate)</h4>
                    <p className="text-sm text-blue-800 mt-1">
                        If we blindly add the full tree prediction every time, we will instantly overfit the data. The Learning Rate (<InlineMath math="\nu" />) is a small number (e.g., <code className="bg-blue-100 px-1 rounded">0.1</code>) that controls how much each tree is allowed to contribute. It forces the model to learn slowly, requiring more trees but leading to vastly superior generalization.
                    </p>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    Interactive Boosting Simulator
                </h2>
                <p className="text-slate-600">
                    Let's predict a continuous target value. Our target is exactly <strong>100</strong>. We start with a terrible baseline prediction of <strong>10</strong>.
                    Click <strong>"Add Tree"</strong> to train a new weak learner. Watch how each new tree predicts the <em>remaining error</em>, slowly nudging the total prediction toward the target.
                </p>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col xl:flex-row gap-8">

                    {/* Controls */}
                    <div className="w-full xl:w-72 flex flex-col space-y-6 bg-stone-50 p-6 rounded-xl border border-stone-200 shrink-0 justify-center">

                        <div className="text-center mb-4">
                            <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-1">Target Value</div>
                            <div className="text-3xl font-serif font-bold text-slate-900">{TARGET_VALUE}</div>
                        </div>

                        <div className="space-y-3 bg-white p-4 rounded-lg border border-stone-200">
                            <div className="flex justify-between text-sm items-center">
                                <span className="text-slate-600 font-semibold">Total Trees:</span>
                                <span className="font-mono bg-slate-100 px-2 py-1 rounded text-slate-800 font-bold">{trees.length}</span>
                            </div>
                            <div className="flex justify-between text-sm items-center">
                                <span className="text-slate-600 font-semibold">Learning Rate:</span>
                                <span className="font-mono bg-slate-100 px-2 py-1 rounded text-slate-800">{LEARNING_RATE}</span>
                            </div>
                        </div>

                        <div className="space-y-3 border-t border-stone-200 pt-4">
                            <div className="flex justify-between text-sm items-center">
                                <span className="text-slate-600">Current Prediction:</span>
                                <span className={`font-mono font-bold ${Math.abs(ensembleState.residual) < 1 ? 'text-emerald-600' : 'text-slate-900'}`}>{ensembleState.currentPrediction}</span>
                            </div>
                            <div className="flex justify-between text-sm items-center">
                                <span className="text-slate-600">Remaining Residual:</span>
                                <span className={`font-mono ${Math.abs(ensembleState.residual) < 1 ? 'text-emerald-600' : 'text-rose-600'}`}>{ensembleState.residual}</span>
                            </div>
                        </div>

                        <div className="pt-4 flex flex-col gap-3">
                            <button
                                onClick={handleAddTree}
                                disabled={trees.length >= 15}
                                className={`w-full py-3 px-4 rounded-xl font-bold text-white transition-all shadow-md flex justify-center items-center gap-2 ${trees.length >= 15 ? 'bg-slate-300 cursor-not-allowed shadow-none' : 'bg-slate-900 hover:bg-slate-800 hover:-translate-y-0.5'}`}
                            >
                                <Plus size={18} /> {trees.length >= 15 ? "Max Trees Reached" : "Add Tree (Step)"}
                            </button>

                            <button
                                onClick={handleReset}
                                className="w-full py-3 px-4 rounded-xl font-bold text-slate-600 bg-white border border-stone-300 hover:bg-stone-100 transition-colors flex justify-center items-center gap-2"
                            >
                                <RefreshCcw size={16} /> Reset
                            </button>
                        </div>
                    </div>

                    {/* Chart Visualization */}
                    <div className="flex-1 min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ensembleState.chartData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                <XAxis dataKey="step" tick={{ fill: '#6b7280', fontSize: 12 }} />
                                <YAxis domain={[0, 120]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <RechartsTooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />

                                <ReferenceLine y={TARGET_VALUE} stroke="#10b981" strokeDasharray="5 5" strokeWidth={2} label={{ position: 'top', value: 'Target (100)', fill: '#10b981', fontSize: 14, fontWeight: 'bold' }} />

                                {/* We show current prediction as a bar, and perhaps the residual stacked? 
                                    Let's just show the prediction climbing up to the target */}
                                <Bar dataKey="prediction" name="Ensemble Prediction" radius={[4, 4, 0, 0]}>
                                    {ensembleState.chartData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={Math.abs(TARGET_VALUE - entry.prediction) < 1.5 ? '#10b981' : '#3b82f6'}
                                        // turn green when it gets very close
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>

            {/* Advanced Topics */}
            <section id="advanced" className="space-y-8 pt-8 border-t border-stone-200 mt-12">
                <h2 className="text-3xl font-serif font-bold text-slate-900 pb-2">Traits & Implementations</h2>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg">Pros and Cons</h4>
                        <ul className="text-sm text-slate-600 space-y-3 list-none">
                            <li className="flex gap-2">
                                <span className="text-emerald-500 text-lg leading-none mt-1">⊕</span>
                                <div>
                                    <strong className="block text-slate-800">Unmatched Accuracy</strong>
                                    Gradient Boosting (specifically its modern variants) completely dominates tabular/structured data competitions (like Kaggle). It frequently outperforms Random Forest.
                                </div>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-rose-500 text-lg leading-none mt-1">⊖</span>
                                <div>
                                    <strong className="block text-slate-800">Prone to Overfitting</strong>
                                    Unlike Random Forest (where more trees = better), if you add too many trees to a Gradient Boosting model without carefully tuning the learning rate and tree depth, it will overfit and learn the noise.
                                </div>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-rose-500 text-lg leading-none mt-1">⊖</span>
                                <div>
                                    <strong className="block text-slate-800">Sequential Bottleneck</strong>
                                    Because Tree #2 <em>requires</em> the residual errors from Tree #1, you cannot train trees in parallel like you can with a Random Forest. Training takes significantly longer.
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg">Famous Ecosystem</h4>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">
                            Vanilla Gradient Boosting is mathematically beautiful but computationally slow. Over the years, engineers have optimized it immensely:
                        </p>
                        <div className="space-y-3">
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg">
                                <strong className="text-indigo-700 block text-sm">XGBoost (eXtreme Gradient Boosting)</strong>
                                <p className="text-xs text-slate-600 mt-1">Introduced hardware acceleration, cache-awareness, and built-in L1/L2 regularization on the leaf weights. Famous for winning Kaggle.</p>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg">
                                <strong className="text-indigo-700 block text-sm">LightGBM (Microsoft)</strong>
                                <p className="text-xs text-slate-600 mt-1">Uses a histogram-based algorithm to bucket continuous features, resulting in dramatically faster training speeds and lower memory usage.</p>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg">
                                <strong className="text-indigo-700 block text-sm">CatBoost (Yandex)</strong>
                                <p className="text-xs text-slate-600 mt-1">Specially designed to flawlessly handle categorical data (like "City" or "Color") without requiring manual One-Hot Encoding.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default GradientBoosting;
