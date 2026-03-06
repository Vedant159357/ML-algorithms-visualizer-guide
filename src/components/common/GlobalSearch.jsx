import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, X, ArrowRight } from 'lucide-react';

// Comprehensive search index mapping IDs to labels and keywords
const searchIndex = [
    { id: 'linear-regression', label: 'Linear Regression', category: 'Regression', keywords: ['line', 'best fit', 'mse', 'slope'] },
    { id: 'ridge-regression', label: 'Ridge Regression (L2)', category: 'Regression', keywords: ['l2 penalty', 'regularization', 'bias variance'] },
    { id: 'lasso-regression', label: 'Lasso Regression (L1)', category: 'Regression', keywords: ['l1 penalty', 'feature selection', 'sparse'] },
    { id: 'elastic-net', label: 'Elastic Net', category: 'Regression', keywords: ['l1', 'l2', 'combination', 'regularization'] },
    { id: 'logistic-regression', label: 'Logistic Regression', category: 'Classification', keywords: ['sigmoid', 'probability', 'log odds', 'binary'] },
    { id: 'softmax-regression', label: 'Softmax Regression', category: 'Classification', keywords: ['multinomial', 'multi-class', 'cross entropy'] },
    { id: 'perceptron', label: 'Perceptron', category: 'Classification', keywords: ['neural network', 'binary', 'margin'] },
    { id: 'naive-bayes', label: 'Naive Bayes', category: 'Classification', keywords: ['probability', 'bayes theorem', 'spam filter', 'text'] },
    { id: 'knn', label: 'K-Nearest Neighbors (KNN)', category: 'Classification', keywords: ['distance', 'euclidean', 'majority vote', 'lazy'] },
    { id: 'svm', label: 'Support Vector Machines (SVM)', category: 'Classification', keywords: ['margin', 'hyperplane', 'kernel trick', 'support vectors'] },
    { id: 'decision-trees', label: 'Decision Trees', category: 'Tree-Based', keywords: ['split', 'gini', 'entropy', 'information gain', 'rules'] },
    { id: 'random-forest', label: 'Random Forest', category: 'Tree-Based', keywords: ['ensemble', 'bagging', 'voting', 'trees'] },
    { id: 'gradient-boosting', label: 'Gradient Boosting', category: 'Tree-Based', keywords: ['ensemble', 'boosting', 'residuals', 'sequential'] },
    { id: 'adaboost', label: 'AdaBoost', category: 'Tree-Based', keywords: ['boosting', 'stumps', 'weights', 'errors'] },
    { id: 'xgboost', label: 'XGBoost', category: 'Tree-Based', keywords: ['extreme', 'gradient', 'regularization', 'fast'] },
    { id: 'lightgbm', label: 'LightGBM', category: 'Tree-Based', keywords: ['histogram', 'leaf-wise', 'fast', 'gradient'] },
    { id: 'pca', label: 'Principal Component Analysis (PCA)', category: 'Dimensionality', keywords: ['variance', 'eigenvectors', 'reduction', 'projection'] },
    { id: 'kmeans', label: 'K-Means', category: 'Clustering', keywords: ['centroids', 'unsupervised', 'distance', 'clusters'] },
    { id: 'hierarchical-clustering', label: 'Hierarchical Clustering', category: 'Clustering', keywords: ['dendrogram', 'agglomerative', 'linkage'] },
    { id: 'dbscan', label: 'DBSCAN', category: 'Clustering', keywords: ['density', 'epsilon', 'minpts', 'noise'] },
    { id: 'gmm', label: 'Gaussian Mixture Models (GMM)', category: 'Clustering', keywords: ['em algorithm', 'expectation maximization', 'soft clustering', 'probability'] }
];

const GlobalSearch = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef(null);
    const navigate = useNavigate();

    // Handle open/close events
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };

        const handleCustomEvent = () => setIsOpen(true);

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('open-search', handleCustomEvent);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('open-search', handleCustomEvent);
        };
    }, [isOpen]);

    // Focus input when opened
    useEffect(() => {
        if (isOpen) {
            setQuery('');
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [isOpen]);

    // Filtering logic
    const filteredResults = searchIndex.filter(item => {
        if (!query) return true;
        const lowerQuery = query.toLowerCase();
        return (
            item.label.toLowerCase().includes(lowerQuery) ||
            item.category.toLowerCase().includes(lowerQuery) ||
            item.keywords.some(kw => kw.toLowerCase().includes(lowerQuery))
        );
    });

    // Keyboard navigation within the modal
    useEffect(() => {
        const handleNav = (e) => {
            if (!isOpen) return;

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex(prev => (prev + 1) % filteredResults.length);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex(prev => (prev - 1 + filteredResults.length) % filteredResults.length);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (filteredResults.length > 0) {
                    executeSearch(filteredResults[selectedIndex]);
                }
            }
        };

        window.addEventListener('keydown', handleNav);
        return () => window.removeEventListener('keydown', handleNav);
    }, [isOpen, filteredResults, selectedIndex]);

    const executeSearch = (item) => {
        setIsOpen(false);
        navigate(`/algo/${item.id}`);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex justify-center items-start pt-[15vh] px-4"
                    >
                        {/* Modal container - stop propagation to prevent backdrop click closing */}
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col"
                            style={{ maxHeight: '60vh' }}
                        >
                            {/* Search Input Area */}
                            <div className="flex items-center px-4 py-4 border-b border-stone-100">
                                <Search className="text-slate-400 mr-3" size={24} />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={query}
                                    onChange={(e) => {
                                        setQuery(e.target.value);
                                        setSelectedIndex(0); // Reset selection on type
                                    }}
                                    placeholder="Search algorithms, keywords, or models..."
                                    className="flex-1 bg-transparent border-none outline-none text-lg text-slate-800 placeholder:text-slate-300 font-sans"
                                />
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-1 px-2 rounded-md bg-stone-100 text-slate-500 hover:bg-stone-200 hover:text-slate-700 transition-colors flex items-center gap-1 text-xs font-semibold uppercase tracking-wider"
                                >
                                    <span className="hidden sm:inline">Esc</span>
                                    <X size={14} />
                                </button>
                            </div>

                            {/* Results Area */}
                            <div className="flex-1 overflow-y-auto p-2 hide-scrollbar">
                                {filteredResults.length > 0 ? (
                                    <ul className="space-y-1">
                                        {filteredResults.map((item, index) => {
                                            const isSelected = index === selectedIndex;
                                            return (
                                                <li key={item.id}>
                                                    <button
                                                        onClick={() => executeSearch(item)}
                                                        onMouseEnter={() => setSelectedIndex(index)}
                                                        className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-colors ${isSelected ? 'bg-rose-50 border-rose-100 border' : 'border border-transparent hover:bg-stone-50'
                                                            }`}
                                                    >
                                                        <div>
                                                            <div className={`font-semibold ${isSelected ? 'text-rose-800' : 'text-slate-800'}`}>
                                                                {item.label}
                                                            </div>
                                                            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">
                                                                {item.category}
                                                            </div>
                                                        </div>
                                                        {isSelected && (
                                                            <ArrowRight size={18} className="text-rose-600" />
                                                        )}
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                ) : (
                                    <div className="px-6 py-12 text-center">
                                        <div className="text-slate-300 mb-2 flex justify-center">
                                            <Search size={32} />
                                        </div>
                                        <div className="text-slate-600 font-medium">No algorithms found</div>
                                        <div className="text-sm text-slate-400 mt-1">Try searching for a different keyword or category.</div>
                                    </div>
                                )}
                            </div>

                            {/* Footer hint */}
                            <div className="px-4 py-3 border-t border-stone-100 bg-stone-50/50 flex items-center justify-between text-xs text-slate-400">
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 rounded bg-white border border-stone-200 text-slate-500 font-sans">↑</kbd><kbd className="px-1.5 py-0.5 rounded bg-white border border-stone-200 text-slate-500 font-sans">↓</kbd> to navigate</span>
                                    <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 rounded bg-white border border-stone-200 text-slate-500 font-sans">Enter</kbd> to select</span>
                                </div>
                                <div className="hidden sm:flex flex-row items-center gap-1">
                                    <Command size={12} />
                                    <span>K</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default GlobalSearch;
