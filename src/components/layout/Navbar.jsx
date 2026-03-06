import { Link } from 'react-router-dom';
import { Search, BookOpen, Github } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-stone-200 bg-stone-50/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-rose-800 text-stone-50 rounded-lg group-hover:bg-rose-700 transition-colors">
                        <BookOpen size={20} />
                    </div>
                    <span className="font-serif text-xl font-bold text-slate-900 tracking-tight">
                        ML Visual Explorer
                    </span>
                </Link>

                {/* Search Bar - Aesthetic Trigger */}
                <div
                    className="hidden md:flex items-center relative w-64 lg:w-96 cursor-text group"
                    onClick={() => window.dispatchEvent(new Event('open-search'))}
                >
                    <Search className="absolute left-3 text-slate-400 group-hover:text-rose-600 transition-colors" size={18} />
                    <div className="w-full bg-white border border-stone-200 rounded-full py-2 pl-10 pr-12 text-sm text-slate-400 group-hover:border-rose-200 group-hover:ring-2 group-hover:ring-rose-800/10 transition-all font-sans flex items-center justify-between">
                        <span>Search algorithms...</span>
                        <div className="flex items-center gap-1 text-xs font-semibold text-slate-400 bg-stone-100 px-1.5 py-0.5 rounded border border-stone-200">
                            <span className="text-[10px]">⌘</span>K
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <a
                        href="https://github.com/Vedant159357"
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-500 hover:text-slate-900 transition-colors"
                    >
                        <Github size={20} />
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
