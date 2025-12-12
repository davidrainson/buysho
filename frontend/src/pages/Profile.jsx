import { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { backendUrl } from '../App';
import { Pencil } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Audio } from 'react-loader-spinner';

const Profile = () => {
  const { token } = useContext(ShopContext);

  const [user, setUser] = useState([])
  const [edit, setEdit] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");

  const [image1, setImage1] = useState(false);
  const [prevImage1, setPrevImage1] = useState("");


  const fetchUser = async () => {
    setLoading(true)
    const res = await axios.get(backendUrl + "/api/auth/get-profile", { headers: { token: token } });
    setUser(res.data.user)
    setPrevImage1(res.data.user?.profile);
    setName(res.data.user.name);
    setEmail(res.data.user.email);
    setNumber(res.data.user.mobileNumber);
    setLoading(false)
  }
  useEffect(() => {
    if (token) {
      fetchUser();
    }
  }, [token]);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("number", number);
      if (!image1) {
        return toast.error("Please Select Image");
      }
      image1 && formData.append("image1", image1);

      setLoading(true)
      const res = await axios.post(
        `${backendUrl}/api/auth/update-profile`,
        formData,
        {
          headers: { token, "Content-Type": "multipart/form-data" },
        }
      );

      setLoading(false);
      if (res.data.success) {
        toast.success(res.data.message);
        setEdit(false);
      }
      else {
        toast.error(res.data.message);
      }

    } catch (error) {
      console.log(error.response);
      toast.error(error?.response?.data?.message || "Something went wrong. please try again")
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, [edit])

  if (loading) {
    return <div className='z-1000 w-full h-screen fixed flex items-center justify-center top-0 right-0 bg-black/50'>
      <Audio color="pink" ariaLabel="Loading" />
    </div>
  }

  return (
    <motion.div initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1, }} transition={{ duration: 0.5 }}>
      <div className='w-full h-screen flex items-center justify-center'>
        <div className='max-w-3xl w-full min-h-1/2 shadow bg-white rounded  border border-dashed p-5'>
          <div className='flex items-center justify-center '>
            <div className="rounded-full sm:w-[200px] w-[150px] h-[150px] sm:h-[200px] p-1 border  border-dashed ">
              {!edit ? <img src={user?.profile} alt="User Profile" className="rounded-full object-cover w-full h-full " />
                : <label htmlFor="image1">
                  <img
                    className="rounded-full object-cover w-full h-full cursor-pointer"
                    src={
                      image1
                        ? URL.createObjectURL(image1)
                        : prevImage1
                          ? prevImage1
                          : prevImage1
                    }
                  />
                  <input
                    onChange={(e) => setImage1(e.target.files[0])}
                    type="file"
                    id="image1"
                    hidden
                  />
                </label>}
            </div>
          </div>
          <div className='my-4 flex flex-col justify-center p-2  '>
            <label htmlFor="name" className=' text-sm sm:text-lg '>Full Name</label>
            {
              edit ?
                <input type="text" id='name' className={`border-gray-200 border p-2 outline-none`} value={name} onChange={(e) => setName(e.target.value)} />
                :
                <input type="text" id='name' className={`border-gray-200 border p-2 outline-none opacity-50`} value={name} disabled />
            }
          </div>
          <div className='my-4 flex flex-col justify-center p-2 '>
            <label htmlFor="email" className=' text-sm sm:text-lg '>Email</label>
            {
              edit ?
                <input type="email" id='email' className={`border-gray-200 border p-2 outline-none`} value={email} onChange={(e) => setEmail(e.target.value)} />
                :
                <input type="email" id='email' className={`border-gray-200 border p-2 outline-none opacity-50`} value={email} disabled />
            }
          </div>
          <div className='my-4 flex flex-col justify-center p-2'>
            <label htmlFor="mobile" className=' text-sm sm:text-lg'>Mobile</label>
            {
              edit ?
                <input type="number" id='mobile' className={`border-gray-200 border p-2 outline-none`} value={number} onChange={(e) => setNumber(e.target.value)} />
                :
                <input type="number" id='mobile' className={`border-gray-200 border p-2 outline-none opacity-50`} value={number} disabled />
            }
          </div>

          <div className='p-2'>
            {
              !edit ?
                <button onClick={() => setEdit((prev) => !prev)} className='bg-black rounded shadow px-2 py-3 text-white w-full flex items-center justify-center gap-2 cursor-pointer'> <Pencil className='w-5 h-5' /> EDIT</button>
                :
                <div className='flex justify-around items-center gap-5 '>
                  <button onClick={(e) => handleSubmit(e)} className={`px-2 py-3 text-white ${loading ? "bg-indigo-300 text-white/50" : "bg-indigo-600 text-white"} uppercase w-full shadow rounded cursor-pointer`}>{loading ? "Updating..." : "Update"}</button>
                  <button onClick={() => setEdit(false)} className={`px-2 py-3  ${loading ? "bg-black/50 text-white/50" : "bg-black text-white"} uppercase w-full shadow rounded cursor-pointer`}>{loading ? "Canceling..." : "Cancel"}</button>
                </div>
            }
          </div>

        </div>
      </div>
    </motion.div>
  )
}

export default Profile


