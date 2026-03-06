import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const ElasticNet = () => {
    return (
        <div className="space-y-16 text-slate-800">

            <section id="introduction" className="space-y-4">
                <Link to="/algo/linear-regression" className="inline-flex items-center text-sm text-slate-500 hover:text-rose-800 mb-4 transition-colors">
                    <ArrowLeft size={16} className="mr-1" /> Back to Linear Regression
                </Link>
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed">
                    Elastic Net is a regularized regression method that linearly combines the L1 and L2 penalties of the Lasso and Ridge methods.
                    It is useful when there are multiple features which are correlated with one another.
                </p>
            </section>

            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Intuition</h2>
                <div className="bg-fuchsia-50 text-fuchsia-900 p-6 rounded-2xl border border-fuchsia-100 italic">
                    <p>
                        Sometimes you want the best of both worlds. You want Lasso's ability to zero-out useless features, but you also want Ridge's stability when dealing with highly correlated features.
                        Elastic Net allows you to blend both penalties using a mixing parameter <InlineMath math="\alpha" />.
                    </p>
                </div>
            </section>

            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Mathematical Formulation</h2>
                <p className="leading-relaxed">
                    Elastic Net cost function is a convex combination of both Ridge (L2) and Lasso (L1) penalties.
                </p>

                <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center py-8">
                    <BlockMath math="J(\theta) = \underbrace{MSE}_{Loss} + \lambda \underbrace{\left[ \frac{1-\alpha}{2} \sum_{j=1}^{p} \theta_j^2 + \alpha \sum_{j=1}^{p} |\theta_j| \right]}_{Elastic \ Net \ Penalty}" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
                        <h4 className="font-bold text-slate-800 mb-3 border-b border-slate-200 pb-2">The Mixing Parameter: <InlineMath math="\alpha" /></h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li><InlineMath math="\alpha = 0" />: The L1 penalty is zeroed out. The model becomes exactly <strong>Ridge Regression</strong>.</li>
                            <li><InlineMath math="\alpha = 1" />: The L2 penalty is zeroed out. The model becomes exactly <strong>Lasso Regression</strong>.</li>
                            <li><InlineMath math="\alpha \in (0, 1)" />: A blend of both. Usually, picking <InlineMath math="\alpha = 0.5" /> provides a balanced effect.</li>
                        </ul>
                    </div>
                    <div className="p-5 bg-fuchsia-50 border border-fuchsia-200 rounded-xl">
                        <h4 className="font-bold text-fuchsia-900 mb-3 border-b border-fuchsia-200 pb-2">The Grouping Effect</h4>
                        <p className="text-sm text-fuchsia-800 leading-relaxed">
                            Lasso is somewhat arbitrary: if you have 5 highly correlated features, it just picks 1 and zeros out the other 4.
                            Ridge shrinks them all together. Elastic Net combines this: it will <strong>select groups</strong> of correlated variables together (thanks to L2) while still zeroing out completely useless independent features (thanks to L1).
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-stone-100 p-8 rounded-2xl border border-stone-200 text-center">
                <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">Visualizing the Penalty Constraints</h3>
                <p className="text-slate-500 mb-4 max-w-2xl mx-auto">
                    The geometric constraint region for Elastic Net is a combination of the Lasso diamond and the Ridge circle. It looks like a square with distinctly rounded corners, allowing it to hit axes (feature selection) while maintaining convexity (stability).
                </p>
                <div className="inline-flex gap-4">
                    <Link to="/algo/ridge-regression" className="px-4 py-2 bg-white text-slate-700 font-medium rounded-lg border border-stone-300 hover:bg-stone-50 transition-colors">
                        View Ridge Demo
                    </Link>
                    <Link to="/algo/lasso-regression" className="px-4 py-2 bg-white text-slate-700 font-medium rounded-lg border border-stone-300 hover:bg-stone-50 transition-colors">
                        View Lasso Demo
                    </Link>
                </div>
            </section>

            {/* When to use */}
            <section id="advanced" className="space-y-8 pt-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">When should I use Elastic Net?</h2>
                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                        In practice, <strong>Elastic Net is almost always preferred over Lasso alone</strong>. Here's why:
                    </p>
                    <ul className="list-decimal list-inside space-y-3 text-slate-600">
                        <li><strong><InlineMath math="p > n" /> datasets</strong>: When you have more features than training samples, Lasso can pick at most <InlineMath math="n" /> features before it saturates. Elastic Net overcomes this limitation.</li>
                        <li><strong>High Multicollinearity</strong>: If variables are highly correlated, Lasso's zeroing-out behavior is erratic and unstable. Elastic Net averages the coefficients of correlated features, stabilizing the model.</li>
                        <li><strong>General Performance</strong>: Because you can tune <InlineMath math="\alpha" /> using Cross-Validation, Elastic Net effectively guarantees performance that is at least as good as the better of Ridge or Lasso on your specific dataset.</li>
                    </ul>
                </div>
            </section>

        </div>
    );
};

export default ElasticNet;
