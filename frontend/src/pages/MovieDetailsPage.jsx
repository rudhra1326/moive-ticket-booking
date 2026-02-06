import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Calendar, Clock, Star, MapPin } from "lucide-react";
import { useAuthStore } from "../store/authStore";

const MovieDetailsPage = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const { isAuthenticated } = useAuthStore();

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/movies/${id}`);
                setMovie(res.data.movie);
                setIsLoading(false);
            } catch (error) {
                console.error("Error fetching movie details:", error);
                setIsLoading(false);
            }
        };
        fetchMovie();
    }, [id]);

    if (isLoading) return <div className="text-center text-white mt-20">Loading...</div>;
    if (!movie) return <div className="text-center text-white mt-20">Movie not found</div>;

    // Mock showtimes for demo purposes since we haven't built the full scheduler UI
    const mockShowtimes = [
        { id: "1", time: "10:00 AM", theater: "Cinema Hall A", price: 12 },
        { id: "2", time: "01:30 PM", theater: "Cinema Hall B", price: 15 },
        { id: "3", time: "05:00 PM", theater: "Cinema Hall A", price: 18 },
        { id: "4", time: "09:00 PM", theater: "IMAX Hall", price: 25 },
    ];

    return (
        <div className="max-w-6xl mx-auto px-4 py-12 text-white">
            <div className="flex flex-col md:flex-row gap-8">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="md:w-1/3"
                >
                    <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="w-full rounded-xl shadow-2xl"
                        onError={(e) => { e.target.src = "https://via.placeholder.com/300x450?text=No+Image" }}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="md:w-2/3"
                >
                    <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
                        {movie.title}
                    </h1>

                    <div className="flex items-center gap-6 mb-6 text-gray-300">
                        <div className="flex items-center"><Star className="w-5 h-5 text-yellow-400 mr-2" /> {movie.rating}/10</div>
                        <div className="flex items-center"><Clock className="w-5 h-5 text-gray-400 mr-2" /> {movie.duration} min</div>
                        <div className="flex items-center"><Calendar className="w-5 h-5 text-gray-400 mr-2" /> {new Date(movie.releaseDate).getFullYear()}</div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                        {movie.genre.map(g => (
                            <span key={g} className="px-3 py-1 bg-gray-700 text-sm rounded-full bg-opacity-60 border border-gray-600">
                                {g}
                            </span>
                        ))}
                    </div>

                    <p className="text-gray-300 text-lg leading-relaxed mb-8">
                        {movie.description}
                    </p>

                    <h3 className="text-2xl font-bold mb-4 text-green-400">Showtimes</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {mockShowtimes.map((show) => (
                            <div key={show.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-green-500 transition-colors cursor-pointer group">
                                <Link to={isAuthenticated ? `/book/${show.id}?movieId=${movie._id}` : '/login'} className="block">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-bold text-lg">{show.time}</span>
                                        <span className="text-green-400 font-semibold">${show.price}</span>
                                    </div>
                                    <div className="flex items-center text-sm text-gray-400">
                                        <MapPin className="w-3 h-3 mr-1" />
                                        {show.theater}
                                    </div>
                                    <div className="mt-3 text-center bg-green-600 text-white py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                        Book Ticket
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default MovieDetailsPage;
