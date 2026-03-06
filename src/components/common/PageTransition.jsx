import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const PageTransition = ({ children }) => {
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(false);
    const [displayLocation, setDisplayLocation] = useState(location);

    useEffect(() => {
        if (location.pathname !== displayLocation.pathname) {
            // Start loading state
            setIsLoading(true);

            // Wait 250ms before swapping content and fading back in
            const timer = setTimeout(() => {
                setDisplayLocation(location);
                setIsLoading(false);
                // Scroll to top on route change after loader finishes
                window.scrollTo({ top: 0, behavior: 'auto' });
            }, 250); // 0.25s loader duration

            return () => clearTimeout(timer);
        }
    }, [location, displayLocation]);

    return (
        <div className="relative w-full h-full flex flex-col flex-1">
            {/* The actual content that fades out and in */}
            <motion.div
                key={displayLocation.pathname}
                initial={{ opacity: 0, scale: 0.99, filter: 'blur(4px)' }}
                animate={{
                    opacity: isLoading ? 0.3 : 1,
                    scale: isLoading ? 0.99 : 1,
                    filter: isLoading ? 'blur(4px)' : 'blur(0px)'
                }}
                transition={{
                    duration: 0.25,
                    ease: "easeInOut"
                }}
                className="flex-1 w-full h-full flex flex-col relative z-0 origin-top"
            >
                {/* Clone the children but pass the specific displayLocation to ensure the 
                    old component doesn't unmount immediately during the fade out */}
                {children}
            </motion.div>

            {/* The Loading Overlay */}
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-10 h-10 border-2 border-stone-200 border-t-rose-600 rounded-full shadow-lg bg-white/50 backdrop-blur-sm"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default PageTransition;
