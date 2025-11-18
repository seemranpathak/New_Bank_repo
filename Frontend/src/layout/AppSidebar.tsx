import { useCallback, useEffect, useRef, useState, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import PLJ_logo from '../icons/lawjunction-logo.png'
import PLJ_Icon from "../assets/PLJ-icon.png"
import { IoDocumentsOutline } from "react-icons/io5";
import { IoReceiptOutline } from "react-icons/io5";
import { TbUsers } from "react-icons/tb";
import { PiCalendarCheckDuotone } from "react-icons/pi";
import { VscFileSubmodule } from "react-icons/vsc";





// Assume these icons are imported from an icon library
import {
  ChevronDownIcon,
  GridIcon,
  HorizontaLDots,
} from "../icons";
import { useSidebar } from "../context/SidebarContext";
import { supabase } from "../supabase"; // adjust path if needed

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

const navItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: '/',
  },
  {
    icon: <TbUsers />,
    name: "Users",
    subItems: [
      { name: "Add New", path: "/add-new-user", pro: false },
      { name: "View Users", path: "/view-user", pro: false },
      { name: "Archived Users", path: "/view-archive", pro: false },
      { name: "Groups", path: "/groups", pro: false }
    ],
  },
  {
    icon: <IoDocumentsOutline />,
    name: "Leads",
    subItems: [
      { name: "Add New", path: "/add-new-lead", pro: false },
      { name: "View Leads", path: "/view-lead", pro: false },
    ],
  },
  {
    icon: <IoReceiptOutline />,
    name: "Billing",
    subItems: [
      { name: "Invoices", path: "/invoices", pro: false },
      { name: "Receipts", path: "/receipts", pro: false }
    ],
  },
  {
    icon: <PiCalendarCheckDuotone />,
    name: "Attendance",
    subItems: [
      { name: "Attendance Muster", path: "/attendance", pro: false },
      { name: "Attendance Calendar", path: "/calendar", pro: false },
      { name: "Salary Calculator", path: "/salary", pro: false },
      { name: "Payslips", path: "/user-payslip", pro: false },
    ],
  },
  {
    icon: <VscFileSubmodule />,
    name: "Reports",
    subItems: [
      { name: "Wallet Transactions", path: "/wallet-transactions", pro: false },
      { name: "MIS Reports", path: "/mis-reports", pro: false },
    ],
  },
];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();

  const [userType, setUserType] = useState<string | null>(null);
  const [openSubmenu, setOpenSubmenu] = useState<{ type: "main" | "others"; index: number } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  // Fetch usertype from Supabase
  useEffect(() => {
    const fetchUserType = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from("Users")
          .select("usertype")
          .eq("auth_id", user.id)
          .single();

        if (!error && data) {
          setUserType(data.usertype);
        } else {
          console.error("Error fetching usertype:", error);
        }
        // console.log("Current Supabase user ID:", user.id);
      }
    };
    // console.log("Fetched usertype from Supabase:", data.usertype);

    fetchUserType();
  }, []);

  // Compute menu items based on user type
const filteredNavItems = useMemo(() => {
  if (!userType) return [];

  const baseItems = navItems.map((item) => {
    if (item.name === "Users" && item.subItems) {
      // Filter out "View Archive" if not admin
      const filteredSubItems = item.subItems.filter((sub) => {
        if (sub.name === "View Archive" && userType.toLowerCase() !== "admin")
          return false;
        return true;
      });
      return { ...item, subItems: filteredSubItems };
    }
    return item;
  });

  switch (userType.toLowerCase()) {
    case "admin":
      return baseItems; // full access
    case "hod":
      return baseItems.map(
        (item) =>
          item.name === "Reports"
        ? {
            ...item,
            subItems: item.subItems?.filter(
              (sub) => sub.name === "MIS Reports"
            ),
          }
        : item
    );
    case "relationship-manager":
      return baseItems.filter(
        (item) =>
          item.name !== "Billing" &&
          item.name !== "Attendance" &&
          item.name !== "Reports"
      );
    case "field-officer":
      return baseItems.filter(
        (item) =>
          item.name !== "Users" &&
          item.name !== "Leads" &&
          item.name !== "Billing" &&
          item.name !== "Attendance" &&
          item.name !== "Reports"
      );
    default:
      return baseItems.filter(
        (item) =>
          item.name !== "Users" &&
          item.name !== "Billing" &&
          item.name !== "Attendance" &&
          item.name !== "Reports"
      );
}
}, [userType]);


  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const renderMenuItems = (items: NavItem[], menuType: "main" | "others") => (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group ${
                openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "menu-item-active"
                  : "menu-item-inactive"
              } cursor-pointer ${
                !isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
              }`}
            >
              <span
                className={`menu-item-icon-size  ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text">{nav.name}</span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownIcon
                  className={`ml-auto w-5 h-5 transition-transform duration-200 ${
                    openSubmenu?.type === menuType &&
                    openSubmenu?.index === index
                      ? "rotate-180 text-brand-500"
                      : ""
                  }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                to={nav.path}
                className={`menu-item group ${
                  isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    isActive(nav.path)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`${menuType}-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height:
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? `${subMenuHeight[`${menuType}-${index}`]}px`
                    : "0px",
              }}
            >
              <ul className="mt-2 space-y-1 ml-9">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    <Link
                      to={subItem.path}
                      className={`menu-dropdown-item ${
                        isActive(subItem.path)
                          ? "menu-dropdown-item-active"
                          : "menu-dropdown-item-inactive"
                      }`}
                    >
                      {subItem.name}
                      <span className="flex items-center gap-1 ml-auto">
                        {subItem.new && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge`}
                          >
                            new
                          </span>
                        )}
                        {subItem.pro && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge`}
                          >
                            pro
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link to="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <img
                className="dark:hidden pl-5"
                src={PLJ_logo}
                alt="Logo"
                width={225}
                height={40}
              />
              <img
                className="hidden dark:block pl-5"
                src={PLJ_logo}
                alt="Logo"
                width={225}
                height={40}
              />
            </>
          ) : (
            <img
              src={PLJ_Icon}
              alt="Logo"
              width={320}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  ""
                ) : (
                  <HorizontaLDots className="size-6" />
                )}
              </h2>
              {renderMenuItems(filteredNavItems, "main")}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;
