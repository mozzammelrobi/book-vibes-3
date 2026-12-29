import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="max-w-292.5 mx-auto">
      <Navbar />
      <Outlet />
    </div>
  );
};

export default MainLayout;
