import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetails from "./components/ProductDetails";
import PhotoFrames from "./pages/PhotoFrames";
import Women from "./pages/Women";
import Men from "./pages/Men";
import Kids from "./pages/Kids";
import Footwear from "./pages/Footwear";
import Kitchen from "./pages/Kitchen";
import Login from "./pages/Login";
import {Toaster} from 'react-hot-toast'
import Cart from "./pages/Cart";
import Nav from "./components/Nav";
import PlaceOrder from "./pages/PlacerOrder";
import Orders from "./pages/Orders";
import ProductSearch from "./components/ProductSearch";
import Collection from "./components/Collection";
import { useContext } from "react";
import { ShopContext } from "./context/ShopContext";
import Footer from "./components/Footer";
import Profile from "./pages/Profile";
import TrackOrder from "./pages/TrackOrder";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import OrderSuccess from "./components/OrderSuccess";

export const backendUrl = import.meta.env.VITE_BACKEND_URL;


const App = () => {
  const {token} = useContext(ShopContext);
  return (
    <>
      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        <Toaster/>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword/>}/>
          <Route path="/reset-password/:token" element={ token ? <Navigate to ="/"/> : <ResetPassword/> }/>
          <Route path="/cart" element={ <Cart /> }/>
          <Route path="/photo" element={<PhotoFrames />} />
          <Route path="/women" element={<Women />} />
          <Route path="/men" element={<Men />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/footwear" element={<Footwear />} />
          <Route path="/kitchen" element={<Kitchen />} />
          <Route path="/place-order" element={<PlaceOrder />} />
          <Route path="/order-success" element={<OrderSuccess/>} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/search/:keyword" element={<ProductSearch />} />
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/track-order/:id" element={<TrackOrder/>}/>
        </Routes>
        <Footer/>

      </div>
    </>
  );
};

export default App;
