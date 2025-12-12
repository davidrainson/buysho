import React, { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-hot-toast";

const Add = ({ token }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);
  const [stock, setStock] = useState(50);

  const [loading,setLoading] = useState(false);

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

  const clearSizes = () => {
    setSizes([]);
  };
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
      formData.append("stock", stock);
      formData.append("sizes", JSON.stringify(sizes));
      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      setLoading(true);

      const res = await axios.post(backendUrl + "/api/product/add", formData, {
        headers: { token },
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setLoading(false);
        setName("");
        setDescription("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice("");
        setBestseller(false);
        setSizes([]);
        setStock(50);
        setCategory("Men");
        setSubCategory("Topwear");
      } else {
        setLoading(false);
        toast.error(res.data.message);
      }
    } catch (error) {
      setLoading(false);
      console.log(error.message);
      toast.error(error.response.data.message);
    }
  };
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
              src={!image1 ? "https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/upload_area.png" : URL.createObjectURL(image1)}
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
              src={!image2 ? "https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/upload_area.png" : URL.createObjectURL(image2)}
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
              src={!image3 ? "https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/upload_area.png" : URL.createObjectURL(image3)}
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
              src={!image4 ? "https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/upload_area.png" : URL.createObjectURL(image4)}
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
            onChange={(e) => {
              setCategory(e.target.value) ,clearSizes();
            }}
            className="w-full px-3 py-2"
          >
            <option value="Photo Frames">Photo Frames</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
            <option value="Footwear">Footwear</option>
            <option value="Kitchen">Kitchen</option>
          </select>
        </div>

        <div>
          <p className="mb-2">Product Category</p>
          <select
            onChange={(e) => {
              setSubCategory(e.target.value),clearSizes();
            }}
            className="w-full px-3 py-2"
          >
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
        {category === "Kitchen" ? "" : <p className="mb-2">Product Sizes</p>}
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
      <div>
        <p className="mb-2">Stock</p>
        <input
          onChange={(e) => setStock(e.target.value)}
          value={stock}
          className="w-full px-3 py-2 sm:w-[175px]"
          type="Number"
          placeholder="25"
        />
      </div>

      <button
        type="submit"
        className={`w-28 mt-4 py-3 ${loading ? "bg-black/50 text-white/50 cursor-not-allowed" : "bg-black text-white cursor-pointer"} text-sm`}
      >
        {loading ? "ADDING...." : "ADD"}
      </button>
    </form>
  );
};

export default Add;
