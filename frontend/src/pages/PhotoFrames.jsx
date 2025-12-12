import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Product from "../components/Product";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Men = () => {
  const { products, getProductsData } = useContext(ShopContext);
  const [filteredProducts, setFilteredProducts] = useState([]);
  console.log(filteredProducts);

  useEffect(() => {
    const filteredProducts = products.filter(
      (item) => item.category === "Photo Frames"
    );
    setFilteredProducts(filteredProducts);
  }, [products]);

  useEffect(() => {
    getProductsData();
  }, []);
  return (
    <div className="">
      <div className="flex items-center justify-between">
        <h1 className="my-5 lg:my-10 text-sm sm:text-xl lg:text-2xl">
          Photo Frames Products
        </h1>
        <Link to="/">
          <button className="flex items-center gap-2 text-black px-3 py-2 cursor-pointer text-sm sm:text-md lg:text-lg">
            <ArrowLeft className="w-5 h-5" />
            <p>Back</p>
          </button>
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4  gap-4 gap-y-6">
        {filteredProducts.map((item, index) => (
          <Product
            key={index}
            id={item._id}
            productName={item.name}
            image={item.image}
            price={item.price}
          />
        ))}
      </div>
      {!filteredProducts.length > 0 ? (
        <div className="w-full flex items-center justify-center flex-col gap-5">
          <h1 className="text-sm text-gray-400">
            No Photo Frames Products Here...
          </h1>
          <p className="text-sm text-gray-400">
            We Will update Soon...Stay Connect...
          </p>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default Men;
