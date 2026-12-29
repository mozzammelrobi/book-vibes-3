import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div className="max-w-292.5 mx-auto">
      <Outlet />
    </div>
  );
};

export default MainLayout;
