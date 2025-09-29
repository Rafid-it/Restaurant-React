function FoodItems() {
  const foods = [
  { name: 'Fried Fish ', price: '£25', image: 'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg' },
  { name: 'Fried Chicken',price: '£16', image: 'https://images.pexels.com/photos/12118977/pexels-photo-12118977.jpeg' },
  { name: 'Fried Rice', price: '£50', image: 'https://images.pexels.com/photos/9148224/pexels-photo-9148224.jpeg' },
  { name: "Pasta Primavera",price:'£38.99', image: "https://images.pexels.com/photos/33143866/pexels-photo-33143866.jpeg" },
  { name: "Grilled Salmon",price: '£34.99', image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2" },
  { name: "Steak Frites", price: '£29.99', image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },
    
  ];

  return (
    <section id="foods" className="py-16">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold  text-white text-center mb-12">Our Foods Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {foods.map((foods, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
              <img src={foods.image} alt={foods.name} className="w-full h-48 object-cover rounded-md transition-all duration-300 hover:rotate-6 , hover:scale-110 mb-4 " />
              <h3 className="text-xl font-semibold">{foods.name}</h3>
              <p className="text-gray-600">{foods.price}</p>
              <button className="mt-4 bg-primary text-black px-4 py-2 rounded hover:bg-gray-600">
                 Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FoodItems ;