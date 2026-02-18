import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedCars from './components/FeaturedCars';
import WhyChooseUs from './components/WhyChooseUs';
import LatestReviews from './components/LatestReviews';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedCars />
      <WhyChooseUs />
      <LatestReviews />
      <Footer />
    </div>
  );
}

export default App;
