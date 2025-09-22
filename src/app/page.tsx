import React from "react";

const TuckShopPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-teal-50 to-blue-100 text-gray-900">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white px-6 md:px-16 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
        <h1 className="text-2xl font-bold">🥤 Hassan Tuck Shop</h1>
        <ul className="flex gap-6 text-lg font-medium">
          <li>
            <a href="#snacks" className="hover:text-teal-200 transition">Snacks</a>
          </li>
          <li>
            <a href="#drinks" className="hover:text-teal-200 transition">Drinks</a>
          </li>
          <li>
            <a href="#fastfood" className="hover:text-teal-200 transition">Fast Food</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-teal-200 transition">Contact</a>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="text-center py-20 bg-gradient-to-r from-blue-500 to-teal-400 text-white">
        <h2 className="text-5xl font-extrabold mb-4">Welcome to Hassan Tuck Shop</h2>
        <p className="text-lg max-w-2xl mx-auto">
          Your one-stop shop for tasty snacks, refreshing drinks, and quick bites!  
          Perfect for school breaks, college hangouts, or just a craving moment.
        </p>
      </header>

      {/* Snacks Section */}
      <section id="snacks" className="px-6 md:px-16 py-16">
        <h3 className="text-3xl font-bold text-blue-600 mb-10 text-center">🍟 Snacks</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { name: "Chips Pack", desc: "Crispy potato chips with rich flavor.", price: "Rs. 50" },
            { name: "Popcorn", desc: "Buttery popcorn freshly made.", price: "Rs. 80" },
            { name: "Chocolate Bar", desc: "Sweet and creamy chocolate treat.", price: "Rs. 100" },
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 transition">
              <img
                src="https://via.placeholder.com/400x250"
                alt={item.name}
                className="rounded-xl mb-6 w-full"
              />
              <h4 className="text-2xl font-semibold text-blue-600">{item.name}</h4>
              <p className="text-gray-600 mb-4">{item.desc}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">{item.price}</span>
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-500 transition">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Drinks Section */}
      <section id="drinks" className="px-6 md:px-16 py-16 bg-teal-50">
        <h3 className="text-3xl font-bold text-blue-600 mb-10 text-center">🥤 Drinks</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { name: "Cold Drink", desc: "Chilled soft drink to refresh you.", price: "Rs. 120" },
            { name: "Fresh Juice", desc: "Natural fruit juice full of vitamins.", price: "Rs. 150" },
            { name: "Iced Coffee", desc: "Cool and creamy coffee treat.", price: "Rs. 180" },
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 transition">
              <img
                src="https://via.placeholder.com/400x250"
                alt={item.name}
                className="rounded-xl mb-6 w-full"
              />
              <h4 className="text-2xl font-semibold text-blue-600">{item.name}</h4>
              <p className="text-gray-600 mb-4">{item.desc}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">{item.price}</span>
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-500 transition">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fast Food Section */}
      <section id="fastfood" className="px-6 md:px-16 py-16">
        <h3 className="text-3xl font-bold text-blue-600 mb-10 text-center">🍔 Fast Food</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { name: "Mini Burger", desc: "Juicy patty with fresh veggies.", price: "Rs. 200" },
            { name: "Pizza Slice", desc: "Cheesy slice topped with goodness.", price: "Rs. 250" },
            { name: "Sandwich", desc: "Healthy and tasty sandwich.", price: "Rs. 150" },
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 transition">
              <img
                src="https://via.placeholder.com/400x250"
                alt={item.name}
                className="rounded-xl mb-6 w-full"
              />
              <h4 className="text-2xl font-semibold text-blue-600">{item.name}</h4>
              <p className="text-gray-600 mb-4">{item.desc}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">{item.price}</span>
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-500 transition">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 md:px-16 py-20 bg-blue-600 text-white text-center">
        <h3 className="text-3xl font-bold mb-6">📞 Contact Us</h3>
        <p className="mb-8 max-w-xl mx-auto">
          Got a question or want to place a bulk order? Reach out to us anytime!
        </p>
        <form className="max-w-lg mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg text-gray-900"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg text-gray-900"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg text-gray-900"
            rows={4}
          ></textarea>
          <button className="bg-teal-400 text-gray-900 font-bold px-6 py-3 rounded-lg hover:bg-teal-300 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6">
        © {new Date().getFullYear()} Hassan Tuck Shop — All Rights Reserved.
      </footer>
    </div>
  );
};

export default TuckShopPage;
