
import { NavLink } from "react-router-dom";

export default function footer() {

  return (
    <footer className="w-full h-[10%] bg-white  text-gray-400 text-[15px] shadow border-t relative">
      <div className="h-[100%] flex items-center flex-col ">
        <div className="h-[50%] flex items-center  border-b">
          <span>© 2025 Proficient Law Junction all rights reserved.</span>
        </div>
        <div className="flex justify-center space-x-4 items-center h-[50%] ">
          <NavLink
            to="terms-conditions"
            className={({ isActive }) =>
            isActive ? "text-indigo-600 underline underline-offset-4" : "hover:text-indigo-600"
          }>
            &#8226; Terms & Conditions
          </NavLink>
          <NavLink
            to="privacy-policy"
            className={({ isActive }) =>
            isActive ? "text-indigo-600 underline underline-offset-4" : "hover:text-indigo-600"
          }>
            &#8226; Privacy & Policy
          </NavLink>
          <NavLink
            to="disclaimer"
            className={({ isActive }) =>
            isActive ? "text-indigo-600 underline underline-offset-4" : "hover:text-indigo-600"
          }>
            &#8226; Disclaimer
          </NavLink>
          <NavLink
            to="refund-policy"
            className={({ isActive }) =>
            isActive ? "text-indigo-600 underline underline-offset-4" : "hover:text-indigo-600"
          }>
            &#8226; Refund Policy
          </NavLink>
        </div>
      </div>
    </footer>
  )
}
