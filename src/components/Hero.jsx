import React from 'react';

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center py-20 h-[55rem] bg-[url('https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg')]"
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto text-center relative z-10 text-white">
        <h2 className="text-4xl font-bold mb-4">Welcome,To Our Restaurant</h2>
        <p className="text-xl mb-8">Hopefully,You Enjoy  Our foods.</p>
        <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;


















