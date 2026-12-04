import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const currentPath = router.pathname;

  const linkClasses = (path) =>
    currentPath === path ? 'text-amber-500' : 'text-white hover:text-indigo-500';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center w-full bg-black px-5 py-10">
      {/* Logo */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 flex items-center h-12">
        <Image 
          src="/images/logo/pa.png" 
          width={100} 
          height={100} 
          alt="Logo" 
          className="h-full" 
        />
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex justify-center flex-grow">
        <Link href="/" className={`${linkClasses('/')} mx-4`}>Home</Link>
        <Link href="/about" className={`${linkClasses('/about')} mx-4`}>About Us</Link>
        <Link href="/showcase" className={`${linkClasses('/showcase')} mx-4`}>Showcase</Link>
        {/* <Link href="/services" className={`${linkClasses('/services')} mx-4`}>Services</Link> */}
        <Link href="/contact" className={`${linkClasses('/contact')} mx-4`}>Contact</Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center absolute right-4 top-1/2 transform -translate-y-1/2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-gradient-to-l from-indigo-950 via-black to-indigo-950 md:hidden flex flex-col items-center space-y-4 py-4">
          <Link href="/" className="text-white hover:text-blue-500">Home</Link>
          <Link href="/about" className="text-white hover:text-blue-500">About Us</Link>
          <Link href="/showcase" className="text-white hover:text-blue-500">Showcase</Link>
          <Link href="/services" className="text-white hover:text-blue-500">Services</Link>
          <Link href="/contact" className="text-white hover:text-blue-500">Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Nav;
