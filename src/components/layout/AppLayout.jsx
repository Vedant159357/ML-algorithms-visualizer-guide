import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';
import GlobalSearch from '../common/GlobalSearch';
import PageTransition from '../common/PageTransition';

const AppLayout = () => {
    return (
        <div className="flex flex-col h-screen overflow-hidden bg-stone-50 text-slate-900 font-sans selection:bg-rose-800/20">
            <Navbar />
            <main className="flex-grow flex flex-col overflow-hidden relative">
                <PageTransition>
                    <Outlet />
                </PageTransition>
            </main>
            <GlobalSearch />
        </div>
    );
};

export default AppLayout;
