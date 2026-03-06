import { motion } from 'framer-motion';
import { ArrowRight, Layers, Network, ScatterChart as ScatterIcon, GitBranch, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
    {
        title: "Regression",
        desc: "Predicting continuous values through linear relationships and regularization.",
        color: "text-blue-700 bg-blue-50 border-blue-100",
        icon: <ScatterIcon size={20} />,
        link: "/algo/linear-regression"
    },
    {
        title: "Classification",
        desc: "Categorizing data into classes using probabilities and decision boundaries.",
        color: "text-rose-700 bg-rose-50 border-rose-100",
        icon: <Layers size={20} />,
        link: "/algo/logistic-regression"
    },
    {
        title: "Tree-Based Models",
        desc: "Building interpretable decision trees and powerful ensemble forests.",
        color: "text-emerald-700 bg-emerald-50 border-emerald-100",
        icon: <GitBranch size={20} />,
        link: "/algo/decision-trees"
    },
    {
        title: "Clustering & Dimensionality",
        desc: "Finding hidden structures and reducing complexity in unstructured data.",
        color: "text-purple-700 bg-purple-50 border-purple-100",
        icon: <Network size={20} />,
        link: "/algo/kmeans"
    }
];

const HomePage = () => {
    return (
        <div className="flex-grow flex flex-col items-center overflow-y-auto overflow-x-hidden w-full h-full bg-stone-50 selection:bg-rose-100 selection:text-rose-900">

            {/* Minimal Hero Section */}
            <section className="w-full max-w-4xl mx-auto px-6 pt-24 pb-16 md:pt-36 md:pb-24 text-center flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full"
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-slate-900 leading-tight tracking-tight mb-6">
                        The Interactive <br className="hidden sm:block" />
                        <span className="italic text-slate-500 font-normal">Machine Learning</span> Book
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Stop memorizing formulas. Start building your intuition by exploring 19 fundamental algorithms through fully interactive visual sandboxes.
                    </p>

                    <Link
                        to="/algo/linear-regression"
                        className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-sm"
                    >
                        Start Reading
                        <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </section>

            {/* Clean Grid Section */}
            <section className="w-full max-w-5xl mx-auto px-6 pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
                >
                    {categories.map((cat, idx) => (
                        <Link
                            key={cat.title}
                            to={cat.link}
                            className="group flex flex-col p-8 bg-white rounded-2xl border border-stone-200 hover:border-slate-300 transition-all duration-300 hover:shadow-sm"
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${cat.color}`}>
                                {cat.icon}
                            </div>
                            <h3 className="text-2xl font-bold font-serif text-slate-900 mb-2">{cat.title}</h3>
                            <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-8 flex-grow">{cat.desc}</p>

                            <div className="flex items-center text-slate-900 text-sm font-semibold opacity-60 group-hover:opacity-100 transition-opacity">
                                View Chapter <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    ))}
                </motion.div>
            </section>

            {/* Simple Footer Text */}
            <footer className="w-full py-8 text-center text-slate-400 text-sm mt-auto">
                <p>Designed for visual learners.</p>
            </footer>
        </div>
    );
};

export default HomePage;
