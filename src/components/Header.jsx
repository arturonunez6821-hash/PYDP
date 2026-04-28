import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/sementales', label: 'Sementales' },
    { path: '/yeguas', label: 'Yeguas' },
    { path: '/hijos', label: 'Hijos' },
    { path: '/ventas', label: 'Ventas' },
    { path: '/sobre-pre', label: 'Sobre PRE' },
    { path: '/historia', label: 'Historia' },
    { path: '/servicios', label: 'Servicios' },
    { path: '/contacto', label: 'Contacto' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-secondary text-secondary-foreground border-b border-primary/20 shadow-md">
      <nav className="container-custom py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="text-2xl md:text-3xl font-bold text-primary tracking-wide group-hover:text-primary/80 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
              Yeguada de Plata
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs xl:text-sm font-medium uppercase tracking-wider transition-all duration-300 relative py-2 ${
                  isActive(link.path)
                    ? 'text-primary'
                    : 'text-white/70 hover:text-primary'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <motion.span 
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" 
                  />
                )}
              </Link>
            ))}
            
            <a 
              href="https://wa.me/34123456789" 
              target="_blank" 
              rel="noopener noreferrer"
              className="ml-2"
            >
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-full px-4 xl:px-6">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-primary hover:bg-primary/10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-primary/20 mt-4"
            >
              <div className="flex flex-col gap-4 py-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-sm font-medium uppercase tracking-wider transition-all duration-200 px-2 py-1 ${
                      isActive(link.path)
                        ? 'text-primary border-l-2 border-primary'
                        : 'text-white/70 hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <a 
                  href="https://wa.me/34123456789" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-2"
                >
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Contactar por WhatsApp
                  </Button>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

export default Header;