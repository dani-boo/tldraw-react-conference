import { Outlet, Link, useLocation } from "react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Root() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation */}
      <nav className="bg-neutral-900 text-white py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
            <span className="text-lg font-medium">React.js Conf</span>
            <span className="text-xs md:text-sm text-neutral-400">January 28 & 29, Facebook HQ, CA</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                location.pathname === "/" 
                  ? "text-white" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              SCHEDULE & VIDEOS
            </Link>
            <Link
              to="/venue"
              className={`text-sm font-medium transition-colors ${
                location.pathname === "/venue" 
                  ? "text-white" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              VENUE
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4 border-t border-neutral-800 pt-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-medium transition-colors ${
                location.pathname === "/" 
                  ? "text-white" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              SCHEDULE & VIDEOS
            </Link>
            <Link
              to="/venue"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-medium transition-colors ${
                location.pathname === "/venue" 
                  ? "text-white" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              VENUE
            </Link>
          </div>
        )}
      </nav>
      
      {/* Page Content */}
      <Outlet />
    </div>
  );
}