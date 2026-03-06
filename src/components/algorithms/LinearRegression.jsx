import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { Link } from 'react-router-dom';
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Scatter, ResponsiveContainer } from 'recharts';

const dataPoints = [
    { x: 1, y: 2.5 },
    { x: 2, y: 3.8 },
    { x: 3, y: 5.5 },
    { x: 4, y: 7.0 },
    { x: 5, y: 8.5 },
    { x: 6, y: 11.2 },
    { x: 7, y: 12.8 },
    { x: 8, y: 14.5 },
    { x: 9, y: 16.0 },
    { x: 10, y: 18.2 }
];

const LinearRegression = () => {
    const [slope, setSlope] = useState(1.5);
    const [intercept, setIntercept] = useState(1.0);

    const bestFitLine = useMemo(() => {
        return [
            { x: 0, y: intercept },
            { x: 11, y: slope * 11 + intercept }
        ];
    }, [slope, intercept]);

    const mse = useMemo(() => {
        let error = 0;
        dataPoints.forEach(point => {
            const predY = slope * point.x + intercept;
            error += Math.pow(point.y - predY, 2);
        });
        return (error / dataPoints.length).toFixed(2);
    }, [slope, intercept]);

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed">
                    Linear Regression is a foundational supervised learning algorithm used for predicting a continuous dependent variable (<InlineMath math="y" />) based on one or more independent variables (<InlineMath math="X" />).
                    It models the relationship between the features and the target by fitting a linear equation to observed data.
                </p>
                <div className="bg-stone-100 p-6 rounded-xl border border-stone-200 mt-6 md:w-3/4">
                    <h4 className="font-bold text-slate-900 mb-2">Key Assumptions (LINE)</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                        <li><strong>L</strong>inearity: The relationship between X and the mean of y is linear.</li>
                        <li><strong>I</strong>ndependence: Observations are independent of each other.</li>
                        <li><strong>N</strong>ormality: For any fixed value of X, y is normally distributed.</li>
                        <li><strong>E</strong>qual Variance (Homoscedasticity): The variance of residuals is the same for any value of X.</li>
                    </ul>
                </div>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Intuition</h2>
                <div className="bg-stone-100/50 p-6 rounded-2xl border border-stone-200 text-slate-700 italic">
                    <p>
                        Imagine trying to draw a straight chalk line on a chalkboard that passes as closely as possible through a scatter of points. You tilt it up, push it down, until the total distance from the points to the line feels minimized. That's exactly what Linear Regression does mathematically.
                    </p>
                </div>
            </section>

            {/* Mathematical Formula (Expanded) */}
            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Mathematical Formulation</h2>

                <h3 className="text-2xl font-serif font-semibold text-slate-800 mt-8 mb-4">The Hypothesis Function</h3>
                <p className="leading-relaxed">
                    In simple linear regression (one feature), the hypothesis function is the equation of a line:
                </p>
                <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center py-6">
                    <BlockMath math="h_\theta(x) = \theta_0 + \theta_1 x" />
                </div>
                <p className="leading-relaxed mt-4">
                    For multiple linear regression (multiple features), this generalizes to the dot product of the parameter vector <InlineMath math="\theta" /> and the feature vector <InlineMath math="x" />:
                </p>
                <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center py-6">
                    <BlockMath math="h_\theta(x) = \theta^T x = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \dots + \theta_n x_n" />
                </div>

                <h3 className="text-2xl font-serif font-semibold text-slate-800 mt-8 mb-4">Cost Function: Mean Squared Error (MSE)</h3>
                <p className="leading-relaxed">
                    To find the best fitting line, we must define a cost function <InlineMath math="J(\theta)" /> that measures how far off our predictions are from the true values. Linear regression commonly uses the Mean Squared Error (MSE).
                </p>
                <div className="bg-rose-50 p-6 rounded-xl border border-rose-100 text-center py-6">
                    <BlockMath math="J(\theta) = \frac{1}{2m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2" />
                </div>
                <p className="text-sm text-slate-600 mt-2">
                    The <InlineMath math="\frac{1}{2}" /> is added simply to cancel out the factor of 2 that appears when we take the derivative during gradient descent. By squaring the errors, we heavily penalize large deviations (outliers).
                </p>
            </section>

            <section id="optimization" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Solving for the Best Fit</h2>
                <p className="leading-relaxed">
                    There are two primary ways to find the optimal parameters <InlineMath math="\theta" /> that minimize the cost function <InlineMath math="J(\theta)" />.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    <div className="bg-white border border-stone-200 p-6 rounded-2xl shadow-sm">
                        <h4 className="text-xl font-bold font-serif text-slate-900 mb-3 border-b border-stone-100 pb-2">1. Closed-Form: Normal Equation</h4>
                        <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                            We can analytically solve for the minimum by taking the derivative of the cost function with respect to <InlineMath math="\theta" />, setting it to zero, and solving for <InlineMath math="\theta" />.
                        </p>
                        <div className="bg-stone-50 p-4 rounded-lg text-center overflow-x-auto">
                            <BlockMath math="\theta = (X^T X)^{-1} X^T y" />
                        </div>
                        <div className="mt-4 text-xs text-slate-500">
                            <strong>Pros:</strong> No need to choose a learning rate <InlineMath math="\alpha" />. No iteration required.<br />
                            <strong>Cons:</strong> Computationally expensive <InlineMath math="O(n^3)" /> for a large number of features <InlineMath math="n" />.
                        </div>
                    </div>

                    <div className="bg-white border border-stone-200 p-6 rounded-2xl shadow-sm">
                        <h4 className="text-xl font-bold font-serif text-slate-900 mb-3 border-b border-stone-100 pb-2">2. Iterative: Gradient Descent</h4>
                        <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                            An optimization algorithm that iteratively adjusts parameters in the direction of the steepest descent (the negative gradient).
                        </p>
                        <div className="bg-stone-50 p-4 rounded-lg text-center overflow-x-auto">
                            <BlockMath math="\theta_j := \theta_j - \alpha \frac{\partial}{\partial \theta_j} J(\theta)" />
                        </div>
                        <div className="mt-4 text-xs text-slate-500">
                            <strong>Pros:</strong> Scales very well to a massive number of features or large datasets.<br />
                            <strong>Cons:</strong> Requires tuning the learning rate <InlineMath math="\alpha" /> and many iterations to converge.
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Interactive Visual Demo</h2>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col lg:flex-row gap-8">

                    <div className="flex-1 min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis type="number" dataKey="x" name="X" domain={[0, 11]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <YAxis type="number" dataKey="y" name="Y" domain={[0, 20]} stroke="#9ca3af" tick={{ fill: '#6b7280' }} />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} />

                                {/* Data Points */}
                                <Scatter name="Actual Data" data={dataPoints} fill="#1e293b" />

                                {/* Regression Line */}
                                <Line
                                    data={bestFitLine}
                                    type="linear"
                                    dataKey="y"
                                    stroke="#9f1239"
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
                                <label className="text-sm font-semibold text-slate-700">Slope (<InlineMath math="\theta_1" />)</label>
                                <span className="text-sm text-slate-500 font-mono">{slope.toFixed(2)}</span>
                            </div>
                            <input
                                type="range"
                                min="-2"
                                max="4"
                                step="0.1"
                                value={slope}
                                onChange={(e) => setSlope(parseFloat(e.target.value))}
                                className="w-full accent-rose-800"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-semibold text-slate-700">Intercept (<InlineMath math="\theta_0" />)</label>
                                <span className="text-sm text-slate-500 font-mono">{intercept.toFixed(2)}</span>
                            </div>
                            <input
                                type="range"
                                min="-5"
                                max="10"
                                step="0.5"
                                value={intercept}
                                onChange={(e) => setIntercept(parseFloat(e.target.value))}
                                className="w-full accent-rose-800"
                            />
                        </div>

                        <div className="mt-8 p-4 bg-white border border-stone-200 rounded-lg">
                            <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-1">Mean Squared Error</div>
                            <div className="text-3xl font-serif text-rose-800 flex items-baseline gap-1">
                                {mse} <span className="text-sm text-slate-400 font-sans">units²</span>
                            </div>
                            <p className="text-xs text-slate-400 mt-2">Try to minimize this value by adjusting the sliders.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Advanced Topics / Extensions */}
            <section id="advanced" className="space-y-8 pt-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Limitations & Extensions</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <h4 className="font-bold text-slate-900">Core Limitations</h4>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 flex-shrink-0"></div>
                                <div>
                                    <strong className="block text-slate-800 text-sm">Sensitivity to Outliers</strong>
                                    <p className="text-sm text-slate-600">Because errors are squared, massive outliers can heavily skew the regression line away from the true underlying trend.</p>
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 flex-shrink-0"></div>
                                <div>
                                    <strong className="block text-slate-800 text-sm">Underfitting Non-Linear Data</strong>
                                    <p className="text-sm text-slate-600">If the true relationship is curved, simple linear regression will fit poorly. Polynomial regression is a common solution to this.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="space-y-3">
                        <h4 className="font-bold text-slate-900">Regularization (Fixing the flaws)</h4>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">
                            When Linear regression suffers from high variance (overfitting) or multicollinearity, we apply penalties to the cost function to restrict the model's complexity.
                        </p>
                        <div className="space-y-2">
                            <Link to="/algo/ridge-regression" className="block p-3 bg-stone-50 border border-stone-200 rounded-lg hover:bg-stone-100 transition-colors">
                                <span className="font-semibold text-slate-800 block">Ridge Regression (L2)</span>
                                <span className="text-xs text-slate-500">Adds squared magnitude penalty. Shrinks slopes.</span>
                            </Link>
                            <Link to="/algo/lasso-regression" className="block p-3 bg-stone-50 border border-stone-200 rounded-lg hover:bg-stone-100 transition-colors">
                                <span className="font-semibold text-slate-800 block">Lasso Regression (L1)</span>
                                <span className="text-xs text-slate-500">Adds absolute value penalty. Performs feature selection.</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default LinearRegression;
