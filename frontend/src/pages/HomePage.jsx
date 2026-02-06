import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Star, Calendar, Clock } from "lucide-react";
import Navbar from "../components/Navbar";

const HomePage = () => {
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/movies");
                setMovies(res.data.movies);
                setIsLoading(false);
            } catch (error) {
                console.error("Error fetching movies:", error);
                setIsLoading(false);
            }
        };
        fetchMovies();
    }, []);

    return (
        <div className='min-h-screen relative overflow-hidden'>
            {/* Navbar is rendered in App.jsx usually, but adding checking context */}

            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className='text-center mb-16'
                >
                    <h1 className='text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 mb-4'>
                        Now Showing
                    </h1>
                    <p className='text-gray-400 text-xl'>Book your tickets for the latest blockbusters</p>
                </motion.div>

                {isLoading ? (
                    <div className='flex justify-center items-center h-64'>
                        <div className='animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-500'></div>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
                        {movies.map((movie, index) => (
                            <motion.div
                                key={movie._id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                                className='bg-gray-800 bg-opacity-50 rounded-xl overflow-hidden glassmorphism shadow-lg border border-gray-700 flex flex-col h-full'
                            >
                                <div className='h-64 overflow-hidden relative group'>
                                    <img
                                        src={movie.posterUrl}
                                        alt={movie.title}
                                        className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-110'
                                        onError={(e) => { e.target.src = "https://via.placeholder.com/300x450?text=No+Image" }}
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <Link to={`/movie/${movie._id}`} className="bg-green-500 text-white px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                                <div className='p-5 flex-grow flex flex-col'>
                                    <h3 className='text-xl font-bold text-white mb-2 truncate'>{movie.title}</h3>
                                    <div className='flex items-center text-sm text-gray-400 mb-2'>
                                        <Star className='w-4 h-4 text-yellow-400 mr-1' />
                                        <span>{movie.rating}/10</span>
                                        <span className="mx-2">•</span>
                                        <Clock className="w-4 h-4 mr-1" />
                                        <span>{movie.duration}m</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {movie.genre.map((g) => (
                                            <span key={g} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-md">{g}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
export default HomePage;
