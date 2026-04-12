import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = () => {
        if (!query.trim()) return;
        navigate(`/search?q=${query}`);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <header className="flex items-center justify-between px-10 py-5 
        bg-white/40 backdrop-blur-lg border border-pink-200 
        rounded-2xl w-[95%] mx-auto mt-4 shadow-md sticky top-2 z-50">

            <img
                src="Logo.png"
                alt="Logo"
                className="h-20 w-auto object-contain cursor-pointer"
            />

            <div className="relative flex items-center w-full max-w-2xl mx-10">
                <button
                    onClick={handleSearch}
                    className="absolute left-3 text-pink-400 hover:text-pink-600 transition hover:scale-110 active:scale-95"
                >
                    <Search size={20} strokeWidth={3} />
                </button>

                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search something..."
                    className="w-full pl-12 pr-4 py-3 bg-white/90 border-2 border-pink-200 rounded-full 
                    focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent
                    placeholder-pink-300 text-pink-500 shadow-sm transition-all"
                />
            </div>

        </header>
    );
};

export default Header;