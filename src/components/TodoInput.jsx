import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todos/todoSlice';
import { PlusCircle } from 'lucide-react';

const TodoInput = () => {
    const [text, setText] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            dispatch(addTodo(text));
            setText('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative group animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3 p-2 bg-slate-50 border border-slate-200 rounded-2xl focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10 transition-all duration-300 shadow-sm">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Capture your next big idea..."
                    className="flex-1 px-4 py-3 bg-transparent border-none text-slate-900 placeholder-slate-400 focus:outline-none text-lg font-medium"
                />
                <button
                    type="submit"
                    disabled={!text.trim()}
                    className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-95 group-hover:scale-[1.02]"
                >
                    <PlusCircle className="w-5 h-5" />
                    <span>Add Task</span>
                </button>
            </div>
        </form>
    );
};

export default TodoInput;
