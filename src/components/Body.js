import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Body = () => {
  return (
    <div className="flex overflow-hidden">
      <Sidebar />
      <Outlet />
    </div>
  );
};

export default Body;