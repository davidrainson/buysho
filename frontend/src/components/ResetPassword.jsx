import axios from 'axios';
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { backendUrl } from '../App';
import toast from 'react-hot-toast';

const ResetPassword = () => {

    console.log(backendUrl);
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = React.useState("");
    const [confirmPassword, setConfirmPassword] = React.useState("");

    const handleResetPassword = (e) => {
        e.preventDefault();
        console.log(password, confirmPassword);

        // Add your reset password logic here
        if (!password || !confirmPassword) {
            toast.error("Please fill all the fields");
            return;
        }
        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            const res = axios.post(backendUrl + `/api/auth/reset-password/${token}`, {
                password,
            })
            toast.success("Password reset successful");
            localStorage.setItem("fp_attempts", 3);
            setPassword("");
            setConfirmPassword("");
            navigate("/login");

        } catch (error) {
            console.log("Error to Reset Password", error.message);
            toast.error("Failed to reset password");
        }
    }
    return (
        <div className='w-full h-[500px] flex items-center justify-center'>
            <div className='bg-white shadow rounded-lg p-5 max-w-md w-full'>
                <h2 className='text-2xl font-semibold mb-4 text-center'>Reset Password</h2>
                <form >
                    <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-800 mb-4"
                        placeholder="New Password"
                        required
                        value={password}
                        onChange={(e) => { setPassword(e.target.value) }}
                    />
                    <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-800 mb-4"
                        placeholder="Confirm New Password"
                        required
                        value={confirmPassword}
                        onChange={(e) => { setConfirmPassword(e.target.value) }}
                    />
                    <button onClick={handleResetPassword} className="bg-black text-white px-8 py-2 font-light text-sm cursor-pointer text-center  w-full rounded-lg">
                        Reset Password
                    </button>
                </form>
            </div>
        </div>
    )
}

export default ResetPassword