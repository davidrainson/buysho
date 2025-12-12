import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "../App";
import { toast } from "react-hot-toast";
import { Audio } from "react-loader-spinner";

const Customers = ({ token }) => {
  const [users, setUsers] = useState([]);

  const fetchList = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/auth/get-all-users");

      if (res.data.success) {
        setUsers(res.data.users);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message);
    }
  };
  // console.log(users);

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div>
      {
        users.length > 0 ?
          <div>
            <p className="font-medium">Total Users : <span className="text-green-400 font-medium">{users.length}</span></p>
            <p className="my-4 text-center">All Customers List</p>
            <div className="overflow-x-auto">
              {/* -------List table title */}

              <div className="hidden md:grid grid-cols-[1fr_1fr_1fr_1fr] items-center py-1 px-2 border border-gray-100 bg-gray-100 text-sm ">
                <b>Profile</b>
                <b>Name</b>
                <b>Mobile</b>
                <b>Email</b>
              </div>

              {/* --------Product List--------- */}

              {users && users.length > 0 ? (
                users.map((user, index) => (
                  <div
                    className="grid grid-cols-[1fr_1fr_1fr] md:grid-cols-[1fr_1fr_1fr_1fr] items-center  gap-2 py-1 px-2 border border-gray-100 text-xs lg:text-sm my-2 text-left "
                    key={index}
                  >
                    <img className="w-12 rounded-full h-12 object-cover" src={user.profile} />
                    <p>{user.name}</p>
                    <p className="text-left">{user.mobileNumber}</p>
                    <p>{user.email}</p>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center min-h-screen">
                  <p>No User Availabe</p>
                </div>
              )}
            </div>
          </div> : <div className="flex items-center justify-center">
            <Audio color="pink" ariaLabel="Loading" />
          </div>
      }
    </div>
  );
};
export default Customers;
