import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, ReferenceArea, ReferenceLine } from 'recharts';
import { RefreshCcw, ArrowRight } from 'lucide-react';

const initialDataPoints = [
    { id: 1, x: 2, y: 3, class: 0 },
    { id: 2, x: 2.5, y: 5, class: 0 },
    { id: 3, x: 3, y: 2.5, class: 0 },
    { id: 4, x: 4, y: 3.5, class: 0 },
    { id: 5, x: 3.5, y: 7, class: 1 },
    { id: 6, x: 6, y: 6, class: 1 },
    { id: 7, x: 6.5, y: 4, class: 1 },
    { id: 8, x: 7, y: 7.5, class: 1 },
    { id: 9, x: 8, y: 5, class: 1 },
    { id: 10, x: 7.5, y: 2.5, class: 0 },
];

const COLORS = ['#e11d48', '#2563eb'];

const stumps = [
    { id: 1, feature: 'x', threshold: 5, direction: 'left_is_0', description: "Splits at X = 5" },
    { id: 2, feature: 'y', threshold: 4.5, direction: 'down_is_0', description: "Splits at Y = 4.5" },
    { id: 3, feature: 'x', threshold: 7.2, direction: 'left_is_1', description: "Splits at X = 7.2" }
];

const AdaBoost = () => {
    const [step, setStep] = useState(0);

    const { currentPoints, currentStump, error, alpha } = useMemo(() => {
        let points = initialDataPoints.map(p => ({
            ...p,
            weight: 1 / initialDataPoints.length,
            radius: 50 // Base visual size
        }));

        let currentError = 0;
        let currentAlpha = 0;
        let stumpToRender = null;

        for (let i = 0; i < step; i++) {
            const stump = stumps[i];
            stumpToRender = stump;

            points = points.map(p => {
                let pred;
                if (stump.feature === 'x') {
                    if (stump.direction === 'left_is_0') pred = p.x < stump.threshold ? 0 : 1;
                    else pred = p.x < stump.threshold ? 1 : 0;
                } else {
                    if (stump.direction === 'down_is_0') pred = p.y < stump.threshold ? 0 : 1;
                    else pred = p.y < stump.threshold ? 1 : 0;
                }
                return { ...p, pred, isCorrect: pred === p.class };
            });

            currentError = points.reduce((sum, p) => p.isCorrect ? sum : sum + p.weight, 0);
            if (currentError === 0) currentError = 0.001;
            if (currentError >= 0.5) currentError = 0.499;

            currentAlpha = 0.5 * Math.log((1 - currentError) / currentError);

            let totalWeight = 0;
            points = points.map(p => {
                const newWeight = p.weight * Math.exp(p.isCorrect ? -currentAlpha : currentAlpha);
                totalWeight += newWeight;
                return { ...p, weight: newWeight };
            });

            const uniformWeight = 1 / initialDataPoints.length;
            points = points.map(p => {
                const normalizedWeight = p.weight / totalWeight;
                // Scale visual radius linearly up to a max factor of 5
                const displayFactor = Math.min(normalizedWeight / uniformWeight, 5);
                return { ...p, weight: normalizedWeight, radius: 50 + (displayFactor * 150) };
            });
        }

        return { currentPoints: points, currentStump: stumpToRender, error: currentError, alpha: currentAlpha };
    }, [step]);

    const handleNextStep = () => {
        if (step < stumps.length) setStep(s => s + 1);
    };

    const handleReset = () => {
        setStep(0);
    };

    return (
        <div className="space-y-16 text-slate-800">
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    <strong>AdaBoost</strong> (Adaptive Boosting) was the first truly successful Boosting algorithm developed for binary classification. Like all boosting methods, it combines numerous <em>"weak learners"</em> to create one highly accurate <em>"strong learner"</em>.
                </p>
            </section>

            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">The Intuition: Learning from Mistakes</h2>

                <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 flex flex-col md:flex-row gap-6">
                    <div className="flex-1 space-y-4">
                        <p className="leading-relaxed">
                            Think of training a student. You give them a practice test. They score 70%, getting 30 questions wrong.
                            <br /><br />
                            When preparing the <em>second</em> practice test, you <strong>amplify the importance</strong> of the 30 specific concepts they got wrong, while reducing focus on the 70 they already mastered.
                            <br /><br />
                            AdaBoost applies this to Decision Trees. Tree #1 makes predictions. Any data points it misclassifies are assigned a drastically <strong>higher weight</strong>. Tree #2 is then forced to prioritize fixing the mistakes of Tree #1.
                        </p>
                    </div>
                </div>
            </section>

            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">The Math: "Amount of Say" & Weight Updates</h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto">
                        <h4 className="font-bold text-slate-800 mb-2">1. Calculate "Amount of Say" (<InlineMath math="\alpha" />)</h4>
                        <div className="text-center bg-slate-50 p-4 border border-slate-200 rounded-lg">
                            <BlockMath math="\alpha_t = \frac{1}{2} \ln \left( \frac{1 - \epsilon_t}{\epsilon_t} \right)" />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto">
                        <h4 className="font-bold text-slate-800 mb-2">2. Update Sample Weights</h4>
                        <div className="text-center bg-slate-50 p-4 border border-slate-200 rounded-lg">
                            <BlockMath math="w_i^{(t+1)} := \frac{w_i^{(t)} \exp(-\alpha_t y_i h_t(x_i))}{Z_t}" />
                        </div>
                    </div>
                </div>
            </section>

            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    Interactive AdaBoost Simulation
                </h2>
                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col xl:flex-row gap-8">

                    <div className="w-full xl:w-80 flex flex-col space-y-6 bg-stone-50 p-6 rounded-xl border border-stone-200 shrink-0">
                        <div className="pb-4 border-b border-stone-200 flex justify-between items-end">
                            <div>
                                <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-1">Boosting Step</div>
                                <div className="text-3xl font-serif font-bold text-slate-900">
                                    {step === 0 ? "Initial Setup" : `Stump ${step}`}
                                </div>
                            </div>
                            <div className="text-sm font-bold text-slate-400">/ 3</div>
                        </div>

                        <div className="pt-4 mt-auto flex flex-col gap-3">
                            <button
                                onClick={handleNextStep}
                                disabled={step >= stumps.length}
                                className={`w-full py-3 px-4 rounded-xl font-bold text-white transition-all shadow-md flex justify-center items-center gap-2 ${step >= stumps.length ? 'bg-slate-300 cursor-not-allowed shadow-none' : 'bg-slate-900 hover:bg-slate-800 hover:-translate-y-0.5'}`}
                            >
                                {step >= stumps.length ? "Ensemble Complete" : "Train Next Stump"} <ArrowRight size={16} />
                            </button>

                            <button
                                onClick={handleReset}
                                className="w-full py-3 px-4 rounded-xl font-bold text-slate-600 bg-white border border-stone-300 hover:bg-stone-100 transition-colors flex justify-center items-center gap-2"
                            >
                                <RefreshCcw size={16} /> Reset
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 min-h-[450px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis type="number" dataKey="x" domain={[0, 10]} stroke="#9ca3af" />
                                <YAxis type="number" dataKey="y" domain={[0, 10]} stroke="#9ca3af" />
                                <RechartsTooltip
                                    cursor={{ strokeDasharray: '3 3' }}
                                    formatter={(value, name, props) => {
                                        if (name === 'weight') return [value.toFixed(3), 'Sample Weight'];
                                        return [value, name];
                                    }}
                                />

                                {step > 0 && currentStump && (
                                    <>
                                        {currentStump.feature === 'x' ? (
                                            <>
                                                <ReferenceArea x1={0} x2={currentStump.threshold} fill={currentStump.direction === 'left_is_0' ? COLORS[0] : COLORS[1]} fillOpacity={0.1} />
                                                <ReferenceArea x1={currentStump.threshold} x2={10} fill={currentStump.direction === 'left_is_0' ? COLORS[1] : COLORS[0]} fillOpacity={0.1} />
                                                <ReferenceLine x={currentStump.threshold} stroke="#334155" strokeWidth={2} strokeDasharray="5 5" />
                                            </>
                                        ) : (
                                            <>
                                                <ReferenceArea y1={0} y2={currentStump.threshold} fill={currentStump.direction === 'down_is_0' ? COLORS[0] : COLORS[1]} fillOpacity={0.1} />
                                                <ReferenceArea y1={currentStump.threshold} y2={10} fill={currentStump.direction === 'down_is_0' ? COLORS[1] : COLORS[0]} fillOpacity={0.1} />
                                                <ReferenceLine y={currentStump.threshold} stroke="#334155" strokeWidth={2} strokeDasharray="5 5" />
                                            </>
                                        )}
                                    </>
                                )}


                                {currentPoints.map((entry, index) => {
                                    const isWrongNow = step > 0 && !entry.isCorrect;
                                    return (
                                        <Scatter
                                            key={`point-${index}`}
                                            data={[entry]}
                                            fill={COLORS[entry.class]}
                                            line={false}
                                            shape={(props) => {
                                                const { cx, cy } = props;
                                                // Calculate visual radius using the pre-computed radius from state. We use Math.sqrt for area scaling.
                                                const r = Math.max(8, Math.sqrt(entry.radius));
                                                return (
                                                    <circle
                                                        cx={cx} cy={cy} r={r}
                                                        fill={COLORS[entry.class]}
                                                        stroke={isWrongNow ? '#000' : 'none'}
                                                        strokeWidth={isWrongNow ? 2 : 0}
                                                    />
                                                );
                                            }}
                                        />
                                    );
                                })}
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AdaBoost;
