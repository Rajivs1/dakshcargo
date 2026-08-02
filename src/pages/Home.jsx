import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import ProcessTimeline from '../components/ProcessTimeline';
import PriceEstimator from '../components/PriceEstimator';
import TestimonialsSection from '../components/TestimonialsSection';
import GallerySection from '../components/GallerySection';
import BlogsSection from '../components/BlogsSection';
import FAQSection from '../components/FAQSection';

const Home = () => (
  <>
    <Helmet>
      <title>Daksh Cargo Packers & Movers | Safe & Reliable Moving Across India</title>
      <meta name="description" content="Daksh Cargo Packers & Movers — India's trusted relocation experts. Home shifting, office relocation, car transport across 50+ cities. Get a free quote today." />
      <meta property="og:title" content="Daksh Cargo Packers & Movers" />
      <meta property="og:description" content="Safe & Reliable Packers and Movers Across India. Professional Home Shifting, Office Relocation, Car Transport." />
      <meta property="og:type" content="website" />
      <link rel="canonical" href="https://dakshcargo.in/" />
    </Helmet>

    <HeroSection />
    <ServicesSection />
    <WhyChooseUs />
    <ProcessTimeline />
    <PriceEstimator />
    <TestimonialsSection />
    <GallerySection limit={8} />
    <BlogsSection limit={3} />
    <FAQSection />
  </>
);

export default Home;
