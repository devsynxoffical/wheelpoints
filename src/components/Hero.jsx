import { useState } from 'react';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('used');

  const cities = ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar'];
  const makes = ['Toyota', 'Honda', 'Suzuki', 'Hyundai', 'KIA', 'Changan', 'MG', 'Haval'];
  const priceRanges = ['Under 10 Lakh', '10-20 Lakh', '20-30 Lakh', '30-50 Lakh', '50-75 Lakh', '75 Lakh - 1 Crore', 'Above 1 Crore'];

  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h1 className="hero-title">Find Your Perfect Ride</h1>
        <p className="hero-subtitle">
          Pakistan's #1 automobile marketplace — Buy & sell cars, bikes, and auto parts with confidence
        </p>

        <div className="search-box">
          <div className="search-tabs">
            <button
              className={`search-tab ${activeTab === 'used' ? 'active' : ''}`}
              onClick={() => setActiveTab('used')}
            >
              Used Cars
            </button>
            <button
              className={`search-tab ${activeTab === 'new' ? 'active' : ''}`}
              onClick={() => setActiveTab('new')}
            >
              New Cars
            </button>
            <button
              className={`search-tab ${activeTab === 'bikes' ? 'active' : ''}`}
              onClick={() => setActiveTab('bikes')}
            >
              Bikes
            </button>
          </div>

          <div className="search-form">
            <div className="search-field">
              <label>City</label>
              <select>
                <option value="">All Cities</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div className="search-field">
              <label>Make</label>
              <select>
                <option value="">All Makes</option>
                {makes.map(make => (
                  <option key={make} value={make}>{make}</option>
                ))}
              </select>
            </div>

            <div className="search-field">
              <label>Price Range</label>
              <select>
                <option value="">Any Price</option>
                {priceRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>

            <button className="btn btn-search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              Search
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">1,50,000+</span>
            <span className="stat-label">Cars Listed</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">50,000+</span>
            <span className="stat-label">Bikes Listed</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">3,00,000+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Dealers</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

