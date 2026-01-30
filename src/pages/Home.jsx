import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Gallery from '../components/Gallery';
import Clients from '../components/Clients';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Projects />
      <Gallery />
      <Clients />
      <Testimonials />
      <ContactForm />
      <Newsletter />
      <Footer />
    </>
  );
};

export default Home;
