import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-hot-toast";
import { backendUrl } from "../App";
import { Link } from "react-router-dom";
const Login = () => {


  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobileRegex = /^[6-9]\d{9}$/;

  const [emailError, setEmailError] = useState("");
  const [numberError, setNumberError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [error, setError] = useState("")


  const [currentState, setCurrentState] = useState("Login");
  const { token, setToken, navigate, setCartItems, setDropDown, loading, setLoading } =
    useContext(ShopContext);

  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [profile, setProfile] = useState(false);
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {

      const formData = new FormData();
      formData.append("name", name);
      formData.append("password", password);
      formData.append("email", email);
      formData.append("number", number);
      if (profile) {
        profile && formData.append("profile", profile);
      }

      if (currentState === "Sign Up") {
        setLoading(true);
        const res = await axios.post(backendUrl + "/api/auth/signup",
          formData
          , { headers: { token: token } });

        if (res.data.success) {
          toast.success(res.data.message);

          localStorage.setItem("token", res.data.token);

          // Very important: load cart FIRST
          await axios
            .post(backendUrl + "/api/cart/get", {}, { headers: { token: res.data.token } })
            .then((r) => setCartItems(r.data.cartData || {}));
          setLoading(false);
          setToken(res.data.token);
          setDropDown(false);
        } else {
          toast.error(res.data.message);
        }
      } else {
        setLoading(true);
        const res = await axios.post(backendUrl + "/api/auth/login", {
          identifier,
          password,
        }, { headers: token });

        if (res.data.success) {
          toast.success(res.data.message);

          localStorage.setItem("token", res.data.token);

          await axios
            .post(backendUrl + "/api/cart/get", {}, { headers: { token: res.data.token } })
            .then((r) => setCartItems(r.data.cartData || {}));
          setToken(res.data.token);
          setDropDown(false);
        } else {
          setError(res.data.message);
          toast.error(res.data.message);
        }
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
      setError(error?.response?.data?.error || "The Email or Phone Already exists");
      setLoading(false);

    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  useEffect(() => {
    let timer = setTimeout(() => {
      setError("")
    }, 5000)

    return () => clearTimeout(timer)
  }, [error])

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mb-2mt-10">
        <p className="prata-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>
      {
        currentState === "Sign Up" ?
          <div>
            <label htmlFor="profile">
              <img src={`${!profile ? "https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/upload_area.png" : URL.createObjectURL(profile)}`} alt="profile" width={150} height={150} />
              <input type="file" id="profile" accept="image/*" hidden onChange={(e) => setProfile(e.target.files[0])} />
              <p className="text-center mt-2">Profile</p>
            </label>
          </div>
          : ""
      }
      {currentState === "Login" ? (
        <>

          <input
            onChange={(e) => setIdentifier(e.target.value)}
            value={identifier}
            type="text"
            className="w-full px-3 py-2 border border-gray-800"
            placeholder="Email or phone"
            required
          />
          <input
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            value={password}
            type="password"
            className="w-full px-3 py-2 border border-gray-800"
            placeholder="Password"
            required
          />
        </>
      ) : (
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          className="w-full px-3 py-2 border border-gray-800"
          placeholder="Name"
          required
        />
      )}

      {currentState === "Sign Up" ? (
        <>
          <input
            onChange={(e) => {
              setEmail(e.target.value);
              if (!emailRegex.test(e.target.value)) {
                setEmailError("Invalid email format");
              } else {
                setEmailError("");
              }
            }}
            value={email}
            type="text"
            className="w-full px-3 py-2 border border-gray-800"
            placeholder="Email"
            required
          />
          {emailError && <p className="text-red-500 text-sm">{emailError}</p>}
          <input
            onChange={(e) => {
              const value = e.target.value;
              setPassword(value);

              if (value.length < 8) {
                setPasswordError("Password must be at least 8 characters");
              } else {
                setPasswordError("");
              }
            }}
            value={password}
            type="password"
            className="w-full px-3 py-2 border border-gray-800"
            placeholder="Password"
            required
          />
          {passwordError && (
            <p className="text-red-500 text-sm">{passwordError}</p>
          )}
        </>
      ) : (
        ""
      )}
      {currentState === "Login" ? (
        ""
      ) : (
        <>
          <input
            onChange={(e) => {
              setNumber(e.target.value);
              if (!mobileRegex.test(e.target.value)) {
                setNumberError("Enter valid 10-digit mobile number");
              } else {
                setNumberError("");
              }
            }}
            value={number}
            type="text"
            className="w-full px-3 py-2 border border-gray-800"
            placeholder="Number"
            required
            maxLength={10}
          />
          {numberError && <p className="text-red-500 text-sm">{numberError}</p>}
        </>
      )}
      <div className="w-full flex justify-between text-sm -mt-2">
        <Link to="/forgot-password"><p className="cursor-pointer" >Forgot your password</p></Link>
        {currentState === "Login" ? (
          <p
            onClick={() => setCurrentState("Sign Up")}
            className="cursor-pointer"
          >
            Create Account
          </p>
        ) : (
          <p
            onClick={() => setCurrentState("Login")}
            className="cursor-pointer"
          >
            Login Here
          </p>
        )}
      </div>
      <button
        disabled={
          currentState === "Sign Up" &&
          (emailError || numberError || passwordError)
        }
        className={`${loading ? "bg-black/50 text-white/50 cursor-not-allowed" : "bg-black text-white cursor-pointer "} px-8 py-2 font-light text-sm mt-4 
    ${currentState === "Sign Up" && (emailError || numberError || passwordError)
            ? "opacity-50 cursor-not-allowed"
            : ""}`}
      >
        {currentState === "Sign Up" ? (currentState === "Sign Up" && loading ? "Signing in..." : "Sign Up") : ""}
        {currentState === "Login" ? (currentState === "Login" && loading ? "Login..." : "Login") : ""}
      </button>
      {currentState !== "Login" && <p className="my-3 text-red-500 font-medium">{error}</p>}
    </form>
  );
};

export default Login;
