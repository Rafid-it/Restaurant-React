import React from 'react';

const Footer = () => {
  return (
    <footer className=" bg-black text-white py-8 mt-12">
      <div className="container mx-auto text-center font-semibold">
        <p>&copy; 1995 FoodZone. All rights reserved.</p>
        <div className="mt-4">
          <a href="#privacy" className="text-white mx-2 hover:text-gray-600 font-semibold">Privacy Policy</a>
          <a href="#terms" className="text-white mx-2 hover:text-gray-600 font-semibold">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;