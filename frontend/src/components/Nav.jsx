import { LogOut, Package, SearchIcon, ShoppingBag, ShoppingCart, User } from "lucide-react";
import { useContext, useEffect } from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import Search from "./Search";
import axios from "axios";
import { backendUrl } from "../App";
import { useRef } from "react";

const Nav = () => {
  const [dropDown, setDropDown] = useState(false);
  const { token, setToken, setCartItems, getCartCount } = useContext(ShopContext);
  const [user, setUser] = useState([])
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const [logoutPopupVisible, setLogoutPopupVisible] = useState(false);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropDown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const cartCount = getCartCount();


  const logout = () => {
    setDropDown(false);
    navigate("/login");
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
  };

  useEffect(() => {
    const fetchUser = async () => {
      const res = await axios.get(backendUrl + "/api/auth/get-profile", { headers: { token: token } });
      setUser(res.data.user)
    }
    if (token) {
      fetchUser();
    }
  }, [token]);

  useEffect(() => {
    if (logoutPopupVisible) {
      document.body.style.overflow = "hidden";  // disable scroll
    } else {
      document.body.style.overflow = "auto";   // enable scroll
    }
  }, [logoutPopupVisible]);
  

  return (
    <>
      <div className="">
        <div className="w-full h-[76px] border-b border-gray-300  flex items-center justify-between gap-4 ">
          <div className="h-full flex items-center">
            <Link to="/">
              <h1 className="pacifico-regular text-xl sm:text-2xl lg:4xl text-pink-400">
                Buysho
              </h1>{" "}
            </Link>
          </div>
          <div>
            <Search />
          </div>
          <div className="flex items-center gap-2 sm:gap-5 lg:gap-10">
            <div
              className="flex flex-col  items-center cursor-pointer hover:text-pink-400 duration-200 transition-all "
              onClick={() =>
                token ? setDropDown((prev) => !prev) : navigate("/login")
              }
            >
              <User className="w-4 lg:w-5 h-4 lg:h-5" />
              <p className="text-sm  lg:text-md">Profile</p>
            </div>
            {dropDown && (
              <div
                ref={dropdownRef}
                className={`absolute shadow rounded bg-white w-max h-max px-5 py-2 gap-1 ${dropDown ? "flex" : "hidden"
                  } flex-col right-[11%] top-[7%]`}
              >
                <div onClick={()=>{navigate("/profile") ,setDropDown(false)}} className="flex items-center gap-4 cursor-pointer">
                  <div className="rounded-full sm:w-[50px] w-[35px] h-[35px] sm:h-[50px]">
                    <img src={user?.profile} alt="" className="rounded-full object-cover w-full h-full" />
                  </div>
                  <div>
                    <h1 className="font-medium text-md sm:text-lg">Hello User💕</h1>
                    <p className="text-xs sm:text-sm">{user?.name}✌️</p>
                  </div>
                </div>
                <hr className="my-2 border-gray-300" />

                <Link
                  onClick={() => setDropDown(false)}
                  to="/orders"
                  className="hover:text-pink-400 duration-200 transition-all flex items-center gap-4 text-sm sm:text-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  My Orders
                </Link>

                <hr className="my-2 border-gray-300" />

                <p
                  onClick={() => { setLogoutPopupVisible(true), setDropDown(false) }}
                  className="hover:text-pink-400 duration-200 transition-all flex items-center gap-4 text-sm sm:text-md mb-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </p>
              </div>
            )}
            {logoutPopupVisible && (
              <div className="fixed inset-0 bg-black/80  z-1000 flex items-center justify-center pointer-events-auto">

                {/* White Box */}
                <div className="bg-white max-w-md w-full p-6 rounded-lg shadow-lg text-center animate-fadeIn z-1001">
                  <h2 className="text-lg font-semibold mb-4">Are you sure?</h2>
                  <p className="text-sm text-gray-600 mb-6">Do you really want to logout?</p>

                  <div className="flex justify-between gap-4">

                    {/* Cancel Button */}
                    <button
                      onClick={() => setLogoutPopupVisible(false)}
                      className="w-1/2 py-2 bg-gray-200 rounded-md hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>

                    {/* Logout Button */}
                    <button
                      onClick={() => { logout(), setLogoutPopupVisible(false) }}
                      className="w-1/2 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            )}

            <Link to="cart">
              <div className="flex flex-col  items-center cursor-pointer hover:text-pink-400 duration-200 transition-all relative">
                <ShoppingCart className="w-4 lg:w-5 h-4 lg:h-5 " />
                <p className="text-sm lg:text-md">Cart</p>
                {
                  cartCount > 0 && (
                    <div className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                      {cartCount}
                    </div>
                  )
                }
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Nav;
