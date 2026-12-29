import Navbar from "../components/Navbar";
import Banner from "../components/Banner";

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <div className="mt-12 mb-25">
        <Banner />
      </div>
    </div>
  );
};

export default HomePage;
