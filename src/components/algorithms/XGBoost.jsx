import React, { useState } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { GitMerge, Scissors } from 'lucide-react';

const XGBoost = () => {
    const [lambda, setLambda] = useState(1.0);
    const [gamma, setGamma] = useState(0.0);

    const leftResiduals = [-2.0, -1.5, -0.5];
    const rightResiduals = [3.0, 3.5];

    const calculateSimilarity = (residuals, lam) => {
        const sum = residuals.reduce((a, b) => a + b, 0);
        return Math.pow(sum, 2) / (residuals.length + lam);
    };

    const rootResiduals = [...leftResiduals, ...rightResiduals];

    const rootSim = calculateSimilarity(rootResiduals, lambda);
    const leftSim = calculateSimilarity(leftResiduals, lambda);
    const rightSim = calculateSimilarity(rightResiduals, lambda);

    const gain = (leftSim + rightSim) - rootSim;
    const isPruned = gain < gamma;

    return (
        <div className="space-y-16 text-slate-800">
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    <strong>XGBoost</strong> (eXtreme Gradient Boosting) is currently the reigning champion of Machine Learning competitions for structured/tabular data. Created by Tianqi Chen in 2014, it is an incredibly optimized, highly scalable, and regularized version of traditional Gradient Boosting.
                </p>
            </section>

            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">What makes it "eXtreme"?</h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 flex flex-col gap-4">
                        <h4 className="font-bold text-indigo-900 text-lg flex items-center gap-2">
                            <span className="w-8 h-8 rounded bg-indigo-200 flex items-center justify-center text-indigo-800 font-mono text-xl text-center leading-none select-none">1</span>
                            System Optimization
                        </h4>
                        <ul className="text-sm text-indigo-800 space-y-3 list-disc list-inside">
                            <li><strong>Parallel Processing:</strong> It builds trees much faster by parallelizing the node-splitting loops.</li>
                            <li><strong>Cache Awareness:</strong> Optimizes hardware memory access to avoid bottlenecks.</li>
                            <li><strong>Missing Values:</strong> Automatically figures out the best way to handle NaNs natively.</li>
                        </ul>
                    </div>

                    <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 flex flex-col gap-4">
                        <h4 className="font-bold text-emerald-900 text-lg flex items-center gap-2">
                            <span className="w-8 h-8 rounded bg-emerald-200 flex items-center justify-center text-emerald-800 font-mono text-xl text-center leading-none select-none">2</span>
                            Algorithmic Math
                        </h4>
                        <ul className="text-sm text-emerald-800 space-y-3 list-disc list-inside">
                            <li><strong>L1 & L2 Regularization:</strong> XGBoost natively includes <InlineMath math="\lambda" /> and <InlineMath math="\alpha" /> penalties.</li>
                            <li><strong>2nd Order Approximation:</strong> Uses both the Gradient and Hessian of the loss function.</li>
                            <li><strong>Tree Pruning:</strong> Builds max depth trees, then prunes backwards using <InlineMath math="\gamma" />.</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">The Math: Similarity Scores & Gain</h2>

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto flex flex-col justify-center">
                        <h4 className="font-bold text-slate-800 mb-2 border-b border-stone-100 pb-2">Similarity Score</h4>
                        <div className="text-center bg-slate-50 p-4 border border-slate-200 rounded-lg">
                            <BlockMath math="\text{Similarity} = \frac{(\sum \text{Res}_i)^2}{\text{Num Res} + \lambda}" />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto flex flex-col justify-center">
                        <h4 className="font-bold text-slate-800 mb-2 border-b border-stone-100 pb-2">Information Gain</h4>
                        <div className="text-center bg-slate-50 p-4 border border-slate-200 rounded-lg">
                            <BlockMath math="\text{Gain} = \text{Sim}_{left} + \text{Sim}_{right} - \text{Sim}_{root}" />
                        </div>
                    </div>
                </div>
            </section>

            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    Interactive Splitting & Pruning Demo
                </h2>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col xl:flex-row gap-8">

                    <div className="w-full xl:w-80 flex flex-col space-y-8 bg-stone-50 p-6 rounded-xl border border-stone-200 shrink-0">
                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                    Lambda <InlineMath math="\lambda" />
                                </label>
                                <span className="text-sm text-indigo-700 font-mono font-bold">{lambda.toFixed(1)}</span>
                            </div>
                            <input type="range" min="0" max="10" step="0.5" value={lambda} onChange={(e) => setLambda(parseFloat(e.target.value))} className="w-full accent-indigo-600" />
                        </div>

                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                    Gamma <InlineMath math="\gamma" />
                                </label>
                                <span className="text-sm text-rose-700 font-mono font-bold">{gamma.toFixed(1)}</span>
                            </div>
                            <input type="range" min="0" max="25" step="1" value={gamma} onChange={(e) => setGamma(parseFloat(e.target.value))} className="w-full accent-rose-600" />
                        </div>

                        <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm space-y-3">
                            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest text-center border-b border-slate-100 pb-2">Calculation</h4>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Total Gain:</span>
                                <span className="font-mono text-emerald-600">{gain.toFixed(2)}</span>
                            </div>
                            <div className={`mt-4 p-2 text-center text-xs font-bold rounded ${isPruned ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                {isPruned ? `Pruned (Gain < Gamma)` : `Valid Split (Gain > Gamma)`}
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden">

                        {isPruned && (
                            <div className="absolute inset-0 bg-red-500/5 z-0 flex items-center justify-center pointer-events-none">
                                <span className="text-6xl font-black text-rose-200/50 uppercase -rotate-12 select-none">Pruned</span>
                            </div>
                        )}

                        <div className="flex flex-col items-center z-10 w-full max-w-[400px]">
                            <div className="bg-white border-2 border-slate-300 p-4 rounded-xl shadow-md w-48 text-center relative z-10">
                                <div className="text-xs font-bold text-slate-500 uppercase mb-2 border-b pb-1">Root Node</div>
                                <div className="font-mono text-sm text-slate-700 font-bold mb-1">[{rootResiduals.join(', ')}]</div>
                                <div className="text-xs text-slate-500 mt-2 bg-slate-100 py-1 rounded">Sim: <span className="font-mono">{rootSim.toFixed(2)}</span></div>
                            </div>

                            <div className="w-full flex justify-center py-6 relative">
                                <div className={`absolute top-0 w-1/2 h-full border-t-2 border-l-2 border-slate-300 rounded-tl-xl ${isPruned ? 'opacity-20 border-dashed' : ''} left-1/4`}></div>
                                <div className={`absolute top-0 w-1/2 h-full border-t-2 border-r-2 border-slate-300 rounded-tr-xl ${isPruned ? 'opacity-20 border-dashed' : ''} right-1/4`}></div>

                                <div className={`z-10 bg-white border-2 px-3 py-1 text-xs font-bold rounded-full top-[-14px] absolute shadow-sm flex items-center gap-1 ${isPruned ? 'border-rose-400 text-rose-600' : 'border-emerald-400 text-emerald-600'}`}>
                                    {isPruned ? <><Scissors size={14} /> Tree Pruned!</> : <><GitMerge size={14} className="rotate-180" /> Valid Split</>}
                                </div>
                            </div>

                            <div className="w-full flex justify-between gap-4">
                                <div className={`bg-white border-2 p-4 rounded-xl shadow-md flex-1 text-center ${isPruned ? 'opacity-40 border-slate-200 shadow-none' : 'border-sky-300'}`}>
                                    <div className="text-xs font-bold text-slate-500 uppercase mb-2 border-b pb-1">Left Leaf</div>
                                    <div className="font-mono text-sm text-slate-700 font-bold mb-1">[{leftResiduals.join(', ')}]</div>
                                    <div className="text-xs text-slate-500 mt-2 bg-sky-50 py-1 rounded">Sim: <span className="font-mono">{leftSim.toFixed(2)}</span></div>
                                </div>

                                <div className={`bg-white border-2 p-4 rounded-xl shadow-md flex-1 text-center ${isPruned ? 'opacity-40 border-slate-200 shadow-none' : 'border-amber-300'}`}>
                                    <div className="text-xs font-bold text-slate-500 uppercase mb-2 border-b pb-1">Right Leaf</div>
                                    <div className="font-mono text-sm text-slate-700 font-bold mb-1">[{rightResiduals.join(', ')}]</div>
                                    <div className="text-xs text-slate-500 mt-2 bg-amber-50 py-1 rounded">Sim: <span className="font-mono">{rightSim.toFixed(2)}</span></div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default XGBoost;
