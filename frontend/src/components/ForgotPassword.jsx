import axios from 'axios';
import React from 'react'
import toast from 'react-hot-toast';
import { backendUrl } from '../App';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
const ForgotPassword = () => {

  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post(backendUrl + "/api/auth/forgot-password", {
        email,
      })
      console.log(res);

      if (res.data.success) {
        toast.success(res.data.message);
        setEmail("");
        setSuccess(true);
        setLoading(false);

      }
      if (!res.data.success) {
        toast.error(res.data.message);
        setLoading(false);

      }

    } catch (error) {
      console.log("Error in reset email", error.message);
      toast.error("Failed to send reset instructions");
      setLoading(false);
    }

  }
  return (
    <div>

      {
        success ? (
          <div className='flex items-center justify-center w-full h-[500px]'>
            <motion.div className='mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg' initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, type: "spring" }}>
              <h3 className='font-semibold mb-2'>Instructions Sent!</h3>
              <p>Please check your email for the password reset instructions. If you don't see the email, please check your spam or junk folder.</p>
            </motion.div>
          </div>
        ) : (
          <div className='w-full h-[500px] flex items-center justify-center'>

            <motion.div className='bg-white shadow rounded-lg p-5 max-w-md w-full' initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }}>
              <h2 className='text-2xl font-semibold mb-4 text-center'>Forgot Password</h2>
              <p className='mb-2 text-gray-600 text-center'>Enter your email address below and we'll send you instructions to reset your password.</p>
              <p className='mb-2 text-blue-600 font-medium text-center'>Can you please enter your Register Email !!</p>
              <form >
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-800 mb-4"
                  placeholder="Email Address"
                  required
                  value={email}
                  onChange={(e) => { setEmail(e.target.value) }}
                />
                <button onClick={handleForgotPassword} className={`${loading ? "bg-gray-300 cursor-not-allowed text-gray-500" : "bg-black text-white"}  px-8 py-2 font-light text-sm cursor-pointer text-center  w-full rounded-lg`}>
                  {loading ? "Sending..." : "Send Reset Instructions"}
                </button>
              </form>
              <div className='flex items-center justify-center w-full'>
                <button className='flex items-center w-fit mt-4 bg-white text-black px-4 py-2 rounded-lg gap-2 cursor-pointer' onClick={() => { window.location.href = "/login" }}>
                  <ArrowLeft className='w-5 h-5' />
                  <p>Login</p>
                </button>
              </div>
            </motion.div>
          </div>
        )
      }
    </div>

  )
}

export default ForgotPassword;
