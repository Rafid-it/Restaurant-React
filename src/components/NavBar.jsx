import React, { useState } from "react";
import { Link } from 'react-router-dom';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-primary text-white p-4 sticky top-0 z-10 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">FoodZone</h1>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex">
          <ul className="flex space-x-6">
            <li><Link to="/" className="hover:text-gray-300">Home</Link></li>
            <li><Link to="/DrinksMenu" className="hover:text-gray-300">Drinks Menu</Link></li>
            <li><Link to="/contact" className="hover:text-gray-300">Contact</Link></li>
            <li><Link to="/about" className="hover:text-gray-300">About</Link></li>
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden focus:outline-none" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <ul className="flex flex-col space-y-4 mt-4">
            <li><Link to="/" className="block py-2 hover:text-gray-300" onClick={toggleMenu}>Home</Link></li>
            <li><Link to="/DrinksMenu" className="block py-2 hover:text-gray-300" onClick={toggleMenu}>Drinks Menu</Link></li>
            <li><Link to="/contact" className="block py-2 hover:text-gray-300" onClick={toggleMenu}>Contact</Link></li>
            <li><Link to="/about" className="block py-2 hover:text-gray-300" onClick={toggleMenu}>About</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
















// import React from "react";
// import { Link } from 'react-router-dom';

// const NavBar = () => {
//   return (
//     <nav className="bg-primary text-white p-4 sticky top-0 z-10 shadow-md">
//       <div className="container mx-auto flex justify-between items-center">
//         <h1 className="text-2xl font-bold">FoodZone</h1>
//         <nav>
//           <ul className="flex space-x-6">
//             <li><Link to="/" className="hover:text-gray-600">Home</Link></li>
//             <li><Link to="/DrinksMenu" className="hover:text-gray-600">DrinksMenu</Link></li>
//            <li><Link to="/contact" className="hover:text-gray-600">Contact</Link></li>
//           <li><Link to="/about" className="hover:text-gray-600">About</Link></li>
//           </ul>
//         </nav>
//       </div>
//     </nav>
//   );
// }

// export default NavBar;