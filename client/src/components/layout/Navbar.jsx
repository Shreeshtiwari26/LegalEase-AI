import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Scale, Menu, X, LayoutDashboard, Upload, History, User, LogOut } from "lucide-react";
import useAuth from "../../hooks/useAuth.js";
import { getInitials } from "../../utils/formatters.js";

const navLinks = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Upload", to: "/upload", icon: Upload },
  { label: "History", to: "/history", icon: History },
];

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-surface-border bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2">
          <div className="rounded-xl bg-brand-600/20 p-2">
            <Scale className="h-5 w-5 text-brand-400" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">LegalEase AI</span>
        </Link>

        {isAuthenticated ? (
          <>
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    location.pathname === link.to
                      ? "bg-brand-600/15 text-brand-400"
                      : "text-slate-400 hover:bg-surface-card hover:text-slate-100"
                  }`}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <Link to="/profile" className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-surface-card">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: user?.avatarColor || "#6366f1" }}
                >
                  {getInitials(user?.name)}
                </div>
                <span className="text-sm font-medium text-slate-200">{user?.name?.split(" ")[0]}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-surface-card hover:text-red-400"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>

            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="h-6 w-6 text-slate-200" /> : <Menu className="h-6 w-6 text-slate-200" />}
            </button>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-secondary">Sign In</Link>
            <Link to="/register" className="btn-primary">Get Started</Link>
          </div>
        )}
      </div>

      {isAuthenticated && menuOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="border-t border-surface-border bg-surface md:hidden"
        >
          <div className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-surface-card"
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
            <Link to="/profile" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-surface-card">
              <User className="h-4 w-4" /> Profile
            </Link>
            <button onClick={handleLogout} className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-red-400 hover:bg-surface-card">
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
