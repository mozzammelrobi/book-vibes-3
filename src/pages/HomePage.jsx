import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import AllBooks from "./AllBooks";

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <div className="mt-12 mb-25">
        <Banner />
      </div> 
      <AllBooks />
    </div>
  );
};

export default HomePage;
