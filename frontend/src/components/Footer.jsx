import { motion } from "framer-motion";
import { Instagram, Linkedin, MessageCircleMore } from "lucide-react";
// import { assets } from "../assets/assets.js";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <motion.div>
      <div
        className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm"
        initial={{ opacity: 0, y: "50px" }}
        animate={{ opacity: 1, y: "0px" }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div>
          {/* <img src={assets.logo} className='mb-5 w-32'/> */}
          <Link to="/" onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }) }}>
            <h1 className="pacifico-regular text-xl lg:text-4xl text-pink-400 mb-5 ">
              Buysho
            </h1>{" "}
          </Link>
          <p className="w-full md:w-2/3 text-gar-600 text-justify">
            Experience the perfect blend of premium quality and affordable pricing with our exclusive Calendar Photo Frames. Each piece is crafted with care to bring elegance, positivity, and beauty into your home or workspace. Designed with a superior finish and long-lasting durability, our frames stand out for their vibrant colours, clear detailing, and rich appearance — all offered at a budget-friendly price that everyone can afford.
          </p>
        </div>

        <div>
          <p className="text-xl font-medium mb-5">PRODUCTS</p>


          <ul className="flex flex-col gap-1 text-gray-600">
            <NavLink
              to="photo"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={({ isActive }) =>
                isActive ? "text-pink-500 font-semibold" : "text-gray-600"
              }
            >
              <li>Photo Frames</li>
            </NavLink>

            <NavLink
              to="men"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={({ isActive }) =>
                isActive ? "text-pink-500 font-semibold" : "text-gray-600"
              }
            >
              <li>Men</li>
            </NavLink>

            <NavLink
              to="women"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={({ isActive }) =>
                isActive ? "text-pink-500 font-semibold" : "text-gray-600"
              }
            >
              <li>Women</li>
            </NavLink>

            <NavLink
              to="kids"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={({ isActive }) =>
                isActive ? "text-pink-500 font-semibold" : "text-gray-600"
              }
            >
              <li>Kids</li>
            </NavLink>

            <NavLink
              to="footwear"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={({ isActive }) =>
                isActive ? "text-pink-500 font-semibold" : "text-gray-600"
              }
            >
              <li>Footwear</li>
            </NavLink>

            <NavLink
              to="kitchen"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={({ isActive }) =>
                isActive ? "text-pink-500 font-semibold" : "text-gray-600"
              }
            >
              <li>Kitchen</li>
            </NavLink>
          </ul>

        </div>

        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+91 99430 07780</li>
            <li>davidrainsonweb@gmail.com</li>
          </ul>
        </div>
      </div>
      <div className="w-full">
        <hr />
        <div className="flex items-center justify-center mt-2 gap-3">
          <a href="https://www.instagram.com/jayakumar._in?igsh=ZnhyamM1azFqaXZp" target="_blank" rel="noopener noreferrer" className="text-pink-500"><Instagram /></a>
          <a href="https://www.linkedin.com/in/jayakumar-k-56037a286" target="_blank" rel="noopener noreferrer" className="text-blue-500"><Linkedin /></a>
          <a href="https://wa.me/7806903625?text=Hi%20I%20want%20to%20know%20more%20about%20website%20development" target="_blank" className="text-green-600"><MessageCircleMore /></a>

        </div>
        <p className="py-5 text-sm text-center">
          Copyright 2025@ JK Web Solutions - All Right Reserved.
        </p>
      </div>
    </motion.div>
  );
};

export default Footer;
