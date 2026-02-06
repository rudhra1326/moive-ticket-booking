import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SeatSelection = ({ onBooking }) => {
    const rows = 8;
    const seatsPerRow = 8;
    const [selectedSeats, setSelectedSeats] = useState([]);

    // Mock booked seats
    const bookedSeats = ["B-3", "B-4", "D-5", "E-1", "E-2"];

    const toggleSeat = (seatId) => {
        if (bookedSeats.includes(seatId)) return;

        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(id => id !== seatId));
        } else {
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const handleBook = () => {
        onBooking(selectedSeats);
    }

    return (
        <div className="flex flex-col items-center">
            <div className="w-full max-w-md bg-gray-700 h-2 mb-10 rounded-lg shadow-[0_10px_30px_rgba(255,255,255,0.2)] relative">
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-gray-400 text-sm">SCREEN</div>
            </div>

            <div className="grid gap-4 mb-8">
                {Array.from({ length: rows }).map((_, rowIndex) => {
                    const rowLabel = String.fromCharCode(65 + rowIndex);
                    return (
                        <div key={rowIndex} className="flex gap-2 justify-center">
                            <span className="w-6 text-gray-500 flex items-center">{rowLabel}</span>
                            {Array.from({ length: seatsPerRow }).map((_, seatIndex) => {
                                const seatNumber = seatIndex + 1;
                                const seatId = `${rowLabel}-${seatNumber}`;
                                const isBooked = bookedSeats.includes(seatId);
                                const isSelected = selectedSeats.includes(seatId);

                                return (
                                    <motion.button
                                        key={seatId}
                                        whileHover={!isBooked ? { scale: 1.1 } : {}}
                                        whileTap={!isBooked ? { scale: 0.95 } : {}}
                                        onClick={() => toggleSeat(seatId)}
                                        disabled={isBooked}
                                        className={`
                      w-8 h-8 rounded-t-lg transition-colors
                      ${isBooked
                                                ? 'bg-gray-600 cursor-not-allowed'
                                                : isSelected
                                                    ? 'bg-green-500 shadow-[0_0_10px_#22c55e]'
                                                    : 'bg-indigo-900 border border-indigo-700 hover:bg-indigo-800'
                                            }
                    `}
                                        title={`Row ${rowLabel} Seat ${seatNumber}`}
                                    />
                                );
                            })}
                        </div>
                    );
                })}
            </div>

            <div className="flex gap-6 mb-8 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-indigo-900 border border-indigo-700 rounded-t-lg"></div>
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-500 rounded-t-lg shadow-[0_0_10px_#22c55e]"></div>
                    <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-gray-600 rounded-t-lg"></div>
                    <span>Booked</span>
                </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl w-full max-w-md border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-4">Booking Summary</h3>
                <div className="flex justify-between mb-2 text-gray-300">
                    <span>Seats:</span>
                    <span className="text-white font-medium">
                        {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                    </span>
                </div>
                <div className="flex justify-between mb-6 text-gray-300">
                    <span>Total Price:</span>
                    <span className="text-green-400 font-bold text-xl">${selectedSeats.length * 15}</span>
                </div>
                <button
                    onClick={handleBook}
                    disabled={selectedSeats.length === 0}
                    className={`w-full py-3 rounded-lg font-bold text-white transition-all
                ${selectedSeats.length === 0
                            ? 'bg-gray-600 cursor-not-allowed'
                            : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg'
                        }
            `}
                >
                    Confirm Booking
                </button>
            </div>
        </div>
    );
};

export default SeatSelection;
