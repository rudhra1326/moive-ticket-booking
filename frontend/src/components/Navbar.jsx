import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { LogOut, User, Menu } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuthStore();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
    };

    return (
        <nav className='bg-gray-900 bg-opacity-80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex items-center justify-between h-16'>
                    <Link to='/' className='text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text'>
                        MovieBook
                    </Link>

                    <div className='hidden md:block'>
                        <div className='ml-10 flex items-baseline space-x-4'>
                            <Link to='/' className='text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium'>
                                Home
                            </Link>
                            {isAuthenticated ? (
                                <>
                                    {user.role === 'admin' && (
                                        <Link to='/admin' className='text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium'>
                                            Admin Dashboard
                                        </Link>
                                    )}
                                    <span className='text-gray-300 px-3 py-2 rounded-md text-sm font-medium'>
                                        Hi, {user.name}
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className='bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium flex items-center'
                                    >
                                        <LogOut className='w-4 h-4 mr-2' />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to='/login' className='text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium'>
                                        Login
                                    </Link>
                                    <Link
                                        to='/signup'
                                        className='bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-md text-sm font-medium'
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className='-mr-2 flex md:hidden'>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className='bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white'
                        >
                            <Menu className='w-6 h-6' />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className='md:hidden bg-gray-900 border-b border-gray-800'
                    >
                        <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3'>
                            <Link to='/' className='text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium'>
                                Home
                            </Link>
                            {isAuthenticated ? (
                                <>
                                    {user.role === 'admin' && (
                                        <Link to='/admin' className='text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium'>
                                            Admin
                                        </Link>
                                    )}
                                    <button
                                        onClick={handleLogout}
                                        className='text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium'
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to='/login' className='text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium'>
                                        Login
                                    </Link>
                                    <Link to='/signup' className='text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium'>
                                        Sign Up
                                    </Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
export default Navbar;
