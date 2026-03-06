import React, { useState, useMemo } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import { Mail, CheckCircle2, XCircle, AlertCircle, TrendingUp } from 'lucide-react';

const NaiveBayes = () => {
    // Interactive Spam Filter Demo State
    const [word1, setWord1] = useState(true); // "free"
    const [word2, setWord2] = useState(false); // "urgent"
    const [word3, setWord3] = useState(false); // "meeting"

    // Hardcoded probabilities for the demo
    // P(Spam) and P(Ham)
    const pSpam = 0.4;
    const pHam = 0.6;

    // Likelihoods: P(Word | Class)
    const likelihoods = {
        free: { spam: 0.8, ham: 0.1 },
        urgent: { spam: 0.6, ham: 0.2 },
        meeting: { spam: 0.05, ham: 0.7 }
    };

    // Calculate probabilities based on selected words
    const calculateProbabilities = () => {
        // Calculate P(Words | Spam) * P(Spam)
        let probSpamScore = pSpam;
        if (word1) probSpamScore *= likelihoods.free.spam; else probSpamScore *= (1 - likelihoods.free.spam);
        if (word2) probSpamScore *= likelihoods.urgent.spam; else probSpamScore *= (1 - likelihoods.urgent.spam);
        if (word3) probSpamScore *= likelihoods.meeting.spam; else probSpamScore *= (1 - likelihoods.meeting.spam);

        // Calculate P(Words | Ham) * P(Ham)
        let probHamScore = pHam;
        if (word1) probHamScore *= likelihoods.free.ham; else probHamScore *= (1 - likelihoods.free.ham);
        if (word2) probHamScore *= likelihoods.urgent.ham; else probHamScore *= (1 - likelihoods.urgent.ham);
        if (word3) probHamScore *= likelihoods.meeting.ham; else probHamScore *= (1 - likelihoods.meeting.ham);

        // Normalize to get final percentages
        const total = probSpamScore + probHamScore;
        const finalSpam = total === 0 ? 0 : (probSpamScore / total) * 100;
        const finalHam = total === 0 ? 0 : (probHamScore / total) * 100;

        return {
            spamScore: probSpamScore,
            hamScore: probHamScore,
            finalSpam,
            finalHam
        };
    };

    const results = calculateProbabilities();
    const isSpam = results.finalSpam > results.finalHam;

    return (
        <div className="space-y-16 text-slate-800">

            {/* Introduction */}
            <section id="introduction" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Introduction</h2>
                <p className="leading-relaxed text-lg text-slate-700">
                    <strong>Naive Bayes</strong> is a probabilistic classification algorithm based on applying Bayes' Theorem. Despite the "naive" assumption that all features are completely independent of each other, it performs incredibly well in practice, particularly for text classification tasks like Spam Filtering and Sentiment Analysis.
                </p>
            </section>

            {/* Bayes Theorem */}
            <section id="math" className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Bayes' Theorem</h2>

                <p className="leading-relaxed text-slate-700">
                    At its core, the algorithm calculates the probability of a class (e.g., "Spam") given a set of features (e.g., the words in an email). It does this by flipping the problem around: it looks at how often those words appear in emails we <em>already know</em> are spam.
                </p>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
                    <div className="text-lg md:text-xl lg:text-2xl text-slate-800 font-serif mb-6 text-center overflow-x-auto w-full py-4 bg-white border border-slate-200 rounded-xl">
                        <BlockMath math="P(y | X) = \frac{P(X | y) \cdot P(y)}{P(X)}" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                            <h4 className="font-bold text-indigo-900 mb-1 flex justify-between items-center text-sm">
                                Posterior <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-mono text-[10px]">P(y|X)</span>
                            </h4>
                            <p className="text-xs text-slate-600">The probability that the email is Spam <em>given</em> that it contains the word "free". (This is what we want to calculate).</p>
                        </div>

                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                            <h4 className="font-bold text-emerald-900 mb-1 flex justify-between items-center text-sm">
                                Likelihood <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-mono text-[10px]">P(X|y)</span>
                            </h4>
                            <p className="text-xs text-slate-600">The probability that the word "free" appears, <em>given</em> that we know the email is Spam. (Calculated from historical data).</p>
                        </div>

                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                            <h4 className="font-bold text-amber-900 mb-1 flex justify-between items-center text-sm">
                                Prior <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded font-mono text-[10px]">P(y)</span>
                            </h4>
                            <p className="text-xs text-slate-600">The overall probability of any incoming email being Spam, regardless of its contents.</p>
                        </div>

                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden group opacity-70">
                            <div className="absolute top-0 left-0 w-1 h-full bg-slate-400"></div>
                            <h4 className="font-bold text-slate-700 mb-1 flex justify-between items-center text-sm">
                                Marginal <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono text-[10px]">P(X)</span>
                            </h4>
                            <p className="text-[11px] text-slate-500 leading-tight">The overall probability of the word "free" appearing in any email. <em>(Often ignored in calculation because it's constant for all classes).</em></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* The "Naive" Assumption */}
            <section id="naive" className="space-y-4">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2">Why is it "Naive"?</h2>

                <div className="flex gap-4 items-start bg-rose-50 p-6 rounded-2xl border border-rose-100">
                    <div className="bg-rose-200 text-rose-700 p-2 rounded-lg shrink-0 mt-1">
                        <AlertCircle size={24} />
                    </div>
                    <div className="space-y-2">
                        <p className="leading-relaxed text-rose-900 font-medium">
                            It assumes that every single feature is completely independent of every other feature.
                        </p>
                        <p className="text-sm text-rose-800">
                            For example, in a spam filter, it assumes that the appearance of the word <strong>"Prince"</strong> has absolutely no relation to the appearance of the word <strong>"Nigeria"</strong>. In reality, these words are highly correlated. However, despite this naive and incorrect assumption, the math simplifies beautifully and the algorithm still manages to classify data correctly in most real-world scenarios!
                        </p>
                        <div className="bg-white/60 inline-block px-4 py-2 rounded-lg border border-rose-200 mt-2 font-mono text-sm text-center">
                            <InlineMath math="P(X | y) = P(x_1 | y) \cdot P(x_2 | y) \cdot P(x_3 | y) ..." />
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Demo */}
            <section id="visual" className="space-y-8 pt-6">
                <h2 className="text-3xl font-serif font-bold text-slate-900 border-b border-stone-200 pb-2 flex items-center gap-2">
                    Interactive Spam Filter Simulator
                </h2>
                <p className="text-slate-600">
                    Pretend we have trained a Naive Bayes classifier. It knows that 40% of all emails are Spam. It also knows the likelihood of certain words appearing in Spam vs. Ham (Valid) emails.
                    <br />
                    Toggle the words below to "write" a short email and watch how the probabilities multiply together to determine the final classification!
                </p>

                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col xl:flex-row gap-8">

                    {/* Controls (The Email) */}
                    <div className="w-full xl:w-80 flex flex-col space-y-6 bg-stone-50 p-6 rounded-xl border border-stone-200 shrink-0">
                        <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
                            <Mail className="text-slate-500" size={20} />
                            <h3 className="font-bold text-slate-800">Compose Email</h3>
                        </div>

                        <div className="space-y-3">
                            <label className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${word1 ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
                                <input type="checkbox" className="w-5 h-5 accent-indigo-600 mr-3" checked={word1} onChange={() => setWord1(!word1)} />
                                <div className="flex-1">
                                    <div className="font-bold text-slate-800 text-sm">"Free"</div>
                                    <div className="text-[10px] text-slate-500 font-mono">P(Spam): 0.8 | P(Ham): 0.1</div>
                                </div>
                            </label>

                            <label className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${word2 ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
                                <input type="checkbox" className="w-5 h-5 accent-indigo-600 mr-3" checked={word2} onChange={() => setWord2(!word2)} />
                                <div className="flex-1">
                                    <div className="font-bold text-slate-800 text-sm">"Urgent"</div>
                                    <div className="text-[10px] text-slate-500 font-mono">P(Spam): 0.6 | P(Ham): 0.2</div>
                                </div>
                            </label>

                            <label className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${word3 ? 'bg-emeraldo-50 border-emerald-200' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
                                <input type="checkbox" className="w-5 h-5 accent-emerald-600 mr-3" checked={word3} onChange={() => setWord3(!word3)} />
                                <div className="flex-1">
                                    <div className="font-bold text-slate-800 text-sm">"Meeting"</div>
                                    <div className="text-[10px] text-slate-500 font-mono">P(Spam): 0.05 | P(Ham): 0.7</div>
                                </div>
                            </label>
                        </div>

                        <div className="mt-auto pt-4 border-t border-stone-200 text-xs text-slate-500 bg-white p-3 rounded-lg text-center font-mono">
                            Prior: P(Spam) = 0.40<br />Prior: P(Ham) = 0.60
                        </div>
                    </div>

                    {/* Calculation & Results */}
                    <div className="flex-1 flex flex-col space-y-8">

                        {/* The Math Chains */}
                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Spam Calculation */}
                            <div className="bg-rose-50 border border-rose-100 p-5 rounded-xl space-y-3">
                                <h4 className="font-bold text-rose-900 border-b border-rose-200 pb-2 text-sm uppercase tracking-wider">Spam Probability Score</h4>
                                <div className="font-mono text-sm text-rose-800 space-y-1 bg-white p-3 rounded border border-rose-100 h-[100px] flex flex-col justify-center">
                                    <div className="text-[10px] text-slate-400 mb-1">P(Spam) * P(W1|S) * P(W2|S) * P(W3|S)</div>
                                    <div className="tracking-widest">
                                        0.40
                                        {word1 ? ' * 0.80' : ' * 0.20'}
                                        {word2 ? ' * 0.60' : ' * 0.40'}
                                        {word3 ? ' * 0.05' : ' * 0.95'}
                                    </div>
                                    <div className="font-bold text-rose-600 mt-2 border-t pt-2">= {results.spamScore.toFixed(5)}</div>
                                </div>
                            </div>

                            {/* Ham Calculation */}
                            <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-xl space-y-3">
                                <h4 className="font-bold text-emerald-900 border-b border-emerald-200 pb-2 text-sm uppercase tracking-wider">Ham Probability Score</h4>
                                <div className="font-mono text-sm text-emerald-800 space-y-1 bg-white p-3 rounded border border-emerald-100 h-[100px] flex flex-col justify-center">
                                    <div className="text-[10px] text-slate-400 mb-1">P(Ham) * P(W1|H) * P(W2|H) * P(W3|H)</div>
                                    <div className="tracking-widest">
                                        0.60
                                        {word1 ? ' * 0.10' : ' * 0.90'}
                                        {word2 ? ' * 0.20' : ' * 0.80'}
                                        {word3 ? ' * 0.70' : ' * 0.30'}
                                    </div>
                                    <div className="font-bold text-emerald-600 mt-2 border-t pt-2">= {results.hamScore.toFixed(5)}</div>
                                </div>
                            </div>
                        </div>

                        {/* Final Classification Banner */}
                        <div className={`mt-auto p-6 rounded-2xl border-2 flex items-center justify-between transition-colors duration-500 ${isSpam ? 'bg-rose-50 border-rose-500' : 'bg-emerald-50 border-emerald-500'}`}>

                            <div className="flex items-center gap-4">
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 shadow-sm ${isSpam ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'}`}>
                                    {isSpam ? <XCircle size={32} /> : <CheckCircle2 size={32} />}
                                </div>
                                <div>
                                    <div className={`text-sm font-bold uppercase tracking-widest ${isSpam ? 'text-rose-600' : 'text-emerald-600'}`}>Final Classification</div>
                                    <div className="text-3xl font-black text-slate-900 font-serif">
                                        {isSpam ? 'SPAM EMAIL' : 'VALID EMAIL (HAM)'}
                                    </div>
                                </div>
                            </div>

                            <div className="text-right space-y-1 bg-white px-6 py-4 rounded-xl shadow-sm border border-slate-200">
                                <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2 border-b pb-1">Normalized Probabilities</div>
                                <div className="flex items-center justify-end gap-3">
                                    <span className="text-sm font-bold text-rose-600">Spam:</span>
                                    <span className="font-mono text-xl font-bold">{results.finalSpam.toFixed(1)}%</span>
                                </div>
                                <div className="flex items-center justify-end gap-3">
                                    <span className="text-sm font-bold text-emerald-600">Ham:</span>
                                    <span className="font-mono text-xl font-bold">{results.finalHam.toFixed(1)}%</span>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default NaiveBayes;
