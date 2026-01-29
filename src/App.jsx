import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const products = [
    {
      name: "Velvet Lipstick",
      description: "Classic rich color with a vintage matte finish.",
      img: "https://bbabysuleman.com/cdn/shop/files/SCARLET.jpg?v=1755094609&width=416",
    },
    {
      name: "Silk Foundation",
      description: "Flawless coverage in muted, timeless shades.",
      img: "https://www.glam.com/img/gallery/apply-concealer-under-your-foundation-to-better-cover-dark-spots/intro-1692894780.jpg",
    },
    {
      name: "Glow Eyeshadow Palette",
      description: "Warm tones inspired by retro glamour.",
      img: "https://www.kikocosmetics.com/_next/image?url=https%3A%2F%2Fassets.joqhl8w6.on-eva.io%2Fblob%2Fd3998ba6-045f-463e-046b-6c44f6d606c9&q=80&w=3840&av=v1",
    },
  ];

  const testimonials = [
    {
      name: "Emma L.",
      text: "Feels like vintage luxury. Absolutely love it!",
    },
    {
      name: "Sophia M.",
      text: "Elegant colors and textures, very timeless.",
    },
    {
      name: "Ava K.",
      text: "Brings back classic beauty vibes. My favorite brand!",
    },
  ];

  return (
    <div className="font-serif text-gray-800">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-orange-200/80 shadow z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-rose-800">Rose & Rouge</h1>
          <ul className="flex space-x-6 text-brown-700 font-medium">
            <li>
              <a href="#home" className="hover:text-rose-600 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-rose-600 transition">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-rose-600 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-rose-600 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="pt-24 min-h-screen flex items-center bg-gradient-to-r from-rose-50 via-orange-200 to-orange-100"
      >
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-rose-800">
              Rose & Rouge
            </h1>
            <p className="text-lg mb-6 text-brown-700">
              Rediscover classic makeup shades and textures with a
              vintage-inspired collection. Elegance, warmth, and nostalgia in
              every product.
            </p>
            <button className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 rounded-lg shadow transition">
              Shop Now
            </button>
          </div>
          <img
            src="https://t4.ftcdn.net/jpg/02/73/55/33/360_F_273553300_sBBxIPpLSn5iC5vC8FwzFh6BJDKvUeaC.jpg"
            alt="Vintage Makeup"
            className="rounded-xl shadow-lg"
            data-aos="fade-left"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-orange-200 ">
        <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
          <h2 className="text-4xl font-bold mb-6 text-orange-950">About Us</h2>
          <p className="text-lg text-brown-700">
            Rose & Rouge is a vintage-inspired makeup brand that celebrates
            timeless beauty. We focus on muted, elegant shades, luxurious
            textures, and eco-friendly packaging. Every product is crafted to
            make you feel classic and confident.
          </p>
        </div>
      </section>

      {/* SERVICES / PRODUCTS */}
      <section id="services" className="py-24 bg-orange-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="text-4xl font-bold text-center mb-12 text-brown-800"
            data-aos="fade-down"
          >
            Our Services
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-rose-50 rounded-xl p-6 text-center shadow-md hover:shadow-lg transition"
                data-aos="zoom-in"
              >
                <img
                  src={product.img}
                  alt={product.name}
                  className="h-48 w-full object-cover rounded-lg mb-4 border border-brown-200"
                />
                <h3 className="text-xl font-semibold mb-2 text-brown-800">
                  {product.name}
                </h3>
                <p className="text-sm mb-4 text-brown-700">
                  {product.description}
                </p>
                <button className="text-rose-600 font-medium hover:underline">
                  View Product
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="text-4xl font-bold text-center mb-12 text-brown-800"
            data-aos="fade-up"
          >
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-yellow-50 p-6 rounded-xl shadow hover:shadow-lg transition"
                data-aos="flip-left"
              >
                <p className="mb-4 text-brown-700 italic">
                  “{testimonial.text}”
                </p>
                <h4 className="font-semibold text-brown-800">
                  {testimonial.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-orange-200 text-center">
        <div className="max-w-4xl mx-auto px-6" data-aos="fade-up">
          <h2 className="text-4xl font-bold mb-6 text-rose-800">Contact Us</h2>
          <p className="text-brown-700 text-lg mb-2">
            Email:{" "}
            <a
              href="mailto:info@roseandrouge.com"
              className="underline hover:text-rose-600"
            >
              info@roseandrouge.com
            </a>
          </p>
          <p className="text-brown-700 text-lg">
            Phone:{" "}
            <a href="tel:+1234567890" className="underline hover:text-rose-600">
              +1 234 567 890
            </a>
          </p>
        </div>
        {/* FOOTER */}
        <footer className="mt-10 bg-brown-900 text-stone-600 text-center">
          <p>© 2026 Rose & Rouge. All rights reserved.</p>
        </footer>
      </section>
    </div>
  );
}
