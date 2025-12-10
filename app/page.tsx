"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, ChevronDown, User, Settings, HelpCircle, LogOut } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/", description: "Welcome to WebAppSuite" },
  { 
    name: "Services", 
    href: "/services", 
    description: "Explore our solutions",
    submenu: [
      { name: "Web Development", href: "/services/web-dev" },
      { name: "Mobile Apps", href: "/services/mobile" },
      { name: "Cloud Solutions", href: "/services/cloud" },
      { name: "Consulting", href: "/services/consulting" }
    ]
  },
  { 
    name: "Pricing", 
    href: "/pricing", 
    description: "Flexible plans for everyone" 
  },
  { 
    name: "About", 
    href: "/about", 
    description: "Our story and mission" 
  },
  { 
    name: "Contact", 
    href: "/contact", 
    description: "Get in touch with us" 
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <header 
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-100" 
          : "bg-gradient-to-r from-blue-600 to-indigo-700"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO */}
          <Link 
            href="/" 
            className="flex items-center space-x-3 group"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              scrolled 
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md" 
                : "bg-white/20 backdrop-blur-sm"
            }`}>
              <span className={`font-bold text-lg ${
                scrolled ? "text-white" : "text-white"
              }`}>W</span>
            </div>
            <span className={`text-2xl font-bold tracking-tight transition-colors ${
              scrolled ? "text-gray-900" : "text-white"
            } group-hover:text-blue-600`}>
              WebAppSuite
            </span>
          </Link>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div 
                key={link.name}
                className="relative group"
                onMouseEnter={() => setActiveSubmenu(link.name)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center space-x-1 py-2 text-sm font-medium transition-all duration-300 ${
                    scrolled 
                      ? "text-gray-700 hover:text-blue-600" 
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.submenu && (
                    <ChevronDown 
                      size={16} 
                      className={`transition-transform duration-300 ${
                        activeSubmenu === link.name ? "rotate-180" : ""
                      }`} 
                    />
                  )}
                </Link>

                {/* Submenu Dropdown */}
                {link.submenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ 
                      opacity: activeSubmenu === link.name ? 1 : 0, 
                      y: activeSubmenu === link.name ? 0 : 10 
                    }}
                    className={`absolute top-full left-0 mt-2 w-64 rounded-xl shadow-2xl border ${
                      scrolled ? "bg-white border-gray-100" : "bg-white/95 backdrop-blur-xl border-white/20"
                    }`}
                  >
                    <div className="p-4">
                      <p className={`text-sm font-medium ${
                        scrolled ? "text-gray-900" : "text-gray-700"
                      }`}>
                        {link.description}
                      </p>
                      <div className="mt-3 space-y-2">
                        {link.submenu.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className={`block py-2 px-3 rounded-lg text-sm transition-all duration-300 ${
                              scrolled 
                                ? "text-gray-600 hover:text-blue-600 hover:bg-blue-50" 
                                : "text-gray-700 hover:text-blue-600 hover:bg-white/50"
                            }`}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/login"
              className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${
                scrolled
                  ? "text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  : "text-white hover:bg-white/20 backdrop-blur-sm"
              }`}
            >
              Sign In
            </Link>
            <Link
              href="/get-started"
              className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Get Started
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={toggleMenu}
            className={`lg:hidden p-2 rounded-lg transition-all duration-300 ${
              scrolled 
                ? "text-gray-700 hover:bg-gray-100" 
                : "text-white hover:bg-white/20"
            }`}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={toggleMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Drawer */}
            <motion.div
              className="fixed top-0 right-0 h-full w-80 max-w-full bg-white/95 backdrop-blur-xl z-50 shadow-2xl border-l border-gray-100 flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">W</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">WebAppSuite</span>
                </div>
                <button 
                  onClick={toggleMenu}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X size={24} className="text-gray-600" />
                </button>
              </div>

              {/* Navigation */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-6">
                  {navLinks.map((link) => (
                    <div key={link.name}>
                      <Link
                        href={link.href}
                        onClick={toggleMenu}
                        className="block py-3 text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                      >
                        {link.name}
                      </Link>
                      
                      {link.submenu && (
                        <div className="ml-4 mt-2 space-y-2">
                          {link.submenu.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              onClick={toggleMenu}
                              className="block py-2 text-gray-600 hover:text-blue-600 transition-colors"
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Mobile Actions */}
                <div className="mt-12 space-y-4">
                  <Link
                    href="/login"
                    onClick={toggleMenu}
                    className="block w-full py-3 px-4 text-center bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/get-started"
                    onClick={toggleMenu}
                    className="block w-full py-3 px-4 text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    Get Started Free
                  </Link>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-gray-100">
                <div className="text-center text-sm text-gray-500">
                  <p>Ready to transform your business?</p>
                  <p className="mt-1 font-medium text-gray-700">Contact us today!</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}