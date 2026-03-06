import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { ChevronRight } from 'lucide-react';

const categories = [
    {
        title: "Regression",
        items: [
            { id: "linear-regression", label: "Linear Regression" },
            { id: "ridge-regression", label: "Ridge Regression (L2)" },
            { id: "lasso-regression", label: "Lasso Regression (L1)" },
            { id: "elastic-net", label: "Elastic Net" }
        ]
    },
    {
        title: "Classification",
        items: [
            { id: "logistic-regression", label: "Logistic Regression" },
            { id: "softmax-regression", label: "Softmax Regression" },
            { id: "perceptron", label: "Perceptron" },
            { id: "naive-bayes", label: "Naive Bayes" },
            { id: "knn", label: "K-Nearest Neighbors (KNN)" },
            { id: "svm", label: "Support Vector Machines (SVM)" }
        ]
    },
    {
        title: "Tree-Based Models",
        items: [
            { id: "decision-trees", label: "Decision Trees" },
            { id: "random-forest", label: "Random Forest" },
            { id: "gradient-boosting", label: "Gradient Boosting" },
            { id: "adaboost", label: "AdaBoost" },
            { id: "xgboost", label: "XGBoost" },
            { id: "lightgbm", label: "LightGBM" }
        ]
    },
    {
        title: "Clustering & Dimensionality",
        items: [
            { id: "pca", label: "Principal Component Analysis (PCA)" },
            { id: "kmeans", label: "K-Means" },
            { id: "hierarchical-clustering", label: "Hierarchical Clustering" },
            { id: "dbscan", label: "DBSCAN" },
            { id: "gmm", label: "Gaussian Mixture Models (GMM)" }
        ]
    }
];

const Sidebar = () => {
    const location = useLocation();
    const currentPath = location.pathname;

    return (
        <aside className="w-64 lg:w-72 flex-shrink-0 border-r border-stone-200 bg-stone-50 h-full overflow-y-auto py-6 px-4 hidden md:block hide-scrollbar">
            <h2 className="font-serif text-lg font-bold text-slate-900 mb-6 px-2">
                Study Guide
            </h2>

            <div className="space-y-6">
                {categories.map((category) => (
                    <div key={category.title}>
                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">
                            {category.title}
                        </h3>
                        <ul className="space-y-1">
                            {category.items.map((item) => {
                                const isActive = currentPath === `/algo/${item.id}`;
                                return (
                                    <li key={item.id}>
                                        <Link
                                            to={`/algo/${item.id}`}
                                            className={clsx(
                                                "flex items-center justify-between px-2 py-2 rounded-md transition-all text-sm font-medium",
                                                isActive
                                                    ? "bg-rose-50 text-rose-800"
                                                    : "text-slate-600 hover:bg-stone-100 hover:text-slate-900"
                                            )}
                                        >
                                            <span className="truncate pr-2">{item.label}</span>
                                            {isActive && <ChevronRight size={14} className="opacity-70" />}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;
