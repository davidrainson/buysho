import Policy from "./Policy";
import CategoriesPhoto from "./CategoriesPhoto";
import Banner from "./Banner";

const Hero = () => {
  return (
    <div className="">
      <Banner image="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/Banner1.jpg" />
      <CategoriesPhoto />
      <Policy />
      <Banner image="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/Banner3.jpg" />
    </div>
  );
};

export default Hero;
