import { ArrowLeft, ChevronDown, ChevronUp, Store } from "lucide-react";
import { useContext, useEffect, useMemo, useState } from "react";
import Product from "./Product";
import { ShopContext } from "../context/ShopContext";
import { Audio } from "react-loader-spinner";
import { Link } from "react-router-dom";

const Collection = () => {
  const [sortBy, setSortBy] = useState("Relevance");
  const [dropDown, setDropDown] = useState(false);
  const { products, setSearchKeyword, getProductsData, loading } =
    useContext(ShopContext);

  const items = [
    "Relevance",
    "New Arrivals",
    "Price: Low to High",
    "Price: High to Low",
    "Ratings",
    "Discount",
  ];

  const categories = [
    "Photo Frames",
    "Men",
    "Women",
    "Kids",
    "Footwear",
    "Kitchen",
  ];

  const [categoriesFilter, setCategoriesFilter] = useState([]);

  const showText = categoriesFilter.join(", ");

  const derivedProducts = useMemo(() => {
    let data = [...products];

    // CATEGORY FILTER
    if (categoriesFilter.length > 0) {
      data = data.filter((p) => categoriesFilter.includes(p.category));
    }

    // SORTING LOGIC
    switch (sortBy) {
      case "Price: Low to High":
        data.sort((a, b) => a.price - b.price);
        break;

      case "Price: High to Low":
        data.sort((a, b) => b.price - a.price);
        break;

      case "Ratings":
        data.sort((a, b) => b.rating - a.rating);
        break;

      case "Discount":
        data.sort((a, b) => b.discount - a.discount);
        break;

      case "New Arrivals":
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;

      default:
        // Relevance (no sorting)
        break;
    }

    return data;
  }, [products, categoriesFilter, sortBy]);

  // console.log(derivedProducts);

  const handleCategory = (category) => {
    setCategoriesFilter((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  useEffect(() => {
    setSearchKeyword("");
    getProductsData();
  }, []);

  // if(loading){
  //   return <div>Loading....</div>
  // }
  return (
    <div className="">
      {location.pathname.includes("/collection") ? (
        <Link to="/" className="flex items-center gap-1 mt-5">
          <ArrowLeft /> <p>Home</p>
        </Link>
      ) : (
        ""
      )}
      <div className="my-5 sm:my-10">
        <h1 className="text-sm sm:text-2xl flex items-center gap-3">
          Products For You <Store className="text-pink-500" />
        </h1>
      </div>
      <div className="w-full h-full lg:grid grid-cols-1 lg:grid-cols-4 lg:gap-5">
        <div className="flex flex-col gap-3 w-full h-full mb-8 lg:mb-0">
          <div className="w-full h-max border border-gray-300 sm:col-span-1 px-7 py-4 relative rounded">
            <div
              className="flex justify-between "
              onClick={() => setDropDown((prev) => !prev)}
            >
              <div className="flex cursor-pointer items-center gap-2">
                <p className="text-sm sm:text-lg text-gray-400">Sort By:</p>
                <p className="text-sm sm:text-lg">{sortBy}</p>
              </div>
              {dropDown ? <ChevronUp /> : <ChevronDown />}
            </div>
            <div
              className={`w-full ${
                dropDown ? "h-[200px]" : "h-0"
              } shadow rounded-lg overflow-y-auto absolute right-0 bottom-[-10] overflow-hidden bg-white`}
            >
              <ul className="flex flex-col">
                {items.map((item, i) => (
                  <a
                    onClick={() => {
                      setSortBy(item), setDropDown(false);
                    }}
                    key={i}
                    className="px-4 py-3 hover:bg-gray-100"
                  >
                    {item}
                  </a>
                ))}
              </ul>
            </div>
          </div>
          <div className="border border-gray-300 w-full h-max px-7 py-4 rounded">
            <div>
              <h1 className="uppercase sm:text-lg text-sm">Filters</h1>
              <p className="text-sm text-gray-300">100+ Prodcuts</p>
              <div className="w-full h-px bg-gray-300 my-5"></div>
            </div>
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-sm sm:text-lg">Category</p>
              </div>
              <div className="flex flex-col gap-5 mb-5">
                {categories.map((item, i) => (
                  <div className="flex gap-4 items-center" key={i}>
                    <input
                      type="checkbox"
                      className="w-5 h-5"
                      onChange={() => handleCategory(item)}
                      checked={categoriesFilter.includes(item)}
                    />
                    <label htmlFor={i} className="text-sm sm:text-lg">
                      {item}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full h-max border border-gray-300 sm:col-span-3 rounded px-5 py-4">
          {loading ? (
            <div className="w-full flex justify-center items-center py-16">
              <Audio color="pink" ariaLabel="Loading" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
                {derivedProducts.map((item) => (
                  <Product
                    key={item._id}
                    id={item._id}
                    productName={item.name}
                    image={item.image}
                    price={item.price}
                  />
                ))}
              </div>

              {derivedProducts.length === 0 && (
                <div className="w-full flex justify-center items-center my-5">
                  <p>
                    {products.length === 0
                      ? "No Products Available"
                      : `No Products match filters ${showText ? `for: ` : ""}`}
                    <span className="text-red-500 font-medium">{showText}</span>
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collection;
