import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Audio } from "react-loader-spinner";

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    updateQuantity,
    navigate,
    loading,
    getProductsData,
  } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item],
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItems, products]);

  useEffect(() => {
    getProductsData();
  }, []);

  
  


  return (
    <div>
      {!loading ? (
        <div className="border-t pt-14">
          <div className="text-2xl mb-3">
            <Title text1={"YOUR"} text2={"CART"} />
          </div>

          <div>
            <div>
              {cartData && cartData.length > 0 ? (
                cartData.map((item, index) => {
                  const productData = products.find(
                    (product) => product._id === item._id
                  );
                  if (!productData) {
                    return null;
                  }

                  return (
                    <div>
                      <div
                        key={index}
                        className="py-4 border-b border-gray-300 text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
                      >
                        <div className="flex items-start gap-6" >
                          <Link to={`/product/${productData._id}`} onClick={()=>{window.scrollTo({top:0,behavior:"smooth"})}}>
                            <img
                              src={productData.image[0]}
                              className="w-16 sm:w-20"
                              alt="Cart Product Image"
                            />
                          </Link>
                          <div>
                            <p className="text-sm sm:text-lg font-medium">
                              {productData.name}
                            </p>
                            <div className="flex items-center gap-5 mt-2">
                              <p>
                                {currency}
                                {productData.price}
                              </p>
                              {console.log(productData)}
                              {

                                productData.subCategory !== "Accessories" ? <p className="px-2 sm:px-3 sm:py-1 border border-slate-200 bg-slate-50">
                                  {item.size ? item.size : "Free Size"}
                                </p> : ""
                              }
                            </div>
                          </div>
                        </div>
                        <input
                          onChange={(e) =>
                            e.target.value === "" || e.target.value === "0"
                              ? null
                              : updateQuantity(
                                item._id,
                                item.size,
                                Number(e.target.value)
                              )
                          }
                          className="border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1 border-slate-200"
                          type="number"
                          min={1}
                          defaultValue={item.quantity}
                        />
                        <img
                          onClick={() => updateQuantity(item._id, item.size, 0)}
                          className="w-4 mr-4 sm:mr-5 cursor-pointer"
                          src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/bin_icon.png"
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="flex flex-col w-full items-center gap-10">
                  <h1>Your Cart Is Empty !!</h1>
                  <Link to="/collection">
                    <button className="flex items-center gap-2 bg-black text-white px-3 py-2">
                      <ArrowLeft className="w-5 h-5" />
                      <p>Continue to Shopping</p>
                    </button>
                  </Link>
                </div>
              )}
            </div>
            {cartData.length > 0 ? (
              <Link to="/collection">
                <button className="flex items-center gap-2 text-black mt-5 cursor-pointer">
                  <ArrowLeft className="w-5 h-5" />
                  <p>Continue to Shopping</p>
                </button>
              </Link>
            ) : (
              ""
            )}
          </div>

          {cartData.length > 0 ? (
            <div className="flex justify-end my-20">
              <div className="w-full sm:w-[450px]">
                <CartTotal />
                <div className="w-full text-end">
                  <button
                    onClick={() => navigate("/place-order")}
                    className={`${cartData.length===0 ? "bg-black/50 cursor-not-allowed text-white/50" : "bg-black text-white"}  text-sm px-8 py-3 my-8 cursor-pointer`}
                  >
                    PROCEED TO CHECKOUT
                  </button>
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
        </div>
      ) : (
        <div className="flex items-center justify-center">
          <Audio color="pink" ariaLabel="Loading" />
        </div>
      )
      }
    </div >
  );
};

export default Cart;
