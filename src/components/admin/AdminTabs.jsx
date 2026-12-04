import { NavLink } from "react-router-dom";
import { Film, LayoutGrid, BarChart3 } from "lucide-react";
export default function AdminTabs() {
  return (
    <div className="tabs">
      <NavLink to="/admin/movies">
        <Film size={15} /> Movies
      </NavLink>
      <NavLink to="/admin/shows">
        <LayoutGrid size={15} /> Halls, Shows & Prices
      </NavLink>
      <NavLink to="/admin/reports">
        <BarChart3 size={15} /> Reports
      </NavLink>
    </div>
  );
}
