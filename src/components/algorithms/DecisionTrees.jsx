import React, { useState } from 'react';
import { BlockMath, InlineMath } from 'react-katex';

const treeData = {
    name: "Root",
    condition: "X₁ ≤ 5?",
    samples: 100,
    gini: 0.5,
    class: "Mixed",
    left: {
        name: "Node A",
        condition: "X₂ ≤ 2.5?",
        samples: 40,
        gini: 0.2,
        class: "Class 0",
        left: {
            name: "Leaf 1",
            samples: 35,
            gini: 0.0,
            class: "Class 0",
            isLeaf: true
        },
        right: {
            name: "Leaf 2",
            samples: 5,
            gini: 0.0,
            class: "Class 1",
            isLeaf: true
        }
    },
    right: {
        name: "Node B",
        condition: "X₃ ≤ 1.8?",
        samples: 60,
        gini: 0.15,
        class: "Class 1",
        left: {
            name: "Leaf 3",
            samples: 55,
            gini: 0.0,
            class: "Class 1",
            isLeaf: true
        },
        right: {
            name: "Leaf 4",
            samples: 5,
            gini: 0.0,
            class: "Class 0",
            isLeaf: true
        }
    }
};

const TreeNode = ({ node, depth = 0 }) => {
    const isLeaf = node.isLeaf || (!node.left && !node.right);

    // Styling based on depth and leaf status
    const bgColor = isLeaf ? (node.class === "Class 0" ? "bg-rose-100 border-rose-300" : "bg-blue-100 border-blue-300") : "bg-white border-slate-300";
    const textColor = isLeaf ? (node.class === "Class 0" ? "text-rose-900" : "text-blue-900") : "text-slate-800";

    return (
        <div className="flex flex-col items-center">
            {/* Node Box */}
            <div className={`
              border-2 rounded-xl p-3 w-40 text-center shadow-sm relative z-10 transition-transform hover:scale-105
              ${bgColor} ${textColor}
          `}>
                {!isLeaf && (
                    <div className="font-bold border-b border-black/10 pb-1 mb-1 text-sm bg-stone-100/50 rounded-t-lg">
                        {node.condition}
                    </div>
                )}
                <div className="text-xs space-y-1 py-1">
                    <div>Samples: <span className="font-mono font-bold">{node.samples}</span></div>
                    <div>Gini: <span className="font-mono">{node.gini.toFixed(2)}</span></div>
                    {isLeaf && <div className="font-bold uppercase tracking-wider mt-1">{node.class}</div>}
                </div>
            </div>

            {/* Children / Branches */}
            {!isLeaf && (
                <div className="flex justify-center mt-6 relative w-full gap-8">
                    {/* Connecting Lines */}
                    <div className="absolute -top-6 left-1/2 w-1/2 h-6 border-l-2 border-t-2 border-slate-300 rounded-tl-xl -translate-x-full"></div>
                    <div className="absolute -top-6 right-1/2 w-1/2 h-6 border-r-2 border-t-2 border-slate-300 rounded-tr-xl translate-x-full"></div>

                    {/* Left Label */}
                    <div className="absolute -top-3 left-[20%] bg-stone-50 px-1 text-xs text-rose-600 font-bold z-20">Yes</div>
                    {/* Right Label */}
                    <div className="absolute -top-3 right-[20%] bg-stone-50 px-1 text-xs text-blue-600 font-bold z-20">No</div>

                    <div className="w-1/2 flex justify-end pr-2">
                        <TreeNode node={node.left} depth={depth + 1} />
                    </div>
                    <div className="w-1/2 flex justify-start pl-2">
                        <TreeNode node={node.right} depth={depth + 1} />
                    </div>
                </div>
            )}
        </div>
    );
};

const DecisionTrees = () => {
    const [maxDepth, setMaxDepth] = useState(2);

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed">
                    Decision Trees are versatile machine learning algorithms capable of performing both classification and regression tasks.
                    They work by repeatedly splitting the data into subsets based on the value of a single feature, creating a tree-like model of decisions.
                </p>
            </section>

            {/* Intuition */}
            <section id="intuition" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Intuition</h2>
                <div className="bg-emerald-50 text-emerald-900 p-6 rounded-2xl border border-emerald-100 italic">
                    <p>
                        Think of a Decision Tree like a game of <strong>20 Questions</strong>. It asks a series of True/False questions about your data (e.g., "Is age &gt; 30?", "Is salary &lt; 50k?").
                        Each question narrows down the possibilities until it reaches a conclusion (a leaf node).
                        The algorithm's magic lies in deciding <strong className="underline decoration-emerald-300">which question to ask first</strong> to separate the data most effectively.
                    </p>
                </div>
            </section>

            {/* Mathematical Formula */}
            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Mathematics of Splitting</h2>
                <p className="leading-relaxed">
                    How does the tree choose the best feature to split on? It uses metrics like <strong>Gini Impurity</strong> or <strong>Entropy</strong> to measure the "purity" of the resulting groups.
                    A perfect split creates groups containing exactly one class (Gini = 0).
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center flex flex-col justify-center">
                        <p className="text-sm text-slate-500 mb-4 uppercase tracking-widest font-semibold">Gini Impurity</p>
                        <BlockMath math="G = 1 - \sum_{i=1}^{C} (p_i)^2" />
                        <p className="text-xs text-slate-500 mt-4 px-4">— Computes probability of a specific feature being classified incorrectly if drawn randomly. Used by CART algorithm.</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm overflow-x-auto text-center flex flex-col justify-center">
                        <p className="text-sm text-slate-500 mb-4 uppercase tracking-widest font-semibold">Entropy</p>
                        <BlockMath math="H = - \sum_{i=1}^{C} p_i \log_2(p_i)" />
                        <p className="text-xs text-slate-500 mt-4 px-4">— Measures the amount of information or disorder. The goal is to maximize Information Gain (<InlineMath math="H_{parent} - H_{children}" />). Used by ID3/C4.5 algorithms.</p>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Tree Structure Visualization</h2>
                <p className="text-slate-600">
                    Observe how the dataset is split. The root node contains 100 samples with a high Gini impurity. As the data splits through true/false conditions, the leaf nodes become completely "pure" (Gini = 0.00).
                </p>

                <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 shadow-sm overflow-x-auto">
                    <div className="min-w-[600px] flex justify-center py-8">
                        {/* Force re-render of tree structure by using key or just mapping based on maxDepth state if it was fully dynamic. Here it's static for illustration. */}
                        <TreeNode node={treeData} />
                    </div>

                    <div className="mt-8 p-4 bg-white border border-stone-200 rounded-lg text-sm text-slate-600">
                        <strong className="text-slate-900">Note:</strong> Real decision trees can grow hundreds of layers deep. To prevent overfitting (memorizing the training data), we use techniques like "pruning" or limiting the <code className="bg-slate-100 px-1 rounded text-rose-800">max_depth</code>.
                    </div>
                </div>
            </section>

            {/* Advanced Topics */}
            <section id="advanced" className="space-y-8 pt-8 border-t border-stone-200 mt-12">
                <h2 className="text-3xl font-serif font-bold text-slate-900 pb-2">Traits & Limitations</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2"><span className="text-emerald-600">⊕</span> The Good</h4>
                        <ul className="text-sm text-slate-600 space-y-3 list-none">
                            <li className="flex gap-2">
                                <span className="text-emerald-500 text-lg leading-none">•</span>
                                <div>
                                    <strong className="block text-slate-800">Highly Interpretable</strong>
                                    It's a white-box model. You can literally print out the tree and trace the exact Boolean logic used to make a prediction.
                                </div>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-emerald-500 text-lg leading-none">•</span>
                                <div>
                                    <strong className="block text-slate-800">Minimal Data Prep</strong>
                                    Requires very little data preprocessing. It does not require feature scaling (normalization/standardization) and can handle mixed data types (categorical and numerical) natively.
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2"><span className="text-rose-600">⊖</span> The Bad</h4>
                        <ul className="text-sm text-slate-600 space-y-3 list-none">
                            <li className="flex gap-2">
                                <span className="text-rose-500 text-lg leading-none">•</span>
                                <div>
                                    <strong className="block text-slate-800">Extreme Overfitting</strong>
                                    Without constraints (like setting <code className="bg-slate-100 text-rose-800 px-1 rounded">max_depth</code>), a tree will keep splitting until it perfectly memorizes the training data, capturing all the noise and generalizing terribly.
                                </div>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-rose-500 text-lg leading-none">•</span>
                                <div>
                                    <strong className="block text-slate-800">Instability (High Variance)</strong>
                                    A tiny change in the training data can result in a completely different tree structure being generated. (This is solved by using Random Forests).
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default DecisionTrees;
