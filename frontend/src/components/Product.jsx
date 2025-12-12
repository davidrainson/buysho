import { Star } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Product = ({ productName, image, price, id }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link
      className="text-gray-700 cursor-pointer scroll-smooth  p-5 rounded shadow"
      to={`/product/${id}`}
      onClick={()=>{window.scrollTo({top:0,behavior:"smooth"})}}
    >
      <div className="overflow-hidden h-[300px] ">
        <img
          className="hover:scale-110 transition ease-in-out w-full h-full object-contain"
          src={image[0]}
          alt="Product Image"
        />
      </div>
      <div className="pl-2">
        <p className="pt-3 pb-1 text-sm">{productName}</p>
        <p className="text-sm font-medium mb-1">
          {currency}
          {price}
        </p>
        <p className="rounded-full w-max text-sm mb-1 text-green-600">
          Free Delivery
        </p>
        <div className="w-max flex items-center gap-1 font-medium  rounded-full">
          <p className="text-sm ">4.5</p>

          <Star className="w-3 h-3 " />
        </div>
      </div>
    </Link>
  );
};

export default Product;
