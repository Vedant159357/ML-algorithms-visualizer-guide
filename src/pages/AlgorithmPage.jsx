import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/layout/Sidebar';
import LinearRegression from '../components/algorithms/LinearRegression';
import RidgeRegression from '../components/algorithms/RidgeRegression';
import LassoRegression from '../components/algorithms/LassoRegression';
import ElasticNet from '../components/algorithms/ElasticNet';
import LogisticRegression from '../components/algorithms/LogisticRegression';
import DecisionTrees from '../components/algorithms/DecisionTrees';
import KMeans from '../components/algorithms/KMeans';
import SoftmaxRegression from '../components/algorithms/SoftmaxRegression';
import Perceptron from '../components/algorithms/Perceptron';
import NaiveBayes from '../components/algorithms/NaiveBayes';
import KNearestNeighbors from '../components/algorithms/KNearestNeighbors';
import SVM from '../components/algorithms/SVM';
import PCAComponent from '../components/algorithms/PCA';
import RandomForest from '../components/algorithms/RandomForest';
import GradientBoosting from '../components/algorithms/GradientBoosting';
import AdaBoost from '../components/algorithms/AdaBoost';
import XGBoost from '../components/algorithms/XGBoost';
import LightGBM from '../components/algorithms/LightGBM';
import HierarchicalClustering from '../components/algorithms/HierarchicalClustering';
import DBSCANComponent from '../components/algorithms/DBSCAN';
import GMM from '../components/algorithms/GMM';

const AlgorithmPage = () => {
    const { id } = useParams();

    // Temporary mapping just for page display before full implementation
    const titleMapping = {
        'linear-regression': 'Linear Regression',
        'ridge-regression': 'Ridge Regression (L2)',
        'lasso-regression': 'Lasso Regression (L1)',
        'elastic-net': 'Elastic Net',
        'logistic-regression': 'Logistic Regression',
        'softmax-regression': 'Softmax Regression',
        'perceptron': 'Perceptron',
        'naive-bayes': 'Naive Bayes',
        'knn': 'K-Nearest Neighbors (KNN)',
        'svm': 'Support Vector Machines (SVM)',
        'decision-trees': 'Decision Trees',
        'random-forest': 'Random Forest',
        'gradient-boosting': 'Gradient Boosting',
        'adaboost': 'AdaBoost',
        'xgboost': 'XGBoost',
        'lightgbm': 'LightGBM',
        'hierarchical-clustering': 'Hierarchical Clustering',
        'dbscan': 'DBSCAN',
        'gmm': 'Gaussian Mixture Models (GMM)',
        'pca': 'Principal Component Analysis (PCA)',
        'kmeans': 'K-Means Clustering',
    };

    const algoTitle = titleMapping[id] || id.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase());

    return (
        <div className="flex flex-1 w-full mx-auto max-w-[1600px] h-full overflow-hidden">
            <Sidebar />

            <div className="flex-1 overflow-y-auto px-4 md:px-12 lg:px-24 py-12 max-w-6xl min-w-0">
                <div className="space-y-16 pb-32">
                    {/* Header */}
                    <header className="space-y-4">
                        <div className="text-rose-800 font-semibold tracking-wide text-sm uppercase">Algorithm Overview</div>
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
                            {algoTitle}
                        </h1>
                        <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
                            An interactive guide to understanding the mathematics, intuition, and application behind {algoTitle.toLowerCase()}.
                        </p>
                    </header>

                    {/* Content Area */}
                    <section className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm min-h-[400px]">
                        {id === 'linear-regression' && <LinearRegression />}
                        {id === 'ridge-regression' && <RidgeRegression />}
                        {id === 'lasso-regression' && <LassoRegression />}
                        {id === 'elastic-net' && <ElasticNet />}
                        {id === 'logistic-regression' && <LogisticRegression />}
                        {id === 'softmax-regression' && <SoftmaxRegression />}
                        {id === 'perceptron' && <Perceptron />}
                        {id === 'naive-bayes' && <NaiveBayes />}
                        {id === 'knn' && <KNearestNeighbors />}
                        {id === 'svm' && <SVM />}
                        {id === 'decision-trees' && <DecisionTrees />}
                        {id === 'random-forest' && <RandomForest />}
                        {id === 'gradient-boosting' && <GradientBoosting />}
                        {id === 'adaboost' && <AdaBoost />}
                        {id === 'xgboost' && <XGBoost />}
                        {id === 'lightgbm' && <LightGBM />}
                        {id === 'hierarchical-clustering' && <HierarchicalClustering />}
                        {id === 'dbscan' && <DBSCANComponent />}
                        {id === 'gmm' && <GMM />}
                        {id === 'pca' && <PCAComponent />}
                        {id === 'kmeans' && <KMeans />}

                        {!['linear-regression', 'ridge-regression', 'lasso-regression', 'elastic-net', 'logistic-regression', 'softmax-regression', 'perceptron', 'naive-bayes', 'knn', 'svm', 'decision-trees', 'random-forest', 'gradient-boosting', 'adaboost', 'xgboost', 'lightgbm', 'hierarchical-clustering', 'dbscan', 'gmm', 'pca', 'kmeans'].includes(id) && (
                            <div className="flex items-center justify-center h-full text-slate-400 text-lg">
                                Interactive content for {algoTitle} will be rendered here...
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
};

export default AlgorithmPage;
