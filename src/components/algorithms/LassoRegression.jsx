import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Scatter, ResponsiveContainer } from 'recharts';

const rawDataPoints = [
    { x: 1, y: 3 },
    { x: 2, y: 4 },
    { x: 3, y: 6 },
    { x: 4, y: 6.5 },
    { x: 5, y: 8 },
    { x: 6, y: 10 },
    { x: 7, y: 11 },
    { x: 8, y: 13 },
    { x: 9, y: 14.5 },
    { x: 10, y: 16 }
];

const olsSlope = 1.45;
const olsIntercept = 1.0;

const LassoRegression = () => {
    const [lambda, setLambda] = useState(0);

    // Simulated Lasso Path
    // L1 completely zeros out features when penalty is high enough.
    const lassoParameters = useMemo(() => {
        // When lambda hits a threshold (e.g. 50), the slope snaps to 0.
        const l1Shrinkage = Math.max(0, olsSlope - (lambda * 0.03));
        let slope = l1Shrinkage;

        // Adjust intercept
        let intercept = olsIntercept + (olsSlope - slope) * 5.5;

        return { slope, intercept };
    }, [lambda]);

    const bestFitLine = useMemo(() => {
        return [
            { x: 0, y: lassoParameters.intercept },
            { x: 11, y: lassoParameters.slope * 11 + lassoParameters.intercept }
        ];
    }, [lassoParameters]);

    const olsLine = useMemo(() => {
        return [
            { x: 0, y: olsIntercept },
            { x: 11, y: olsSlope * 11 + olsIntercept }
        ]
    }, []);

    const costMetrics = useMemo(() => {
        let mse = 0;
        rawDataPoints.forEach(point => {
            const predY = lassoParameters.slope * point.x + lassoParameters.intercept;
            mse += Math.pow(point.y - predY, 2);
        });
        mse = mse / rawDataPoints.length;

        const penalty = lambda * Math.abs(lassoParameters.slope);
        const totalCost = mse + penalty;

        return { mse: mse.toFixed(2), penalty: penalty.toFixed(2), totalCost: totalCost.toFixed(2) };
    }, [lassoParameters, lambda]);

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed">
                    Lasso Regression (Least Absolute Shrinkage and Selection Operator) is a regression analysis method that performs both variable selection and regularization.
                    It is called <strong className="font-semibold">L1 Regularization</strong>.
                </p>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Intuition</h2>
                <div className="bg-amber-50 text-amber-900 p-6 rounded-2xl border border-amber-100 italic">
                    <p>
                        While Ridge shrinks coefficients towards zero, Lasso can shrink them <strong className="font-bold underline decoration-amber-300">exactly to zero</strong>.
                        This means Lasso automatically performs feature selection—it will completely discard useless features by zeroing their weights!
                    </p>
                </div>
                <p className="leading-relaxed mt-4">
                    In a world of big data where you might have thousands of features (pixels, text tokens, genes), many of them are irrelevant. Lasso helps identify only the most important features, providing a simpler, more interpretable model.
                </p>
            </section>

            {/* Mathematical Formula */}
            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Mathematical Formula</h2>

                <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center py-8">
                    <BlockMath math="J(\theta) = \underbrace{MSE}_{Loss} + \underbrace{\lambda \sum_{j=1}^{p} |\theta_j|}_{L1 \ Penalty}" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl">
                        <h4 className="font-bold text-orange-900 mb-2">The Difference is Absolute</h4>
                        <p className="text-sm text-orange-800">
                            Instead of squaring the coefficients like Ridge (<InlineMath math="\theta^2" />), Lasso takes the absolute value (<InlineMath math="|\theta|" />). Notice in the demo below how increasing lambda eventually snaps the slope precisely to 0.00.
                        </p>
                    </div>
                    <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl">
                        <h4 className="font-bold text-slate-900 mb-2">Geometric Interpretation</h4>
                        <p className="text-sm text-slate-700">
                            Geometrically, the L1 constraint forms a "diamond" shape centered at the origin (defined by <InlineMath math="|\theta_1| + |\theta_2| \le c" />). Because diamonds have sharp corners on the axes, the elliptical MSE contours are highly likely to intersect the constraint exactly at a corner—forcing one coefficient perfectly to zero.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Lasso Shrinkage Demo</h2>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col lg:flex-row gap-8">

                    <div className="flex-1 min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis type="number" dataKey="x" name="X" domain={[0, 11]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <YAxis type="number" dataKey="y" name="Y" domain={[0, 20]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} />

                                <Scatter name="Actual Data" data={rawDataPoints} fill="#1e293b" />

                                <Line
                                    name="OLS (λ=0)"
                                    data={olsLine}
                                    type="linear"
                                    dataKey="y"
                                    stroke="#cbd5e1"
                                    strokeWidth={2}
                                    strokeDasharray="5 5"
                                    dot={false}
                                    activeDot={false}
                                    isAnimationActive={false}
                                />

                                <Line
                                    name="Lasso Line"
                                    data={bestFitLine}
                                    type="linear"
                                    dataKey="y"
                                    stroke="#ea580c"
                                    strokeWidth={3}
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
                                <label className="text-sm font-semibold text-slate-700">Penalty Strength (<InlineMath math="\lambda" />)</label>
                                <span className="text-sm text-orange-600 font-mono font-bold">{lambda}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="80"
                                step="1"
                                value={lambda}
                                onChange={(e) => setLambda(parseInt(e.target.value))}
                                className="w-full accent-orange-600"
                            />
                        </div>

                        <div className="space-y-3 pt-6 border-t border-stone-200">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Slope Weight:</span>
                                <span className={`font-mono transition-colors ${lassoParameters.slope === 0 ? 'text-red-600 font-bold bg-red-100 px-2 rounded' : 'text-slate-700'}`}>
                                    {lassoParameters.slope.toFixed(2)}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm text-orange-600">
                                <span>L1 Penalty:</span>
                                <span className="font-mono">+{costMetrics.penalty}</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* In-depth Deep Dive */}
            <section id="advanced" className="space-y-8 pt-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Lasso vs. Ridge: Which to choose?</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <h4 className="font-bold text-slate-900 text-lg">When to use Lasso (L1)</h4>
                        <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 leading-relaxed">
                            <li>You suspect that only a small number of features actually dictate the output.</li>
                            <li>You need a highly <strong>interpretable</strong> model (you want to be able to say "these 5 features matter, the other 100 don't").</li>
                            <li>You want built-in automated Feature Selection.</li>
                        </ul>
                    </div>
                    <div className="space-y-3 pt-4 border-t border-stone-200 md:border-none md:pt-0">
                        <h4 className="font-bold text-slate-900 text-lg">When to use Ridge (L2)</h4>
                        <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 leading-relaxed">
                            <li>You suspect that <em>most</em> of the features influence the output, even slightly.</li>
                            <li>You have highly correlated features (Lasso tends to pick one arbitrarily and zero out the others, whereas Ridge distributes the weight evenly).</li>
                            <li>You care strictly about prediction accuracy over interpretability.</li>
                        </ul>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default LassoRegression;
