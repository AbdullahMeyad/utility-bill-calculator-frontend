import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/button';

interface NavbarProps {
  isAdmin: boolean;
  setIsAdmin: (admin: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isAdmin, setIsAdmin }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="border-b">
      <div className="container flex h-16 items-center justify-between px-4">
        <div 
          className="text-xl font-bold cursor-pointer"
          onClick={() => {
            setIsAdmin(false);
            navigate('/');
          }}
        >
          Utility Bill Calculator
        </div>
        
        <nav className="flex items-center space-x-2">
          <Button
            variant={location.pathname === '/' ? "default" : "ghost"}
            onClick={() => {
              setIsAdmin(false);
              navigate('/');
            }}
          >
            User Panel
          </Button>
          <Button
            variant={location.pathname === '/admin' ? "default" : "ghost"}
            onClick={() => {
              setIsAdmin(true);
              navigate('/admin');
            }}
          >
            Admin Panel
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
