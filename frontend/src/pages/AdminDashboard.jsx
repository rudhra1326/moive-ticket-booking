import { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash, Edit } from "lucide-react";
import toast from "react-hot-toast";

const AdminDashboard = () => {
    const [movies, setMovies] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        duration: "",
        genre: "",
        posterUrl: "",
        releaseDate: "",
        rating: ""
    });

    useEffect(() => {
        fetchMovies();
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/bookings/all", { withCredentials: true });
            setBookings(res.data.bookings);
        } catch (error) {
            console.error("Error fetching bookings:", error);
        }
    };

    const fetchMovies = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/movies", { withCredentials: true });
            setMovies(res.data.movies);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Are you sure?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/movies/${id}`);
            toast.success("Movie deleted");
            fetchMovies();
        } catch (error) {
            toast.error("Error deleting movie");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                genre: formData.genre.split(',').map(g => g.trim()),
                duration: Number(formData.duration),
                rating: Number(formData.rating)
            };

            await axios.post("http://localhost:5000/api/movies", payload);
            toast.success("Movie created successfully!");
            setIsFormOpen(false);
            fetchMovies();
            setFormData({ title: "", description: "", duration: "", genre: "", posterUrl: "", releaseDate: "", rating: "" });
        } catch (error) {
            toast.error("Error creating movie");
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                <button
                    onClick={() => setIsFormOpen(true)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                    <Plus size={20} /> Add New Movie
                </button>
            </div>

            {isFormOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 overflow-y-auto">
                    <div className="bg-gray-800 p-8 rounded-xl w-full max-w-2xl border border-gray-700 m-4">
                        <h2 className="text-2xl font-bold text-white mb-6">Add New Movie</h2>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                className="bg-gray-700 text-white p-3 rounded"
                                placeholder="Title"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                            <input
                                className="bg-gray-700 text-white p-3 rounded"
                                placeholder="Poster URL"
                                value={formData.posterUrl}
                                onChange={e => setFormData({ ...formData, posterUrl: e.target.value })}
                                required
                            />
                            <input
                                className="bg-gray-700 text-white p-3 rounded"
                                placeholder="Duration (min)"
                                type="number"
                                value={formData.duration}
                                onChange={e => setFormData({ ...formData, duration: e.target.value })}
                                required
                            />
                            <input
                                className="bg-gray-700 text-white p-3 rounded"
                                placeholder="Rating (0-10)"
                                type="number"
                                step="0.1"
                                value={formData.rating}
                                onChange={e => setFormData({ ...formData, rating: e.target.value })}
                                required
                            />
                            <input
                                className="bg-gray-700 text-white p-3 rounded md:col-span-2"
                                placeholder="Genres (comma separated)"
                                value={formData.genre}
                                onChange={e => setFormData({ ...formData, genre: e.target.value })}
                                required
                            />
                            <input
                                className="bg-gray-700 text-white p-3 rounded md:col-span-2"
                                placeholder="Release Date"
                                type="date"
                                value={formData.releaseDate}
                                onChange={e => setFormData({ ...formData, releaseDate: e.target.value })}
                                required
                            />
                            <textarea
                                className="bg-gray-700 text-white p-3 rounded md:col-span-2 h-32"
                                placeholder="Description"
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                required
                            />
                            <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsFormOpen(false)}
                                    className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
                                >
                                    Save Movie
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {movies.map(movie => (
                    <div key={movie._id} className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex gap-4">
                        <img src={movie.posterUrl} alt={movie.title} className="w-20 h-28 object-cover rounded" />
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-white mb-1">{movie.title}</h3>
                            <p className="text-gray-400 text-sm mb-2">{movie.duration} min • {movie.rating}/10</p>
                            <div className="flex gap-2 mt-4">
                                <button onClick={() => handleDelete(movie._id)} className="bg-red-500 bg-opacity-20 text-red-400 p-2 rounded hover:bg-opacity-30">
                                    <Trash size={16} />
                                </button>
                                <button className="bg-blue-500 bg-opacity-20 text-blue-400 p-2 rounded hover:bg-opacity-30">
                                    <Edit size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-white mb-6">Recent Bookings</h2>
                {bookings.length === 0 ? (
                    <p className="text-gray-400">No bookings yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-gray-800 rounded-lg overflow-hidden">
                            <thead className="bg-gray-700">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Movie</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Seats</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Total</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {bookings.map((booking) => (
                                    <tr key={booking._id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {booking.user?.name} <br />
                                            <span className="text-xs text-gray-500">{booking.user?.email}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {booking.showtime?.movie?.title}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {booking.seats.length} seats
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-green-400 font-semibold">
                                            ${booking.totalAmount}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {new Date(booking.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
