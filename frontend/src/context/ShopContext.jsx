import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";
export const ShopContext = createContext();
import { backendUrl } from "../App";

const ShopContextProvider = (props) => {
  const currency = "₹";
  const delivery_fee = 0;

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState("");
  const navigate = useNavigate();
  const [dropdown, setDropDown] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [categoryFilter, setCategoryFilter] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState([]);

  // Prevent accessing undefined product OR cart
  const ensureDataReady = () => {
    if (!products || products.length === 0) {
      toast.error("Products are loading...");
      return false;
    }
    if (!cartItems) {
      toast.error("Cart is loading...");
      return false;
    }
    return true;
  };

  const addToCart = async (itemId, size) => {
    if (!token) {
      navigate("/login")
      return toast.error("Please Login...")
    }
    if (!ensureDataReady()) return;

    try {
      const product = products.find((p) => p._id === itemId);
      if (!product) return toast.error("Product not found");

      const requiresSize = product.sizes && product.sizes.length > 0;
      if (requiresSize && !size) return toast.error("Select Product Size");

      let cartData = structuredClone(cartItems);

      if (!cartData[itemId]) cartData[itemId] = {};

      if (size) {
        cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;
      } else {
        cartData[itemId].default = (cartData[itemId].default || 0) + 1;
      }

      setCartItems(cartData);
      toast.success("Add product to cart");

      if (token) {
        await axios.post(
          backendUrl + "/api/cart/add",
          { itemId, size },
          { headers: { token } }
        );
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const getCartCount = () => {
    if (!cartItems) return 0;

    let totalCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          totalCount += cartItems[items][item];
        }
      }
    }
    return totalCount;
  };

  const updateQuantity = async (itemId, size, quantity) => {
    if (!ensureDataReady()) return;

    let cartData = structuredClone(cartItems);

    if (!cartData[itemId]) cartData[itemId] = {};
    cartData[itemId][size] = quantity;

    setCartItems(cartData);

    if (token) {
      try {
        await axios.post(
          backendUrl + "/api/cart/update",
          { itemId, size, quantity },
          { headers: { token } }
        );
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }
  };

  const getCartAmount = () => {
    if (!cartItems || !products) return 0;

    let totalAmount = 0;

    for (const items in cartItems) {
      let itemInfo = products.find((p) => p._id === items);
      if (!itemInfo) continue;

      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          totalAmount += itemInfo.price * cartItems[items][item];
        }
      }
    }
    return totalAmount;
  };

  const getProductsData = async (keyword) => {
    setLoading(true);
    try {
      let link = `${backendUrl}/api/product/get`;
      if (keyword) link += `?keyword=${keyword}`;

      const res = await axios.get(link);

      if (res.data.success) {
        setProducts(res.data.products);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
    setLoading(false);
  };

  const getUserCart = async (token) => {
    try {
      const res = await axios.post(
        backendUrl + "/api/cart/get",
        {},
        { headers: { token } }
      );

      if (res.data.success) {
        setCartItems(res.data.cartData || {});
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedCart = localStorage.getItem("cartItems");

    async function loadAll() {
      // 1. load products
      await getProductsData();

      // 2. load cart based on token or localStorage
      if (savedToken) {
        await getUserCart(savedToken);
        setToken(savedToken);
      } else if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }

      // 3. done loading
      setLoading(false);
    }

    loadAll();
  }, []);



  useEffect(() => {
    const savedCart = localStorage.getItem("cartItems");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    getProductsData();
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Filter category
  useEffect(() => {
    if (selectedCategory.length === 0) setCategoryFilter(products);
    else setCategoryFilter(products.filter((p) => selectedCategory.includes(p.category)));
  }, [selectedCategory, products]);

  const value = {
    loading,
    setLoading,
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    dropdown,
    setDropDown,
    setToken,
    token,
    isAdmin,
    getProductsData,
    searchKeyword,
    setSearchKeyword,
    categoryFilter,
    selectedCategory,
    setSelectedCategory,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
