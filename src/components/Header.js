import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/logo.jpeg" 
              alt="Advocacia Ielo" 
              className="h-16 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="#inicio" 
              className="text-[#6B1D3C] hover:text-[#8B2D4C] transition-colors font-medium"
            >
              Início
            </a>
            <a 
              href="#sobre" 
              className="text-[#6B1D3C] hover:text-[#8B2D4C] transition-colors font-medium"
            >
              Sobre
            </a>
            <a 
              href="#areas" 
              className="text-[#6B1D3C] hover:text-[#8B2D4C] transition-colors font-medium"
            >
              Áreas de Atuação
            </a>
            <a 
              href="#contato" 
              className="bg-[#6B1D3C] text-white px-6 py-2 rounded-lg hover:bg-[#8B2D4C] transition-colors font-medium"
            >
              Contato
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-[#6B1D3C] focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-3">
              <a 
                href="#inicio" 
                className="text-[#6B1D3C] hover:text-[#8B2D4C] transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </a>
              <a 
                href="#sobre" 
                className="text-[#6B1D3C] hover:text-[#8B2D4C] transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </a>
              <a 
                href="#areas" 
                className="text-[#6B1D3C] hover:text-[#8B2D4C] transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Áreas de Atuação
              </a>
              <a 
                href="#contato" 
                className="bg-[#6B1D3C] text-white px-6 py-2 rounded-lg hover:bg-[#8B2D4C] transition-colors font-medium text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;