import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

const SignUpPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-[url('https://images.alphacoders.com/132/1322308.png')]">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-[500px] backdrop-blur-xl bg-gray-900/80 flex flex-col px-8 py-10 rounded-[40px] shadow-2xl border border-white/10 my-10"
            >
                <div className="text-center mb-10">
                    <h1 className="text-pink-400 text-5xl font-bold font-serif tracking-tight drop-shadow-md">
                        Hajimemashou! ✨
                    </h1>
                </div>

                <div className="space-y-4">
                    <div>
                        <p className="text-white mb-2 ml-1">Username:</p>
                        <input
                            type="text"
                            placeholder="Username"
                            className="placeholder-white/50 w-full p-4 rounded-2xl bg-gray-800/50 text-white border border-transparent focus:border-pink-500 outline-none transition-all"
                        />
                    </div>

                    <div>
                        <p className="text-white mb-2 ml-1">Email:</p>
                        <input
                            type="email"
                            placeholder="Email"
                            className="placeholder-white/50 w-full p-4 rounded-2xl bg-gray-800/50 text-white border border-transparent focus:border-pink-500 outline-none transition-all"
                        />
                    </div>

                    <div className="relative">
                        <p className="text-white mb-2 ml-1">Password:</p>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="placeholder-white/50 w-full p-4 rounded-2xl bg-gray-800/50 text-white border border-transparent focus:border-pink-500 outline-none transition-all"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-[46px] text-white/50 hover:text-pink-400 transition-colors"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    <div className="relative">
                        <p className="text-white mb-2 ml-1">Confirm Password:</p>
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm Password"
                            className="placeholder-white/50 w-full p-4 rounded-2xl bg-gray-800/50 text-white border border-transparent focus:border-pink-500 outline-none transition-all"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-4 top-[46px] text-white/50 hover:text-pink-400 transition-colors"
                        >
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full h-14 bg-pink-500 text-white font-bold mt-10 mb-4 rounded-3xl shadow-lg hover:bg-pink-600 active:bg-pink-700 transition-all"
                >
                    Sign up!!!
                </motion.button>

                <p className="text-white text-center text-sm mt-4">
                    Already have an account!!!
                    <Link to="/signin" className="text-pink-600 font-bold ml-1 hover:text-pink-400">
                        Sign in here!!!
                    </Link>
                </p>
            </motion.div>
        </div>
    )
}

export default SignUpPage;