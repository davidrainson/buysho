import { useContext, useEffect } from "react";
import Product from "./Product";
import { ShopContext } from "../context/ShopContext";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const ProductSearch = () => {
  const { products, getProductsData } = useContext(ShopContext);
  const { keyword } = useParams();

  useEffect(() => {

    getProductsData(keyword);
  }, [keyword]);

  return (
    <div>
      <div className="my-4 flex w-full justify-between">
        <h1 className="text-sm sm:text-md lg:text-2xl">Search Products</h1>
        <Link to="/">
          <button className="flex items-center cursor-pointer">
            <ArrowLeft className="w-5 h-5" />
            <p className="text-sm sm:text-md lg:text-lg">Back</p>
          </button>
        </Link>
      </div>
      <div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {products &&
            products.map((item, index) => (
              <Product
                key={index}
                id={item._id}
                productName={item.name}
                image={item.image}
                price={item.price}
              />
            ))}
        </div>

        {!products.length > 0 && <p className="flex w-full justify-center items-center text-black">
          No Products Available in this<span className="text-red-500 font-bold px-2">{keyword}</span> name
        </p>}
      </div>
    </div>
  );
};

export default ProductSearch;
