import React, { useState } from 'react';
import { Menu, X, Home as HomeIcon, Info, Mail, LayoutDashboard, User } from 'lucide-react';

interface NavigationProps {
  current: 'home' | 'dashboard' | 'about' | 'contact' | 'profile';
  onNavigate: (page: NavigationProps['current']) => void;
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ current, onNavigate, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navigationItems = [
    { key: 'home', label: 'Home', icon: HomeIcon },
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'about', label: 'About', icon: Info },
    { key: 'contact', label: 'Contact', icon: Mail },
  ] as const;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-blue-600">SimplerTechnologies</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = current === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => onNavigate(item.key)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen((o) => !o)}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-haspopup="true"
                aria-expanded={isProfileOpen}
              >
                <User className="w-5 h-5" />
              </button>
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-2 z-50">
                  <button
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    onClick={() => { onNavigate('profile'); setIsProfileOpen(false); }}
                  >
                    <User className="w-4 h-4" /> Profile
                  </button>
                  <div className="my-1 border-t" />
                  <button
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    onClick={onLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            {/* Profile quick button on mobile */}
            <button
              onClick={() => onNavigate('profile')}
              className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <User className="w-5 h-5" />
            </button>
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 border-t">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = current === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => { onNavigate(item.key); setIsMenuOpen(false); }}
                  className={`w-full text-left flex items-center space-x-3 ${
                    isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                  } hover:bg-white px-3 py-2 rounded-md text-base font-medium transition-colors duration-200`}
                >
                  <IconComponent className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div className="mt-2 pt-2 border-t">
              <button
                onClick={onLogout}
                className="w-full text-left px-3 py-2 text-base font-medium text-red-600 hover:bg-white rounded-md"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;