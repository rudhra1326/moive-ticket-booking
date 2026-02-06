import { useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import SeatSelection from "../components/SeatSelection";
import toast from "react-hot-toast";
import axios from "axios";
import { CreditCard, Calendar, Lock } from "lucide-react";
import Input from "../components/Input";
import { motion } from "framer-motion";

const BookingPage = () => {
    const { showtimeId } = useParams();
    const [searchParams] = useSearchParams();
    const movieId = searchParams.get('movieId');
    const navigate = useNavigate();

    const [step, setStep] = useState(1); // 1: Seats, 2: Payment
    const [selectedSeats, setSelectedSeats] = useState([]);

    // Payment details
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [nameOnCard, setNameOnCard] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);

    // Mock details
    const movieTitle = "Booking Details";
    const pricePerTicket = 15;

    const handleSeatConfirm = (seats) => {
        setSelectedSeats(seats);
        setStep(2);
    }

    const handlePayment = async (e) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            // Mock API call simulation
            await new Promise(resolve => setTimeout(resolve, 2000));
            // In real app: create booking in DB here

            toast.success(`Booking Confirmed! ${selectedSeats.length} tickets for $${selectedSeats.length * pricePerTicket}`, {
                duration: 5000,
                position: 'top-center',
                icon: '🎟️'
            });
            navigate('/');
        } catch (error) {
            toast.error("Payment failed");
        } finally {
            setIsProcessing(false);
        }
    }

    return (
        <div className="min-h-screen pt-24 px-4 pb-12 flex justify-center">
            <div className="max-w-4xl w-full">

                {step === 1 && (
                    <>
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text mb-2">
                                Select Seats
                            </h2>
                            <p className="text-gray-400">Screen 1 • Standard</p>
                        </div>
                        <SeatSelection onBooking={handleSeatConfirm} />
                    </>
                )}

                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="max-w-md mx-auto bg-gray-800 p-8 rounded-2xl border border-gray-700 shadow-2xl"
                    >
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <CreditCard className="text-green-500" /> Payment Details
                        </h2>

                        <div className="mb-6 bg-gray-700 p-4 rounded-lg">
                            <h3 className="text-gray-300 text-sm mb-2">Order Summary</h3>
                            <div className="flex justify-between text-white font-medium mb-1">
                                <span>{selectedSeats.length} x Tickets</span>
                                <span>${selectedSeats.length * pricePerTicket}</span>
                            </div>
                            <div className="flex justify-between text-gray-400 text-sm mb-2">
                                <span>Seats</span>
                                <span>{selectedSeats.join(", ")}</span>
                            </div>
                            <div className="border-t border-gray-600 my-2 pt-2 flex justify-between text-green-400 font-bold text-lg">
                                <span>Total</span>
                                <span>${selectedSeats.length * pricePerTicket}</span>
                            </div>
                        </div>

                        <form onSubmit={handlePayment}>
                            <label className="block text-sm text-gray-400 mb-1">Cardholder Name</label>
                            <Input
                                icon={Lock}
                                placeholder="John Doe"
                                value={nameOnCard}
                                onChange={(e) => setNameOnCard(e.target.value)}
                                required
                            />

                            <label className="block text-sm text-gray-400 mb-1">Card Number</label>
                            <Input
                                icon={CreditCard}
                                placeholder="0000 0000 0000 0000"
                                maxLength="19"
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                                required
                            />

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm text-gray-400 mb-1">Expiry</label>
                                    <Input
                                        icon={Calendar}
                                        placeholder="MM/YY"
                                        maxLength="5"
                                        value={expiry}
                                        onChange={(e) => setExpiry(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm text-gray-400 mb-1">CVV</label>
                                    <Input
                                        icon={Lock}
                                        placeholder="123"
                                        type="password"
                                        maxLength="3"
                                        value={cvv}
                                        onChange={(e) => setCvv(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isProcessing}
                                className="w-full mt-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all flex justify-center items-center gap-2"
                            >
                                {isProcessing ? (
                                    <>Processing...</>
                                ) : (
                                    <>Pay ${selectedSeats.length * pricePerTicket}</>
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="w-full mt-3 text-gray-400 hover:text-white text-sm"
                            >
                                Back to Seat Selection
                            </button>
                        </form>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default BookingPage;
