import React from 'react';
function DrinksMenu () {
const drinks = [
  { name: 'Mango Lassi', price: '£5.99', image: 'https://images.pexels.com/photos/14509267/pexels-photo-14509267.jpeg' },
  { name: 'Iced Coffee', price: '£4.50', image: 'https://images.pexels.com/photos/312420/pexels-photo-312420.jpeg' },
  { name: 'Fresh Orange Juice', price: '£6.00', image: 'https://images.pexels.com/photos/158053/fresh-orange-juice-squeezed-refreshing-citrus-158053.jpeg' },
  { name: 'Mint Mojito', price: '£7.50', image: 'https://images.pexels.com/photos/1200348/pexels-photo-1200348.jpeg' },
  { name: 'Berry Smoothie', price: '£6.99', image: 'https://images.pexels.com/photos/434295/pexels-photo-434295.jpeg' },
  { name: 'Strawberry Shake', price: '£8.99', image: 'https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg' },
];


  return (
    <section id="drinks" className="py-16 bg-gray-800">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Our Drinks Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {drinks.map((drink, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <img
                src={drink.image}
                alt={drink.name}
                className="w-full h-48 object-cover rounded-md transition-all duration-300 hover:rotate-6 hover:scale-110 mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800">{drink.name}</h3>
              <p className="text-gray-600">{drink.price}</p>
              <button className="mt-4 bg-primary text-black px-4 py-2 rounded hover:bg-gray-600">
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DrinksMenu;