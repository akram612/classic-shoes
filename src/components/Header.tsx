import { Link, useLocation, useNavigate } from "react-router-dom";
import { CartDrawer } from "./CartDrawer";
import { Button } from "./ui/button";
import { Moon, Sun, Menu, X, User, LogIn } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "@/components/ui/theme-provider";

export const Header = () => {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const navigate = useNavigate();
  
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'New Arrivals', path: '/new-arrivals' },
    { name: 'On Sale', path: '/sale' },
    { name: 'Collection', path: '/collection' },
    { name: 'Contact', path: '/contact' },
  ];
  
  const handleNavClick = (path: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (path.startsWith('#')) {
      const element = document.getElementById(path.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <h1 className="text-2xl font-serif font-bold tracking-tight">Morinchi</h1>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4">
          {navItems.map((item) => (
            <a 
              key={item.path} 
              href={item.path}
              onClick={(e) => handleNavClick(item.path, e)}
              className="text-sm font-medium transition-colors hover:text-primary cursor-pointer"
            >
              {item.name}
            </a>
          ))}
          
          <div className="flex items-center gap-2 border-l border-border pl-4 ml-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-2 text-foreground hover:bg-accent"
              onClick={() => navigate('/login')}
            >
              <LogIn className="h-4 w-4" />
              <span>Login</span>
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2"
              onClick={() => navigate('/register')}
            >
              <User className="h-4 w-4" />
              <span>Register</span>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme}
              className="text-foreground hover:bg-accent"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>
            <CartDrawer />
          </div>
        </nav>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate('/login')}
            className="text-foreground"
            title="Login"
          >
            <LogIn className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme}
            className="text-foreground"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
          <CartDrawer />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t">
          <div className="container py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(item.path, e)}
                className="block py-2 text-sm font-medium hover:text-primary transition-colors cursor-pointer"
              >
                {item.name}
              </a>
            ))}
            <div className="pt-2 border-t border-border mt-2">
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full justify-start gap-2 mb-2"
                onClick={() => {
                  navigate('/login');
                  setMobileMenuOpen(false);
                }}
              >
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start gap-2"
                onClick={() => {
                  navigate('/register');
                  setMobileMenuOpen(false);
                }}
              >
                <User className="h-4 w-4" />
                <span>Create Account</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
