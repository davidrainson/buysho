import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderSuccess() {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("order_id");
    console.log(orderId);
    const navigate = useNavigate();
    const [showConfetti, setShowConfetti] = useState(true);
    const [orderData, setOrderData] = useState("");
    useEffect(() => {
        setOrderData(orderId);
    }, [])
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => setShowConfetti(false), 8000);
        setTimeout(() => navigate("/orders"), 8000);
    }, []);
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-white">
            {/* Confetti */}
            {showConfetti && (
                <Confetti width={window.innerWidth} height={window.innerHeight} />
            )}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 12,
                    delay: 0.2
                }}
                className="relative z-10"
            >
                <svg
                    width="170"
                    height="170"
                    viewBox="0 0 100 100"
                >
                    {/* Circle */}
                    <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="#22c55e"
                        strokeWidth="7"
                        fill="white"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8 }}
                    />

                    {/* Tick */}
                    <motion.path
                        d="M30 52 L45 67 L75 35"
                        stroke="#22c55e"
                        strokeWidth="7"
                        fill="transparent"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    />
                </svg>
            </motion.div>

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-3xl font-semibold mt-6 text-green-700 text-center"
            >
                Order Created Successfully!
            </motion.h1>

            {/* Subtitle */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-2 text-gray-500"
            >
                Redirecting to Orders…
            </motion.p>

            <h1 className="mt-2 text-gray-500">#{orderData}</h1>
        </div>
    );
}
