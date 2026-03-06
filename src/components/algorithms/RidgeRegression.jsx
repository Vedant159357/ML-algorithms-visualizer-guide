import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Scatter, ResponsiveContainer, ReferenceLine } from 'recharts';

// Synthetic data with an outlier to demonstrate Ridge's effect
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
    { x: 10, y: 22 } // Strong outlier
];

// Pre-calculated OLS (Ordinary Least Squares) parameters for comparison
const olsSlope = 1.95;
const olsIntercept = -0.5;

const RidgeRegression = () => {
    const [lambda, setLambda] = useState(0);

    // Simplified Ridge simulation
    // As lambda increases, slope is heavily penalized towards 0. 
    // Intercept changes slowly to compensate.
    const ridgeParameters = useMemo(() => {
        // This is a stylistic simulation for educational UI purposes
        const penaltyFactor = 1 / (1 + lambda * 0.05);
        let slope = olsSlope * penaltyFactor;

        // Adjust intercept slightly to maintain realistic line behavior
        let intercept = olsIntercept + (olsSlope - slope) * 5.5;

        return { slope, intercept };
    }, [lambda]);

    const bestFitLine = useMemo(() => {
        return [
            { x: 0, y: ridgeParameters.intercept },
            { x: 11, y: ridgeParameters.slope * 11 + ridgeParameters.intercept }
        ];
    }, [ridgeParameters]);

    const olsLine = useMemo(() => {
        return [
            { x: 0, y: olsIntercept },
            { x: 11, y: olsSlope * 11 + olsIntercept }
        ]
    }, []);

    const costMetrics = useMemo(() => {
        let mse = 0;
        rawDataPoints.forEach(point => {
            const predY = ridgeParameters.slope * point.x + ridgeParameters.intercept;
            mse += Math.pow(point.y - predY, 2);
        });
        mse = mse / rawDataPoints.length;

        const penalty = lambda * Math.pow(ridgeParameters.slope, 2);
        const totalCost = mse + penalty;

        return { mse: mse.toFixed(2), penalty: penalty.toFixed(2), totalCost: totalCost.toFixed(2) };
    }, [ridgeParameters, lambda]);

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed">
                    Ridge Regression (also known as L2 Regularization) is a technique used to analyze multiple regression data that suffer from multicollinearity, or to prevent overfitting.
                    By adding a degree of bias to the regression estimates, ridge regression reduces the standard errors.
                </p>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Intuition</h2>
                <div className="bg-emerald-50 text-emerald-900 p-6 rounded-2xl border border-emerald-100 italic">
                    <p>
                        Standard Linear Regression tries to fit the training data perfectly, which can lead to wild, extreme slopes if there are outliers or correlated features.
                        Ridge says: <strong className="font-semibold">"I want to fit the data, but I am going to penalize you for having large weights (slopes)."</strong> This forces the model to be simpler and less susceptible to noise (lower variance).
                    </p>
                </div>
                <p className="leading-relaxed mt-4">
                    In machine learning, this is known as the <strong>Bias-Variance Tradeoff</strong>. By introducing a small amount of bias (pulling the coefficients towards zero), Ridge drastically reduces the variance, leading to better predictions on new, unseen data.
                </p>
            </section>

            {/* Mathematical Formula */}
            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Mathematical Formulation</h2>
                <p className="leading-relaxed">
                    Ridge regression modifies the standard Ordinary Least Squares (OLS) cost function by adding a penalty term that squares the magnitude of the coefficients <InlineMath math="\theta_j" />.
                </p>

                <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center py-8 flex flex-col items-center">
                    <BlockMath math="J(\theta) = \underbrace{MSE}_{Loss} + \underbrace{\lambda \sum_{j=1}^{p} \theta_j^2}_{L2 \ Penalty}" />
                    <p className="text-sm text-slate-500 mt-4 max-w-xl text-left">
                        <em>Note: We do not penalize the intercept term <InlineMath math="\theta_0" />. We only penalize the slopes <InlineMath math="\theta_1 \dots \theta_p" /> to control the steepness of the prediction surface.</em>
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                        <h4 className="font-bold text-blue-900 mb-2">The Hyperparameter <InlineMath math="\lambda" /></h4>
                        <ul className="space-y-2 text-sm text-blue-800">
                            <li>• Controls the strength of the penalty.</li>
                            <li>• <InlineMath math="\lambda = 0" />: Equals standard Linear Regression.</li>
                            <li>• <InlineMath math="\lambda \to \infty" />: Coefficents approach zero (horizontal line predicting the mean).</li>
                        </ul>
                    </div>
                    <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl">
                        <h4 className="font-bold text-slate-900 mb-2">Geometric Interpretation</h4>
                        <p className="text-sm text-slate-700">
                            Geometrically, Ridge Regression finds the spot where the elliptical contours of the MSE cost function intersect with a spherical constraint region (defined by <InlineMath math="\theta_1^2 + \theta_2^2 \le c" />) centered at the origin.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Interactive Regularization Path</h2>
                <p className="text-slate-600">
                    Notice how increasing <InlineMath math="\lambda" /> explicitly "pulls" the regression line down, preventing it from tracking the massive outlier at X=10 too closely.
                </p>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col lg:flex-row gap-8">

                    <div className="flex-1 min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis type="number" dataKey="x" name="X" domain={[0, 11]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <YAxis type="number" dataKey="y" name="Y" domain={[0, 25]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} />

                                {/* Data Points */}
                                <Scatter name="Actual Data" data={rawDataPoints} fill="#1e293b" />

                                {/* Unpenalized Line (Background) */}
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

                                {/* Ridge Line */}
                                <Line
                                    name="Ridge Line"
                                    data={bestFitLine}
                                    type="linear"
                                    dataKey="y"
                                    stroke="#3b82f6"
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
                                <span className="text-sm text-blue-700 font-mono font-bold">{lambda}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                step="1"
                                value={lambda}
                                onChange={(e) => setLambda(parseInt(e.target.value))}
                                className="w-full accent-blue-600"
                            />
                            <div className="flex justify-between text-xs text-slate-400 mt-1 px-1">
                                <span>OLS</span>
                                <span>High Bias</span>
                            </div>
                        </div>

                        <div className="space-y-3 pt-6 border-t border-stone-200">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Slope Weight:</span>
                                <span className="font-mono text-slate-700">{ridgeParameters.slope.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">MSE Loss:</span>
                                <span className="font-mono text-slate-700">{costMetrics.mse}</span>
                            </div>
                            <div className="flex justify-between text-sm text-blue-700">
                                <span>L2 Penalty:</span>
                                <span className="font-mono ">+{costMetrics.penalty}</span>
                            </div>

                            <div className="flex justify-between font-bold text-slate-900 border-t border-stone-200 pt-2 mt-2">
                                <span>Total Cost <InlineMath math="J(\theta)" />:</span>
                                <span className="font-serif">{costMetrics.totalCost}</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Regularization Deep Dive */}
            <section id="advanced" className="space-y-8 pt-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">When to use Ridge Regression?</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <h4 className="font-bold text-slate-900 text-lg">1. Multicollinearity</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            When your dataset has features that are highly correlated with one another (e.g., measuring weight in both pounds and kilograms), standard Linear Regression becomes unstable and coefficients can swing wildly. Ridge Regression's L2 penalty forces these coefficients to be spread evenly, stabilizing the model.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <h4 className="font-bold text-slate-900 text-lg">2. p &gt; n (More features than samples)</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            If you have more features than you do data points, the OLS Normal Equation <InlineMath math="(X^TX)^{-1}" /> cannot be inverted. Ridge Regression adds <InlineMath math="\lambda I" /> to the diagonal, making the matrix invertible and the calculation computationally possible.
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default RidgeRegression;
