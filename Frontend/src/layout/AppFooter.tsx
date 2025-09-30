import { Link, useLocation } from "react-router-dom";

type NavItems = {
  name: string;
  path?: string;
}

const navItems : NavItems[] = [
  {
    name: "Terms & Condition",
    path: ""
  },
  {
    name: "Privacy & Policy",
    path: ""
  },
  {
    name: "Desclaimer",
    path: ""
  },
  {
    name: "Refund Policy",
    path: ""
  }
]

export default function footer() {
  return (
    <footer className="w-full h-[10%] bg-white  text-gray-400 text-[15px] shadow border-t relative">
      <div className="h-[100%] flex items-center flex-col ">
        <div className="h-[50%] flex items-center  border-b">
          <span>© 2025 Proficient Law Junction all rights reserved.</span>
        </div>
        <div className="flex justify-center space-x-4 items-center h-[50%] ">
          <Link to={"terms-conditions"} className="hover:text-indigo-600">&#8226; Terms & Conditions</Link>
          <Link to={"privacy-policy"} className="hover:text-indigo-600">&#8226; Privacy & Policy</Link>
          <Link to={"disclaimer"} className="hover:text-indigo-600">&#8226; Disclaimer</Link>
          <Link to={"refund-policy"} className="hover:text-indigo-600">&#8226; Refund Policy</Link>
        </div>
      </div>
    </footer>
  )
}
