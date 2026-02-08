import Bannar from "../components/Bannar";
import Crazy from "../components/Crazy";
import Features from "../components/Features";
import Forms from "../components/Forms";
import Hero from "../components/Hero";
import NewArrivals from "../components/NewArrivals";
import PhotoBannar from "../components/PhotoBannar";
import Products from "../components/Products";

const Home = () => {
  return (
    <div>
      <Hero />
      <Features />
      <Products />
      <Bannar />
      <NewArrivals />
      <Crazy />
      <PhotoBannar />
      <Forms />
    </div>
  );
};

export default Home;
