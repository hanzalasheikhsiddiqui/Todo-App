import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList } from 'lucide-react';

const TodoList = () => {
    const todos = useSelector((state) => state.todos.todos);

    if (todos.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 px-4 glass-card rounded-3xl border-dashed border-white/10"
            >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                    <ClipboardList className="w-8 h-8 text-slate-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-300 mb-2">No tasks yet</h3>
                <p className="text-slate-500 text-center max-w-xs">
                    Your to-do list is empty. Start by adding a new task above!
                </p>
            </motion.div>
        );
    }

    return (
        <ul className="space-y-4">
            <AnimatePresence mode="popLayout">
                {todos.map((todo) => (
                    <TodoItem key={todo.id} todo={todo} />
                ))}
            </AnimatePresence>
        </ul>
    );
};

export default TodoList;
