import { NavLink } from "react-router";
import { FaHome, FaExchangeAlt, FaTag } from "react-icons/fa";

export default function NavBar() {
  return (
    <nav className="bg-[#2c244b] text-white flex justify-evenly h-15 lg:flex-col lg:h-auto lg:justify-start lg:pt-8 lg:gap-10">
      <NavLink className="mt-2 flex items-center gap-1 rounded-lg h-10 p-2 sm:w-50 sm:justify-center sm:text-lg" to="/">
        <FaHome className="text-md text-white" />
        Dashboard
      </NavLink>
      <NavLink
        className="mt-2 flex items-center gap-1 rounded-lg h-10 p-2 sm:w-50 sm:justify-center sm:text-lg"
        to="/transaction"
      >
        <FaExchangeAlt className="text-md text-white" />
        Transactions
      </NavLink>
      <NavLink
        className="mt-2 flex items-center gap-1 rounded-lg h-10 p-2 sm:w-50 sm:justify-center sm:text-lg"
        to="/categories"
      >
        <FaTag className="text-md text-white" />
        Categories
      </NavLink>
    </nav>
  );
}
