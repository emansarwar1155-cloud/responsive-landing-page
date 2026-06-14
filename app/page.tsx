"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="font-sans">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-xl font-bold text-blue-600">DevAgency</h1>

          <div className="hidden md:flex gap-6 text-gray-700 font-medium">
            <button onClick={() => scrollToSection("home")}>Home</button>
            <button onClick={() => scrollToSection("services")}>Services</button>
            <button onClick={() => scrollToSection("pricing")}>Pricing</button>
            <button onClick={() => scrollToSection("contact")}>Contact</button>
          </div>

          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t flex flex-col p-4 gap-3">
            <button onClick={() => scrollToSection("home")}>Home</button>
            <button onClick={() => scrollToSection("services")}>Services</button>
            <button onClick={() => scrollToSection("pricing")}>Pricing</button>
            <button onClick={() => scrollToSection("contact")}>Contact</button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 pt-24"
      >
        <h1 className="text-5xl font-bold mb-4">
          Build Modern Digital Experiences
        </h1>

        <p className="text-lg max-w-2xl mb-6">
          We design and develop modern responsive websites for businesses.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => scrollToSection("services")}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:scale-110 transition"
          >
            Explore Services
          </button>

          <button
            onClick={() => scrollToSection("pricing")}
            className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:scale-110 transition"
          >
            View Pricing
          </button>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {["Web Development","Mobile Apps","UI/UX Design","Backend","SEO","API Integration"].map((item, i) => (
            <div
              key={i}
              className="p-6 shadow-lg rounded-2xl border hover:-translate-y-2 transition"
            >
              <h3 className="text-xl font-bold mb-2">{item}</h3>
              <p>Professional {item.toLowerCase()} solutions for modern businesses.</p>
            </div>
          ))}

        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 bg-gray-100 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Pricing Plans</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* BASIC */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-700 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold">Basic</h3>
            <p className="text-gray-300 mb-4">For beginners</p>
            <p className="text-4xl font-bold mb-6">$9/mo</p>

            <ul className="space-y-2 mb-6 text-gray-200">
              <li>✔ 1 Website</li>
              <li>✔ Basic Support</li>
              <li>✔ Responsive Design</li>
            </ul>

            <button
              onClick={() => scrollToSection("contact")}
              className="w-full bg-white text-gray-900 py-2 rounded-lg font-semibold"
            >
              Choose Plan
            </button>
          </div>

          {/* STANDARD (FIXED HOVER) */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-900 text-white p-8 rounded-2xl shadow-2xl relative transform transition duration-300 hover:scale-110">

            <span className="absolute top-3 right-3 bg-yellow-400 text-black text-xs px-2 py-1 rounded">
              POPULAR
            </span>

            <h3 className="text-xl font-bold">Standard</h3>
            <p className="text-blue-100 mb-4">Best for business</p>

            <p className="text-4xl font-bold mb-6">$29/mo</p>

            <ul className="space-y-2 mb-6 text-blue-100">
              <li>✔ 3 Websites</li>
              <li>✔ Priority Support</li>
              <li>✔ SEO Optimization</li>
            </ul>

            <button
              onClick={() => scrollToSection("contact")}
              className="w-full bg-white text-blue-700 py-2 rounded-lg font-semibold"
            >
              Choose Plan
            </button>
          </div>

          {/* PREMIUM */}
          <div className="bg-gradient-to-br from-purple-700 to-pink-600 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold">Premium</h3>
            <p className="text-pink-100 mb-4">For enterprises</p>
            <p className="text-4xl font-bold mb-6">$49/mo</p>

            <ul className="space-y-2 mb-6 text-pink-100">
              <li>✔ Unlimited Websites</li>
              <li>✔ 24/7 Support</li>
              <li>✔ Advanced Analytics</li>
            </ul>

            <button
              onClick={() => scrollToSection("contact")}
              className="w-full bg-white text-pink-700 py-2 rounded-lg font-semibold"
            >
              Choose Plan
            </button>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">

          <div>
            <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
            <p>📧 emansarwar1155@gmail.com</p>
            <p>📞 +92 303 4872364</p>
            <p>📍 Pakistan</p>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message sent successfully 🚀");
              (e.target as HTMLFormElement).reset();
            }}
          >
            <input className="w-full p-3 border rounded-lg" placeholder="Name" />
            <input className="w-full p-3 border rounded-lg" placeholder="Email" />
            <textarea className="w-full p-3 border rounded-lg h-32" placeholder="Message"></textarea>

            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
              Send Message
            </button>
          </form>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-6">
        © 2026 DevAgency. All rights reserved.
      </footer>

    </main>
  );
}