import React, { useState } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { Zap, TrendingDown, Layers } from 'lucide-react';

const LightGBM = () => {
    // Interactive Demo State: Number of actual data points (N) and bins (K)
    const [numPoints, setNumPoints] = useState(100);
    const [numBins, setNumBins] = useState(10);

    // Calculate computational complexity for the demo
    // Exact Greedy Search (XGBoost baseline): O(N * features), we just show N operations per feature
    const exactSplits = numPoints - 1; // You test a split between every single sorted point
    const exactComplexity = numPoints * Math.log2(numPoints); // Sorting cost dominates

    // Histogram-based (LightGBM): O(K * features). Sorting is done once, then we just iterate over K bins.
    const histSplits = numBins - 1;
    const histComplexity = numPoints + numBins; // Pass through data once to bin (O(N)), then find splits (O(K))

    // Speedup factor
    const speedup = Math.round(exactComplexity / histComplexity);

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    <strong>LightGBM</strong> (Light Gradient Boosting Machine) was developed by Microsoft in 2016. It was specifically engineered to fix the single biggest problem with XGBoost and traditional Gradient Boosting: training speed on massive datasets. It achieves this by utilizing a radically different mathematical approach to tree building.
                </p>
            </section>

            {/* Intuition / The Problem */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">The Bottleneck: Exact Splitting</h2>

                <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 space-y-4">
                    <p className="leading-relaxed">
                        To find the best split in a Decision Tree, traditional algorithms (like standard XGBoost) perform an <strong>Exact Greedy Search</strong>:
                    </p>
                    <ol className="list-decimal list-inside space-y-2 text-rose-900 font-medium ml-2">
                        <li>Sort all contiguous feature values.</li>
                        <li>Iterate through <em>every single data point</em>.</li>
                        <li>Calculate the Information Gain for a split happening precisely at that point.</li>
                    </ol>
                    <p className="leading-relaxed text-sm text-rose-800 border-t border-rose-200 pt-3 mt-3">
                        If you have 10 million rows and 50 features, sorting and calculating the gain for every single value at every single node is computationally crippling. It simply takes too long.
                    </p>
                </div>
            </section>

            {/* The LightGBM Solution */}
            <section id="solutions" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Microsoft's Deep Optimizations</h2>

                <p className="leading-relaxed text-slate-700">
                    LightGBM abandons Exact Greedy Search entirely. Instead, it relies on three major innovations that drastically reduce both memory usage and training time without sacrificing significant accuracy.
                </p>

                <div className="grid md:grid-cols-3 gap-6 mt-6">
                    {/* 1. Histogram */}
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex flex-col gap-3">
                        <div className="bg-sky-100 w-12 h-12 rounded-lg flex items-center justify-center text-sky-600 mb-2">
                            <Layers size={24} />
                        </div>
                        <h4 className="font-bold text-slate-800 text-lg">1. Histogram Binning</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Instead of searching every continuous value (e.g., 1.45, 1.48, 1.51), it groups them into discrete "bins" (e.g., exactly 256 bins). It only evaluates splits at the edges of these 256 bins, turning an <InlineMath math="O(\text{data})" /> search into a much smaller, constant <InlineMath math="O(\text{bins})" /> search.
                        </p>
                    </div>

                    {/* 2. GOSS */}
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex flex-col gap-3">
                        <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center text-amber-600 mb-2">
                            <TrendingDown size={24} />
                        </div>
                        <h4 className="font-bold text-slate-800 text-lg">2. GOSS</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            <strong>Gradient-based One-Side Sampling.</strong> Not all data points are equally important. If an instance has a tiny residual (error), the model already learned it. GOSS ignores most instances with small gradients and focuses computation only on the instances the tree is currently getting wrong.
                        </p>
                    </div>

                    {/* 3. EFB */}
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex flex-col gap-3">
                        <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center text-emerald-600 mb-2">
                            <Zap size={24} />
                        </div>
                        <h4 className="font-bold text-slate-800 text-lg">3. EFB</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            <strong>Exclusive Feature Bundling.</strong> In sparse datasets (lots of zeros), many features are mutually exclusive (they never take non-zero values simultaneously). LightGBM bundles these into a single feature, massively reducing the dimensionality.
                        </p>
                    </div>
                </div>
            </section>

            {/* Tree Growth Pattern */}
            <section id="growth" className="space-y-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h2 className="text-2xl font-serif font-bold text-slate-900">Leaf-wise vs Level-wise Growth</h2>
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1 space-y-3">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            Traditional trees (and standard XGBoost) grow <strong>Level-wise</strong>. They split all nodes at depth 1, then all nodes at depth 2, growing symmetrically.
                            <br /><br />
                            LightGBM grows <strong>Leaf-wise (Best-first)</strong>. It finds the single leaf across the entire tree that yields the maximum Information Gain and splits <em>only that leaf</em>. This results in highly asymmetrical trees that converge to a lower loss much faster, though it is more prone to overfitting on small datasets.
                        </p>
                    </div>
                    {/* Simple CSS Visualization of Leaf-wise growth */}
                    <div className="w-full md:w-64 shrink-0 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-xl p-4">
                        <div className="w-8 h-8 rounded-full border-2 border-indigo-400 mb-4 bg-indigo-50 flex items-center justify-center text-xs font-bold text-indigo-700">Root</div>
                        <div className="flex gap-8 mb-4 relative">
                            <div className="absolute w-[calc(100%+32px)] top-[-16px] left-[-16px] border-t-2 border-indigo-200 h-4"></div>
                            {/* Left branch stops */}
                            <div className="w-8 h-8 rounded-full border-2 border-slate-300 bg-slate-50"></div>
                            {/* Right branch keeps growing deeper */}
                            <div className="w-8 h-8 rounded-full border-2 border-indigo-400 bg-indigo-50 relative flex justify-center">
                                {/* Sub-split */}
                                <div className="absolute w-[calc(100%+24px)] top-[32px] border-t-2 border-indigo-200 h-4"></div>
                                <div className="absolute top-[48px] flex gap-4">
                                    <div className="w-6 h-6 rounded-full border-2 border-slate-300 bg-slate-50"></div>
                                    <div className="w-6 h-6 rounded-full border-2 border-indigo-400 bg-indigo-50"></div> {/* Continues growing deeply */}
                                </div>
                            </div>
                        </div>
                        <div className="mt-16 text-[10px] font-bold text-indigo-400 uppercase tracking-widest text-center">Asymmetrical Growth</div>
                    </div>
                </div>
            </section>

            {/* Interactive Demo: Exact vs Histogram */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    Histogram Binning Speed Simulator
                </h2>
                <p className="text-slate-600">
                    See exactly why grouping continuous data into buckets (Histogram Binning) makes LightGBM inherently faster than algorithms searching for exact splits. Adjust the number of data rows and the number of bins.
                </p>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col xl:flex-row gap-8">

                    {/* Controls */}
                    <div className="w-full xl:w-80 flex flex-col space-y-8 bg-stone-50 p-6 rounded-xl border border-stone-200 shrink-0">
                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-slate-700">Rows of Data <InlineMath math="N" /></label>
                                <span className="text-sm text-slate-700 font-mono font-bold">{numPoints.toLocaleString()}</span>
                            </div>
                            <input
                                type="range"
                                min="100"
                                max="10000"
                                step="100"
                                value={numPoints}
                                onChange={(e) => setNumPoints(parseInt(e.target.value))}
                                className="w-full accent-slate-600"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-2 items-center">
                                <label className="text-sm font-semibold text-slate-700">Histogram Bins <InlineMath math="K" /></label>
                                <span className="text-sm text-sky-700 font-mono font-bold">{numBins}</span>
                            </div>
                            <input
                                type="range"
                                min="10"
                                max="256" // LightGBM max default is 255
                                step="1"
                                value={numBins}
                                onChange={(e) => setNumBins(parseInt(e.target.value))}
                                className="w-full accent-sky-500"
                            />
                            <p className="text-[10px] text-slate-400 mt-2">LightGBM usually caps max bins at 255.</p>
                        </div>

                    </div>

                    {/* Complexity Comparison Panel */}
                    <div className="flex-1 space-y-6">
                        {/* Speedup Badge */}
                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between">
                            <div>
                                <h3 className="text-emerald-900 font-bold">Estimated Comp. Speedup</h3>
                                <p className="text-xs text-emerald-700">At finding a single split over 1 feature</p>
                            </div>
                            <div className="text-3xl font-black text-emerald-600 font-mono">
                                {speedup}x Faster
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Exact Greedy */}
                            <div className="bg-white border-2 border-rose-100 rounded-xl p-5 space-y-4">
                                <div className="border-b border-rose-100 pb-2 flex justify-between items-center">
                                    <h4 className="font-bold text-rose-900">Exact Greedy Search</h4>
                                    <span className="text-[10px] font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded">XGBOOST</span>
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                                            <span>Sorting Cost <InlineMath math="N \log N" /></span>
                                            <span className="font-mono">{Math.round(exactComplexity).toLocaleString()} ops</span>
                                        </div>
                                        <div className="w-full bg-slate-100 rounded-full h-1.5">
                                            <div className="bg-rose-300 h-1.5 rounded-full w-full"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                                            <span>Possible Splits Checked</span>
                                            <span className="font-mono text-rose-600 font-bold">{exactSplits.toLocaleString()}</span>
                                        </div>
                                        <div className="text-[10px] text-slate-400 text-right mt-1">Must evaluate every unique value boundary.</div>
                                    </div>
                                </div>
                            </div>

                            {/* Histogram Based */}
                            <div className="bg-white border-2 border-sky-100 rounded-xl p-5 space-y-4 shadow-[0_0_15px_rgba(14,165,233,0.1)]">
                                <div className="border-b border-sky-100 pb-2 flex justify-between items-center">
                                    <h4 className="font-bold text-sky-900">Histogram Binning</h4>
                                    <span className="text-[10px] font-bold text-sky-500 bg-sky-50 px-2 py-1 rounded">LightGBM</span>
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                                            <span>Binning Cost <InlineMath math="O(N)" /></span>
                                            <span className="font-mono">{Math.round(numPoints).toLocaleString()} ops</span>
                                        </div>
                                        <div className="w-full bg-slate-100 rounded-full h-1.5 flex align-center">
                                            <div className="bg-sky-400 h-1.5 rounded-full" style={{ width: `${Math.max(5, (numPoints / exactComplexity) * 100)}%` }}></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                                            <span>Possible Splits Checked</span>
                                            <span className="font-mono text-sky-600 font-bold">{histSplits.toLocaleString()}</span>
                                        </div>
                                        <div className="text-[10px] text-slate-400 text-right mt-1">Only evaluates splits at bin boundaries (<InlineMath math="K-1" />).</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default LightGBM;
