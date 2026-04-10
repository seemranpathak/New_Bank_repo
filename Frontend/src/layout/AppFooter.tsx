
// import { NavLink } from "react-router-dom";

export default function footer() {

  return (
    <footer className="card-theme dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700">
      <div className="h-[100%] flex items-center flex-col ">
        <div className="h-[50%] flex items-center  border-b">
          <span>© 2025 Proficient Law Junction all rights reserved.</span>
        </div>
        <div className="flex justify-center space-x-4 items-center h-[50%] ">
          {/* <NavLink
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
            to="refund-policy"
            className={({ isActive }) =>
            isActive ? "text-indigo-600 underline underline-offset-4" : "hover:text-indigo-600"
          }>
            &#8226; Refund Policy
          </NavLink> */}
          <a rel="noopener noreferrer" href="https://merchant.razorpay.com/policy/ROA8TgIChCnsw7/terms" target="_blank">&#8226; Terms & Conditions</a>
          <a rel="noopener noreferrer"  href="https://merchant.razorpay.com/policy/ROA8TgIChCnsw7/refund" target="_blank">&#8226; Cancellation and Refund Policy</a>
          <a rel="noopener noreferrer"  href="https://merchant.razorpay.com/policy/ROA8TgIChCnsw7/shipping" target="_blank">&#8226; Shipping and Delivery Policy</a>
        </div>
      </div>
    </footer>
  )
}
