import React from "react";
import { NavLink } from "react-router-dom";
import {
  ChartNoAxesCombined,
  LayoutDashboard,
  List,
  PackageSearch,
  Plus,
  Users,
} from "lucide-react";
const Sidebar = () => {
  return (
    <div className="w-[18%] min-h-screen border-r-2 border-gray-300">
      <div className="flex flex-col gap-4 pt-6 pl-[20%] text-[15px]">
        <NavLink
          className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg"
          to="/"
        >
          <LayoutDashboard />
          <p className="hidden md:block">Dashboard</p>
        </NavLink>
        <NavLink
          className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg"
          to="/add"
        >
          <Plus />
          <p className="hidden md:block">Add Items</p>
        </NavLink>

        <NavLink
          className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg"
          to="/list"
        >
          <List />
          <p className="hidden md:block">List Items</p>
        </NavLink>

        <NavLink
          className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg"
          to="/orders"
        >
          <PackageSearch />
          <p className="hidden md:block">Orders</p>
        </NavLink>
        <NavLink
          className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg"
          to="/analytics"
        >
          <ChartNoAxesCombined />
          <p className="hidden md:block">Analytics</p>
        </NavLink>
        <NavLink
          className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg"
          to="/customers"
        >
          <Users />
          <p className="hidden md:block">Customers</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
