import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import RelatedProducts from "../components/RelatedProducts";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const { productId } = useParams();
  const { products, currency, addToCart, getProductsData, token } =
    useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");
  const navigate = useNavigate();
  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  useEffect(() => {
    getProductsData();
  }, []);

  // console.log(productData);


  return productData ? (
    <div
      id="desc"
      className="border-t-2 border-gray-300 pt-10 transition-opacity ease-in duration-500 opacity-100"
    >
      <Link className="flex items-center mb-5 gap-1" to="/collection">
        {" "}
        <ArrowLeft className="w-5 h-5" /> <p>Back</p>
      </Link>
      {/* product data */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* product image */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-auto gap-5  sm:justify-normal sm:w-[18.9%] w-full">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-[30%]  sm:w-full sm:mb-3 cursor-pointer"
                alt="Product Image"
              />
            ))}
          </div>
          <div className="w-full sm:w-[70%]">
            <img className="w-full h-auto" src={image} />
          </div>
        </div>
        {/* Product info */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl">{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <img src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/star_icon.png" alt="" className="w-3.5" />
            <img src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/star_icon.png" alt="" className="w-3.5" />
            <img src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/star_icon.png" alt="" className="w-3.5" />
            <img src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/star_icon.png" alt="" className="w-3.5" />
            <img src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/star_dull_icon.png" alt="" className="w-3.5" />
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency} {productData.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">
            {productData.description}
          </p>
          {productData.sizes.length > 0 && (
            <div className="flex flex-col gap-4 my-8">
              <p>Select Size</p>
              <div className="flex gap-2">
                {productData.sizes.map((item, index) => (
                  <button
                    onClick={() => setSize(item)}
                    className={` border border-gray-100 py-2 px-4 bg-pink-100 ${item === size ? "border-pink-500" : ""
                      }`}
                    key={index}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="flex gap-5 my-8">
            <button
              onClick={() => addToCart(productData._id, size)}
              className="bg-[#7C005F] text-white px-8 py-3 text-sm active:bg-gray-700 cursor-pointer"
            >
              ADD TO CART
            </button>
            <button
              onClick={() => {
                if (!token) {
                  navigate("/login")
                  return toast.error("You are not loged in. Please Login")
                } else {
                  const requiresSize = productData.sizes && productData.sizes.length > 0;
                  if (requiresSize && !size) return toast.error("Select Product Size")
                  addToCart(productData._id, size), navigate(`/cart`), window.scrollTo({ top: 0, behavior: "smooth" })
                }
              }}
              className="border border-green-500 bg-green-600 text-white hover:bg-green-800  transition-colors duration-200  px-8 py-3 text-sm  cursor-pointer"
            >
              BUY NOW
            </button>
          </div>
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Orginal product</p>
            <p>Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>
      </div>

      {/* Description & Review Section */}
      <div className="mt-20">
        <div className="flex">
          <b className="border border-gray-300 px-5 py-3 text-sm">
            Description
          </b>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500 text-justify">
          <p>
            Experience the perfect blend of premium quality and affordable pricing with our exclusive Calendar Photo Frames. Each piece is crafted with care to bring elegance, positivity, and beauty into your home or workspace. Designed with a superior finish and long-lasting durability, our frames stand out for their vibrant colours, clear detailing, and rich appearance — all offered at a budget-friendly price that everyone can afford.
          </p>
          <p>
            Whether you place it at your home entrance, pooja room, living hall, office desk, or shop counter, this frame instantly enhances the surroundings and creates a warm, divine, and welcoming atmosphere. The calendar section is printed with crisp clarity, making it easy to read while maintaining a clean, decorative look.
          </p>
          <p>
            Bring home beauty, blessings, and quality — at a price that makes you smile.
          </p>
        </div>
      </div>
      {/* display related products */}

      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default ProductDetails;
