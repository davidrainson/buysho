import { SearchIcon } from "lucide-react";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { toast } from 'react-hot-toast'

const Search = () => {
  const navigate = useNavigate();
  const { searchKeyword, setSearchKeyword } = useContext(ShopContext);

  const searchHandler = (e) => {
    e.preventDefault();
    if (searchKeyword) {
      navigate(`/search/${searchKeyword}`);
    } else {
      toast.error("Without empty click");
    }
  };
  return (
    <form onSubmit={searchHandler}>
      <div className="flex items-center gap-5 border border-gray-300 p-1 lg:px-2 sm:py-1 rounded cursor-pointer">
        <input
          type="text"
          value={searchKeyword}
          onChange={(e) => {
            setSearchKeyword(e.target.value);
          }}
          className="w-full outline-none lg:w-[400px] px-2 text-sm"
          placeholder="Search Here..."
        />

        <button>
          <SearchIcon className="block w-5 h-5 " />{" "}
        </button>
      </div>
    </form>
  );
};

export default Search;
