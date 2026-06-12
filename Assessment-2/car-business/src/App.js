import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CarList from "./components/CarList";
import Footer from "./components/Footer";

function App() {
  const [search, setSearch] = useState("");

  const cars = [
    {
      id: 1,
      name: "McLaren 720S",
      price: "₹42,00,000",
      type: "Sports",
      image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=900",
    },
    {
      id: 2,
      name: "Ford Mustang Shelby GT350",
      price: "₹15,50,000",
      type: "Muscle",
      image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900",
    },
    {
      id: 3,
      name: "Ford Expedition",
      price: "₹18,00,000",
      type: "Off Road",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900",
    },
    {
      id: 4,
      name: "Porsche Panamera",
      price: "₹13,75,000",
      type: "Sedan",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900",
    },
    {
      id: 5,
      name: "BMW M5",
      price: "₹95,00,000",
      type: "Luxury",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900",
    },
    {
      id: 6,
      name: "Chevrolet Camaro",
      price: "₹8,50,000",
      type: "Hatchback",
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900",
    },
  ];

  const filteredCars = cars.filter((car) =>
    car.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header />

      <section id="home">
        <Hero search={search} setSearch={setSearch} />
      </section>

      <section id="cars">
        <CarList cars={filteredCars} />
      </section>

      <section id="about" className="about">
        <h2>About Us</h2>
        <p>
          Welcome to <strong>DreamCars</strong>, your trusted destination for
          discovering premium, luxury, sports, and family vehicles. Our
          platform is designed to make car searching simple, fast, and
          enjoyable by connecting buyers with their dream vehicles.
        </p><br></br>

        <p>
          Whether you're looking for a powerful sports car, a reliable SUV,
          or a luxury sedan, DreamCars offers a curated collection of vehicles
          with detailed specifications, pricing information, and high-quality
          images to help you make informed decisions.
        </p><br></br>

        <p>
          Our mission is to provide a seamless digital car-buying experience
          through modern technology, intuitive search features, and
          transparent information. We are committed to helping customers find
          the perfect car that matches their lifestyle and budget.
        </p><br></br>
        <p>
          We help customers find stylish, powerful, and premium cars with an
          easy search experience.
        </p><br></br>
      </section>

      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p>Email: Dreamcarsa@gmail.com</p>
        <p>Phone: +91 98765 43210</p>
      </section>

      <Footer />
    </>
  );
}

export default App;