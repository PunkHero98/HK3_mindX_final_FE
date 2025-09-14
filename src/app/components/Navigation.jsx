import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme.js";
import { Sun, Moon } from "lucide-react";

export default function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 theme-transition">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/homepage"
            className="text-xl font-bold text-primary hover:text-primary/80 transition-colors"
          >
            School System
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/homepage"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/homepage")
                  ? "bg-primary text-primary-foreground"
                  : "text-card-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              Homepage
            </Link>

            <Link
              to="/login"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/login")
                  ? "bg-primary text-primary-foreground"
                  : "text-card-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              Login
            </Link>

            <Link
              to="/admin"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname.startsWith("/admin")
                  ? "bg-primary text-primary-foreground"
                  : "text-card-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              Admin
            </Link>
          </div>

          {/* Theme Toggle & Mobile Menu */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun /> : <Moon />}
            </button>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="p-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu (you can expand this with state management) */}
        <div className="md:hidden border-t border-border py-4">
          <div className="flex flex-col space-y-2">
            <Link
              to="/homepage"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/homepage")
                  ? "bg-primary text-primary-foreground"
                  : "text-card-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              Homepage
            </Link>

            <Link
              to="/login"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/login")
                  ? "bg-primary text-primary-foreground"
                  : "text-card-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              Login
            </Link>

            <Link
              to="/admin"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname.startsWith("/admin")
                  ? "bg-primary text-primary-foreground"
                  : "text-card-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
