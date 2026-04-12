import React from 'react';

const NavBar = () => {
    const menuItems = ['Home', 'Category', 'Ranking', 'Waifu', 'Tournament'];

    return (
        <nav className="w-full p-4">
            <div className="max-w-6xl mx-auto bg-[#2d2d3a]/80 backdrop-blur-md border border-pink-300/20 rounded-2xl px-6 py-3 flex items-center justify-between shadow-xl">

                <div className="text-xl font-bold text-pink-400 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)] cursor-pointer">
                    Daisuki <span className="text-white text-sm font-light">Waifu Ranking</span>
                </div>

                <div className="flex items-center gap-1">
                    {menuItems.map((item) => (
                        <button
                            key={item}
                            className="px-4 py-2 text-pink-100 hover:text-white hover:bg-pink-500/20 rounded-xl transition-all duration-300 font-medium text-sm active:scale-90"
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <button className="bg-[#ff3399] hover:bg-[#ff4da6] text-white px-6 py-2 rounded-full text-sm font-bold shadow-[0_4px_15px_rgba(255,51,153,0.4)] transition-transform hover:-translate-y-0.5 active:scale-95">
                    Play Now
                </button>
            </div>
        </nav>
    );
};

export default NavBar;