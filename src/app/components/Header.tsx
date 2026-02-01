import { ShoppingCart, User, Search, Fish } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export function Header({ cartItemCount = 0, onCartClick, searchQuery = '', onSearchChange }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const handleAdminClick = () => {
    navigate('/admin');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-3 border-b">
          <div className="flex items-center gap-2">
            <Fish className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-blue-600">Ocean Fresh</h1>
              <p className="text-xs text-gray-600">Premium Fish Market</p>
            </div>
          </div>

          {/* Search Bar */}
          {!isAdminRoute && (
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search for fresh fish, dry fish..."
                  className="pl-10 w-full"
                  value={searchQuery}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-4">
            {!isAdminRoute && (
              <>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="hidden md:flex"
                  onClick={handleAdminClick}
                  title="Admin Login"
                >
                  <User className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  onClick={onCartClick}
                >
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 py-4">
          <a href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">
            Home
          </a>
          <a href="#fresh-fish" className="text-sm font-medium hover:text-blue-600 transition-colors">
            Fresh Fish
          </a>
          <a href="#dry-fish" className="text-sm font-medium hover:text-blue-600 transition-colors">
            Dry Fish
          </a>
          <a href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">
            Special Offers
          </a>
          <a href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">
            About Us
          </a>
          <a href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">
            Contact
          </a>
        </nav>

        {/* Mobile Search */}
        {!isAdminRoute && (
          <div className="md:hidden py-3">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-10 w-full"
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
