import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar";
import AppFooter from "./AppFooter";

const LayoutContent: React.FC = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  return (
   <div className="min-h-screen card-theme dark:bg-gray-900 text-theme dark:text-white">
      {/* Sidebar */}
      <div>
        <AppSidebar />
        <Backdrop />
      </div>

      {/* Main content */}
      <div
        className={`flex-1 transition-all duration-300 ease-in-out ${
          isExpanded || isHovered ? "lg:ml-[290px]" : "lg:ml-[90px]"
        } ${isMobileOpen ? "ml-0" : ""} overflow-x-hidden`}
      >
        <AppHeader />

        {/* Page container */}
        <div className="mx-auto max-w-[100%] min-h-[100vh] overflow-x-hidden">
          <div className="md:p-6 pb-[600px] min-h-[100vh] card-theme dark:bg-gray-900">
            {/* Outlet content */}
            <Outlet />
          </div>
          <AppFooter />
        </div>
      </div>
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default AppLayout;
