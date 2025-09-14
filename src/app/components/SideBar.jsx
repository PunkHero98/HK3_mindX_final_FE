import { Link, useLocation } from "react-router-dom";
import {
  Users,
  BookOpen,
  GraduationCap,
  Calendar,
  Settings,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  FileText,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSidebar } from "../../hooks/useSidebar.js";

const menuItems = [
  {
    title: "Dashboard",
    icon: BarChart3,
    path: "/admin",
    exact: true,
  },
  {
    title: "Teachers",
    icon: Users,
    path: "/admin/teachers",
  },
  {
    title: "Students",
    icon: GraduationCap,
    path: "/admin/students",
  },
  {
    title: "Courses",
    icon: BookOpen,
    path: "/admin/courses",
  },
  {
    title: "Schedule",
    icon: Calendar,
    path: "/admin/schedule",
  },
  {
    title: "Reports",
    icon: FileText,
    path: "/admin/reports",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/admin/settings",
  },
];

export default function SideBar() {
  const { isCollapsed, toggleSidebar } = useSidebar();
  const location = useLocation();

  const isActive = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <motion.div
      animate={{
        width: isCollapsed ? 64 : 256, // 4rem = 64px, 16rem = 256px
      }}
      transition={{
        duration: 0.3,
        ease: [0.4, 0.0, 0.2, 1], // Custom easing curve
      }}
      className="h-[calc(100vh-4rem)] bg-sidebar border-r border-sidebar-border flex flex-col sticky top-16 left-0 z-40"
    >
      {/* Header with toggle button */}
      <div
        className={`flex items-center p-4 border-b border-sidebar-border ${
          isCollapsed ? "justify-center" : "justify-between"
        }`}
      >
        {!isCollapsed && (
          <h2 className="text-lg font-semibold text-sidebar-foreground">
            Admin Panel
          </h2>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path, item.exact);

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`
                    flex items-center px-3 py-2 rounded-md text-sm font-medium
                    transition-colors group
                    ${isCollapsed ? "justify-center" : "gap-3"}
                    ${
                      active
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }
                  `}
                  title={isCollapsed ? item.title : undefined}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  {!isCollapsed && (
                    <span className="truncate">{item.title}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Section */}
      <div
        className={`p-4 border-t border-sidebar-border ${
          isCollapsed ? "flex justify-center" : "flex items-center gap-3"
        }`}
      >
        {/* Avatar */}
        <div
          className={`${
            isCollapsed ? "w-8 h-8" : "w-10 h-10"
          } rounded-full bg-sidebar-primary flex items-center justify-center transition-all duration-300`}
        >
          <span
            className={`${
              isCollapsed ? "text-xs" : "text-sm"
            } font-semibold text-sidebar-primary-foreground`}
          >
            A
          </span>
        </div>

        {/* User Info */}
        {!isCollapsed && (
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-sidebar-foreground truncate">
              Admin User
            </div>
            <div className="text-xs text-muted-foreground truncate">
              admin@school.com
            </div>
          </div>
        )}

        {/* Settings/Logout when expanded */}
        {!isCollapsed && (
          <button
            className="p-1 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            title="User Settings"
          >
            <Settings className="h-4 w-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
