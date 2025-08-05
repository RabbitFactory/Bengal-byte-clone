import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        bg-white text-black max-w-7xl mx-auto px-6 py-4
        flex justify-between items-center rounded-b-3xl
        ${isScrolled ? 'mt-0 rounded-none shadow-md' : 'mt-10 rounded-t-3xl'}
      `}
    >
      <div className="text-lg font-bold">Main Logo Here</div>
      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/help">Help</Link>
      </div>
    </div>
  );
};

export default Navbar;
