import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Undo2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const AdminPanel = () => {
    const { isAdmin } = useAuth();
    const { undo, canUndo } = useData();

    if (!isAdmin) return null;

    return (
        <AnimatePresence>
            {canUndo && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="fixed bottom-6 left-6 z-50 flex items-center shadow-2xl"
                >
                    <button
                        onClick={undo}
                        className="flex items-center space-x-2 bg-slate-900 text-white px-5 py-3 rounded-full hover:bg-slate-800 transition-colors shadow-lg border border-slate-700 font-medium"
                    >
                        <Undo2 className="w-5 h-5 text-amber-400" />
                        <span>Geri Al</span>
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AdminPanel;
