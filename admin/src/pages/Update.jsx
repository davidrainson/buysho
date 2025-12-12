import React, { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { useEffect } from "react";
import { useParams, Link,useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const Update = ({ token }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [prevImage1, setPrevImage1] = useState("");
  const [prevImage2, setPrevImage2] = useState("");
  const [prevImage3, setPrevImage3] = useState("");
  const [prevImage4, setPrevImage4] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const { id } = useParams();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/product/getSingle/${id}`
        );

        const data = res.data.product;
        console.log(data.image[0]);
        setPrevImage1(data.image[0] ? data.image[0] : "");
        setPrevImage2(data.image[1] ? data.image[1] : "");
        setPrevImage3(data.image[2] ? data.image[2] : "");
        setPrevImage4(data.image[3] ? data.image[3] : "");
        console.log(prevImage1);

        setName(data.name);
        setDescription(data.description);
        setPrice(data.price);
        setCategory(data.category);
        setSubCategory(data.subCategory);
        setBestseller(data.bestseller);
        setSizes(data.sizes || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();
  }, [id]);

  const [loading,setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));
      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      setLoading(true);

      const res = await axios.put(
        `${backendUrl}/api/product/update/${id}`,
        formData,
        {
          headers: { token, "Content-Type": "multipart/form-data" },
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        setLoading(false);
        navigate("/list")
        setName("");
        setDescription("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice("");
        setSizes([]);
        setPrevImage1("");
        setPrevImage2("");
        setPrevImage3("");
        setPrevImage4("");
        setBestseller(false);
        setCategory("Category");
        setSubCategory("SubCategory");
      } else {
        toast.error(res.data.message);
        setLoading(false);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.response.data.message);
      setLoading(false);
    }
  };
  console.log(category, subCategory);

  const hideSizes =
    category === "Kitchen" ||
    (category === "Kids" &&
      (subCategory === "Accessories" || subCategory === "Toys")) || category === "Category" || subCategory === "SubCategory";


  const sizeOptions = {
    Men: ["S", "M", "L", "XL", "XXL"],
    Women: ["S", "M", "L", "XL", "XXL"],
    Kids: ["S", "M", "L", "XL", "XXL"],
    Dress: ["S", "M", "L", "XL", "XXL"],
    Footwear: ["6", "7", "8", "9", "10"],
    "Photo Frames": ["4x6", "5x7", "8x10", "12x18"],
    Kitchen: [], // No sizes → hide block
  };

  const currentSizes = sizeOptions[category] || [];

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col w-full items-start gap-3"
    >
      <div>
        <p className="mb-2">Upload Image</p>

        <div className="flex gap-2">
          <label htmlFor="image1">
            <img
              className="w-20"
              src={
                image1
                  ? URL.createObjectURL(image1)
                  : prevImage1
                    ? prevImage1
                    :"https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/upload_area.png"
              }
            />
            <input
              onChange={(e) => setImage1(e.target.files[0])}
              type="file"
              id="image1"
              hidden
            />
          </label>

          <label htmlFor="image2">
            <img
              className="w-20"
              src={
                image2
                  ? URL.createObjectURL(image2)
                  : prevImage2
                    ? prevImage2
                    : "https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/upload_area.png"
              }
            />
            <input
              onChange={(e) => setImage2(e.target.files[0])}
              type="file"
              id="image2"
              hidden
            />
          </label>

          <label htmlFor="image3">
            <img
              className="w-20"
              src={
                image3
                  ? URL.createObjectURL(image3)
                  : prevImage3
                    ? prevImage3
                    : "https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/upload_area.png"
              }
            />
            <input
              onChange={(e) => setImage3(e.target.files[0])}
              type="file"
              id="image3"
              hidden
            />
          </label>

          <label htmlFor="image4">
            <img
              className="w-20"
              src={
                image4
                  ? URL.createObjectURL(image4)
                  : prevImage4
                    ? prevImage4
                    : "https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/upload_area.png"
              }
            />
            <input
              onChange={(e) => setImage4(e.target.files[0])}
              type="file"
              id="image4"
              hidden
            />
          </label>
        </div>
      </div>

      <div className="w-full">
        <p>Product Name</p>
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          className="w-full max-w-[500px] px-3 py-2"
          type="text"
          placeholder="Type here"
          required
        />
      </div>

      <div className="w-full">
        <p>Product description</p>
        <textarea
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          className="w-full max-w-[500px] px-3 py-2"
          type="text"
          placeholder="Type here"
          required
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2 w-full sm:gap-8">
        <div>
          <p className="mb-2">Product Category</p>
          <select
          value={category}
            onChange={(e) => {
              setCategory(e.target.value)
            }}
            className="w-full px-3 py-2"
          >
            <option value="Category" >Select Category</option>
            <option value="Photo Frames">Photo Frames</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
            <option value="Footwear">Footwear</option>
            <option value="Kitchen">Kitchen</option>
          </select>
        </div>

        <div>
          <p className="mb-2">Product SubCategory</p>
          <select
          value={subCategory}
            onChange={(e) => {
              setSubCategory(e.target.value)
            }}
            className="w-full px-3 py-2"
          >
            <option value="SubCategory" >Select SubCategory</option>
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
            <option value="Shoe">Shoe</option>
            <option value="Accessories">Accessories</option>
            <option value="Frames">Frames</option>
            <option value="Toys">Toys</option>
          </select>
        </div>

        <div>
          <p className="mb-2">Product Price</p>
          <input
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            className="w-full px-3 py-2 sm:w-[175px]"
            type="Number"
            placeholder="25"
          />
        </div>
      </div>

      <div>
        {!hideSizes && (
          <>
            <p className="mb-2">Product Sizes</p>
            {currentSizes.length > 0 && (
              <div className="flex gap-3">
                {currentSizes.map((item) => (
                  <div
                    key={item}
                    onClick={() =>
                      setSizes((prev) =>
                        prev.includes(item)
                          ? prev.filter((i) => i !== item)
                          : [...prev, item]
                      )
                    }
                  >
                    <p
                      className={`${sizes.includes(item) ? "bg-pink-100" : "bg-slate-200"
                        } px-3 py-2 cursor-pointer`}
                    >
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

      </div>

      <div className="flex gap-2 mt-2">
        <input
          onChange={() => setBestseller((prev) => !prev)}
          checked={bestseller}
          type="checkbox"
          id="bestseller"
        />
        <label className="cursor-pointer" htmlFor="bestseller">
          Add to bestseller
        </label>
      </div>

      <div className="flex gap-5">
        <button
          type="submit"
          className={`w-28 mt-4 py-3 ${loading ? "bg-black/50 text-white/50" : "bg-black text-white"} text-sm`}
        >
          {loading ? "UPDATEING...":"UPDATE"}
        </button>
        <Link to="/list">
          <button
          type="submit"
          className={`w-28 mt-4 py-3 ${loading ? "bg-red-300 text-white/50" : "bg-red-500 text-white"} text-sm`}
        >
          {loading ? "CANCELING...":"CANCEL"}
        </button>
        </Link>
      </div>
    </form>
  );
};

export default Update;
