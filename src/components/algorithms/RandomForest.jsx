import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { TreePine, Users } from 'lucide-react';

// Static tree prediction generation for the interactive demo
const generateTreePrediction = (id, trueClass) => {
    // A single tree is a weak learner, it might be wrong.
    // Let's say it has a 70% chance of being right.
    const isCorrect = Math.random() > 0.3;
    return {
        id,
        prediction: isCorrect ? trueClass : (trueClass === 'A' ? 'B' : 'A'),
        confidence: (0.51 + Math.random() * 0.49).toFixed(2) // between 0.51 and 1.00
    };
};

const RandomForest = () => {
    const [numTrees, setNumTrees] = useState(5);
    const [targetClass, setTargetClass] = useState('A');
    const [trees, setTrees] = useState(() => Array.from({ length: 5 }, (_, i) => generateTreePrediction(i, 'A')));

    // Re-roll tree predictions when slider or target changes
    useMemo(() => {
        const newTrees = Array.from({ length: numTrees }, (_, i) => generateTreePrediction(i, targetClass));
        setTrees(newTrees);
    }, [numTrees, targetClass]);

    // Calculate ensemble vote
    const ensembleResult = useMemo(() => {
        let countA = 0;
        let countB = 0;

        trees.forEach(t => {
            if (t.prediction === 'A') countA++;
            else countB++;
        });

        const finalPrediction = countA > countB ? 'A' : 'B';
        const isCorrect = finalPrediction === targetClass;

        return { countA, countB, finalPrediction, isCorrect };
    }, [trees, targetClass]);

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-3">
                    Introduction
                </h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    Random Forest is an <strong>ensemble learning</strong> method. Instead of relying on a single, highly complex model, it builds a "forest" of many simple, slightly randomized Decision Trees. It then merges their predictions together to get a highly accurate and stable result.
                </p>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">The Intuition: Wisdom of the Crowd</h2>
                <div className="bg-emerald-50 text-emerald-900 p-6 rounded-2xl border border-emerald-100 flex flex-col md:flex-row gap-6 items-center">
                    <div className="p-4 bg-emerald-100 rounded-full text-emerald-700 shrink-0">
                        <Users size={48} />
                    </div>
                    <div className="space-y-3">
                        <p className="italic text-lg">
                            "A large number of relatively uncorrelated models (trees) operating as a committee will outperform any of the individual constituent models."
                        </p>
                        <p className="text-sm">
                            If you ask one person to guess the exact number of jellybeans in a jar, they will likely be terribly wrong. But if you ask 1,000 independent people and average their guesses, the result is shockingly close to the true answer. Random forest applies this exact principle to Machine Learning.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mathematical Formula / Core Concepts */}
            <section id="math" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">The Secret Sauce: Bagging & Feature Randomness</h2>
                <p className="leading-relaxed">
                    If we just train 100 identical trees on the same data, they will all make the exact same mistakes. The magic of Random Forest is that it forces the trees to be <strong>uncorrelated</strong> (different from one another) using two key techniques:
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-4">
                        <h4 className="font-bold text-slate-800 text-xl border-b border-stone-100 pb-2">1. Bootstrap Aggregating (Bagging)</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Instead of training every tree on the entire dataset, each tree is trained on a <strong>random subset</strong> of the data, drawn <em>with replacement</em>. Because every tree sees slightly different data, every tree learns slightly different rules.
                        </p>
                        <div className="bg-slate-50 p-4 rounded-lg text-center overflow-x-auto text-sm text-slate-700 border border-slate-200">
                            <BlockMath math="\hat{f}(x) = \frac{1}{B} \sum_{b=1}^{B} f_b(x)" />
                            (Averaging the predictions of <InlineMath math="B" /> distinct trees)
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-4">
                        <h4 className="font-bold text-slate-800 text-xl border-b border-stone-100 pb-2">2. Feature Randomness</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Normally, a tree searches <em>every single feature</em> to find the absolute best split. In a Random Forest, each time a tree wants to split, it is only allowed to look at a <strong>random subset of features</strong>.
                            <br /><br />
                            This prevents one ultra-strong feature from dominating every tree, forcing the forest to explore alternative, hidden data patterns.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    Interactive Ensemble Voting Demo
                </h2>
                <p className="text-slate-600">
                    Watch the "Wisdom of the Crowd" in action. Let's pretend the true answer is Class A. Individual trees (weak learners) might guess wrong or have low confidence. But by taking a majority vote, the overall Forest becomes highly resilient to these individual errors.
                </p>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col xl:flex-row gap-8">

                    {/* Controls */}
                    <div className="w-full xl:w-72 flex flex-col space-y-8 bg-stone-50 p-6 rounded-xl border border-stone-200 shrink-0">
                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-semibold text-slate-700">Number of Trees</label>
                                <span className="text-sm text-emerald-700 font-mono font-bold">{numTrees}</span>
                            </div>
                            <input
                                type="range"
                                min="3"
                                max="49"
                                step="2" // ensure tie-breakers are rare
                                value={numTrees}
                                onChange={(e) => setNumTrees(parseInt(e.target.value))}
                                className="w-full accent-emerald-600"
                            />
                            <p className="text-xs text-slate-400 mt-2">More trees = more stability. Notice how the final vote becomes increasingly robust.</p>
                        </div>

                        <div className="pt-6 border-t border-stone-200">
                            <label className="text-sm font-semibold text-slate-700 mb-3 block">Simulated True Class</label>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setTargetClass('A')}
                                    className={`flex-1 py-2 rounded-lg font-bold transition-colors ${targetClass === 'A' ? 'bg-indigo-600 text-white shadow-inner' : 'bg-white border border-stone-300 text-slate-500 hover:bg-stone-50'}`}
                                >
                                    Class A
                                </button>
                                <button
                                    onClick={() => setTargetClass('B')}
                                    className={`flex-1 py-2 rounded-lg font-bold transition-colors ${targetClass === 'B' ? 'bg-rose-600 text-white shadow-inner' : 'bg-white border border-stone-300 text-slate-500 hover:bg-stone-50'}`}
                                >
                                    Class B
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* The Forest Visualization */}
                    <div className="flex-1 space-y-6">
                        {/* Major Voting Result */}
                        <div className={`p-6 rounded-xl border-2 flex items-center justify-between transition-colors ${ensembleResult.isCorrect ? 'bg-emerald-50 border-emerald-400' : 'bg-red-50 border-red-400'}`}>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-1">Random Forest Final Verdict</h3>
                                <p className="text-sm text-slate-600">Majority vote from {numTrees} separate decision trees</p>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-1">Prediction</div>
                                <div className={`text-4xl font-serif font-bold ${ensembleResult.finalPrediction === 'A' ? 'text-indigo-600' : 'text-rose-600'}`}>
                                    Class {ensembleResult.finalPrediction}
                                </div>
                            </div>
                        </div>

                        {/* Individual Trees Grid */}
                        <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="font-bold text-slate-700">The Constituent Trees</h4>
                                <div className="text-sm font-semibold text-slate-500 bg-white px-3 py-1 rounded-full border border-stone-200">
                                    Votes: <span className="text-indigo-600 font-bold ml-1">{ensembleResult.countA} A</span> | <span className="text-rose-600 font-bold ml-1">{ensembleResult.countB} B</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {trees.map(tree => (
                                    <div
                                        key={tree.id}
                                        className={`flex items-center gap-2 p-3 rounded-lg border bg-white flex-grow-0 shrink-0 w-[140px] ${tree.prediction === targetClass ? 'border-emerald-200' : 'border-red-300'}`}
                                    >
                                        <TreePine size={24} className={tree.prediction === 'A' ? 'text-indigo-500' : 'text-rose-500'} />
                                        <div className="flex-1">
                                            <div className="text-xs font-bold text-slate-900 flex justify-between">
                                                <span>Tree {tree.id + 1}</span>
                                            </div>
                                            <div className="text-[10px] text-slate-500 flex justify-between uppercase">
                                                <span>{tree.prediction === 'A' ? 'Vote A' : 'Vote B'}</span>
                                                <span className={tree.prediction === targetClass ? 'text-emerald-600 font-bold' : 'text-red-500 font-bold'}>
                                                    {tree.prediction === targetClass ? 'Correct' : 'Err'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Advanced Topics */}
            <section id="advanced" className="space-y-8 pt-8 border-t border-stone-200 mt-12">
                <h2 className="text-3xl font-serif font-bold text-slate-900 pb-2">Traits & Considerations</h2>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-emerald-800 text-lg">Why it is universally loved</h4>
                        <ul className="text-sm text-slate-600 space-y-4 list-none">
                            <li className="flex gap-3">
                                <span className="text-emerald-500 text-lg leading-none mt-1">✓</span>
                                <div>
                                    <strong className="block text-slate-800">Almost No Overfitting</strong>
                                    Because of the Bagging process, adding more trees to the forest does not cause overfitting. It only makes the prediction more stable.
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-emerald-500 text-lg leading-none mt-1">✓</span>
                                <div>
                                    <strong className="block text-slate-800">Feature Importance</strong>
                                    As a byproduct of training, Random Forests natively calculate which features were the most useful across all trees in reducing impurity. This makes them excellent for diagnosing datasets.
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-rose-800 text-lg">The Trade-offs</h4>
                        <ul className="text-sm text-slate-600 space-y-4 list-none">
                            <li className="flex gap-3">
                                <span className="text-rose-500 text-lg leading-none mt-1">✗</span>
                                <div>
                                    <strong className="block text-slate-800">Black Box Model</strong>
                                    You lose the interpretability of a single Decision Tree. You cannot visually trace the boolean logic of 500 trees voting at once.
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-rose-500 text-lg leading-none mt-1">✗</span>
                                <div>
                                    <strong className="block text-slate-800">Prediction Speed & File Size</strong>
                                    A complex forest can take up hundreds of megabytes of disk space and takes much longer to make a prediction than a simple linear model, because data must traverse hundreds of separate trees.
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default RandomForest;
